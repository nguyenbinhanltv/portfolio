import * as THREE from "three";
import { seededRandom } from "./random";
import { list } from "./uniforms";

export const MAX_DROPS = 14;
/** Radii from the middle of a drop to where nothing of it, or of a bridge to the next one, is left. */
const REACH = 1.9;

/**
 * Rain on the glass of the camera. Every drop is a small lens: it shows the whole hall in itself, upside
 * down. Where two of them touch, they flow together.
 */
export const DROPS = /* glsl */ `
uniform vec4 uDrops[${MAX_DROPS}]; // middle in picture heights, radius, how far drawn out
uniform int uWet; // how many there are
uniform sampler2D tGlass, tGlow;
uniform float uFine; // rows of the small picture for each row on the screen
vec4 dropsAt(vec2 uv, float aspect) {
  vec2 p = uv * vec2(aspect, 1.);
  float all = 0.;
  vec3 mean = vec3(0.);
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    if (i >= uWet) break;
    vec4 d = uDrops[i];
    vec2 o = p - d.xy;
    // Round below and drawn out above, and never quite even.
    float up = max(o.y, 0.) / d.z;
    o.y = o.y > 0. ? o.y / (1. + d.w) : o.y;
    o.x = o.x * (1. + .3 * d.w * up) + .09 * d.z * sin(o.y / d.z * 2.3 + d.x * 60.);
    float near = d.z * d.z / (dot(o, o) + 1e-7);
    near *= near;
    all += near;
    mean += vec3(o, d.z) * near;
  }
  if (all < .8) return vec4(0.);
  vec2 q = mean.xy / mean.z;
  float far = dot(q, q);
  vec2 seen = .5 - q * (.40 + .16 * far) + (uv - .5) * .2;
  // From a small picture of the hall, in the size in which it fits into the drop.
  float fits = log2(max(uFine * .45 * all / mean.z, 1.));
  vec3 c = texture2DLodEXT(tGlass, seen, fits).rgb * 1.7 + texture2D(tGlow, seen).rgb * .5;
  // Dark along the upper edge, where the light no longer gets through. Below it gathers the sky.
  c *= 1. - .8 * smoothstep(.5, 1., far) * smoothstep(-.9, .5, q.y);
  c += vec3(.30, .42, .68) * .55 * smoothstep(.45, .95, far) * smoothstep(.1, -.9, q.y);
  c += vec3(.6, .76, 1.) * .9 * smoothstep(.17, .05, length((q - vec2(-.36, .48)) * vec2(1., 1.5)));
  return vec4(c, smoothstep(.8, 1.2, all));
}`;

/**
 * For the vertex shader of the lens. Without drops the quad covers the picture. With them there is one
 * quad for each, just large enough for it and what it flows together with, because the picture around
 * them does not have to know.
 */
export const AROUND_DROPS = /* glsl */ `
uniform vec4 uDrops[${MAX_DROPS}];
uniform int uWet;
uniform float uAspect;
vec2 aroundDrops(vec2 uv) {
  if (uWet < 1) return uv;
  vec4 d = uDrops[gl_InstanceID];
  vec2 low = vec2(-${REACH}, -${REACH}), high = vec2(${REACH}, ${REACH} * (1. + d.w));
  return (d.xy + mix(low, high, uv) * d.z) / vec2(uAspect, 1.);
}`;

/** Radius in picture heights at which a drop is too heavy to stay, and at which a running one stops. */
const HEAVY = 0.032;
const LIGHT = 0.019;
/** Seconds in which the glass dries once the camera is out of the rain. */
const DRIES = 0.7;

interface Drop {
  x: number;
  y: number;
  r: number;
  /** Picture heights per second. 0 while it holds on. */
  speed: number;
  age: number;
  /** Way until it leaves the next small one behind. */
  sheds: number;
  /** A number of its own. */
  own: number;
}

export class Drops {
  readonly uniforms = {
    uDrops: { value: list(MAX_DROPS, () => new THREE.Vector4()) },
    uWet: { value: 0 },
    uFine: { value: 0.2 },
  };
  private readonly drops: Drop[] = [];
  private readonly random = seededRandom(59);
  private owed = 0;
  private level = 0;

  /** `wet` is how much rain hits the glass, 0 to 1. `clear` is what should stay free of new drops. */
  step(dt: number, wet: number, aspect: number, clear: THREE.Vector4): void {
    const { drops, random, uniforms } = this;
    this.level += (Number(wet > 0.02) - this.level) * (1 - Math.exp(-dt / DRIES));
    if (wet <= 0.02 && this.level < 0.03) {
      drops.length = uniforms.uWet.value = this.owed = this.level = 0;
      return;
    }

    const most = Math.round(4 + (MAX_DROPS - 4) * wet);
    this.owed += wet > 0.02 ? dt * (0.7 + 3 * wet) : 0;
    while (this.owed >= 1) {
      this.owed--;
      if (drops.length >= most) continue;
      const x = random() * aspect;
      const y = 0.12 + random() * 0.86;
      const off = Math.hypot((x / aspect - clear.x) / clear.z, (y - clear.y) / clear.w);
      if (off > 1) this.add(x, y, 0.009 + 0.021 * random() ** 1.6);
    }

    for (const drop of drops) {
      drop.age += dt;
      // What falls on it makes it grow, until it is too heavy.
      if (drop.speed === 0) {
        drop.r += dt * wet * 0.0016 * (0.5 + drop.own);
        if (drop.r > HEAVY) drop.speed = 0.01;
        continue;
      }
      // It runs in fits and starts, and leaves some of itself on the way.
      const pull = 0.09 + 13 * (drop.r - LIGHT);
      const goal = pull * (1 + 0.8 * Math.sin(drop.y * 34 + drop.own * 40));
      drop.speed += (goal - drop.speed) * (1 - Math.exp(-dt * 5));
      const way = drop.speed * dt;
      drop.y -= way;
      drop.x += Math.sin(drop.y * 21 + drop.own * 50) * way * 0.28;
      drop.r -= way * 0.011;
      drop.sheds -= way;
      if (drop.sheds < 0 && drops.length < MAX_DROPS) {
        drop.sheds = 0.07 + 0.08 * random();
        this.add(drop.x, drop.y + drop.r * 3.4, 0.004 + 0.003 * random());
      }
      if (drop.r < LIGHT) drop.speed = 0;
    }
    this.join();
    for (let i = drops.length - 1; i >= 0; i--)
      if (drops[i]!.r <= 0 || drops[i]!.y < -0.06) drops.splice(i, 1);

    uniforms.uWet.value = drops.length;
    drops.forEach(({ x, y, r, speed, age }, i) => {
      // It lands with a splash: wide for a moment, then drawn together.
      const lands = 1 - Math.exp(-age * 16) + 0.35 * Math.exp(-age * 9) * Math.sin(age * 26);
      const size = r * Math.max(0.05, lands) * Math.sqrt(this.level);
      uniforms.uDrops.value[i]!.set(x, y, size, 0.15 + Math.min(1.1, speed * 6));
    });
  }

  private add(x: number, y: number, r: number): void {
    this.drops.push({ x, y, r, speed: 0, age: 0, sheds: 0.05, own: this.random() });
  }

  /** A running drop takes in what it touches. */
  private join(): void {
    for (const drop of this.drops) {
      if (drop.speed === 0) continue;
      for (const other of this.drops) {
        // What it has just left behind stays there.
        if (other === drop || other.r <= 0 || other.y > drop.y) continue;
        if (Math.hypot(other.x - drop.x, other.y - drop.y) > (drop.r + other.r) * 0.9) continue;
        drop.r = Math.min(0.044, Math.hypot(drop.r, other.r * 0.75));
        other.r = 0;
      }
    }
  }
}
