import * as THREE from "three";
import { newFire } from "./blaze";
import { seededRandom, type Random } from "./random";
import { HALL } from "./shaders";
import { ADDITIVE, type Uniforms } from "./uniforms";
import { BASIN, WATER_GLSL } from "./water";

/** Seconds until the last steam is gone. */
export const COOLED = 7;
/** Metres from the middle to the tip of the longest branch. */
const FAR = 4.4;
/** Branches that leave the middle, metres from one bend to the next, and the chance of a fork there. */
const TRUNKS = 10;
const STRIDE = 0.1;
const FORKS = 0.16;
/** Seconds in which the current runs two thirds of its way out. */
const RUNS = 0.11;
/** Seconds between two bubbles, seconds they go on, and metres from the middle. */
const BUBBLE = 0.075;
const BOILS = 2.6;
const HOT = 0.75;

interface Branch {
  points: { x: number; z: number }[];
  /** Metres from the middle along the branches, at its first point. */
  from: number;
  /** Metres of water it still had before it there. Thick where that is much. */
  left: number;
}

/** The way a current takes over water: it runs outward, bends, and forks again and again. */
export function branches(random: Random): Branch[] {
  const all: Branch[] = [];
  const grow = (x: number, z: number, way: number, left: number, from: number): void => {
    const points = [{ x, z }];
    all.push({ points, from, left });
    let turn = way;
    for (let gone = STRIDE; gone < left; gone += STRIDE) {
      // It bends at random, but never far from the way it set out.
      turn += (random() - 0.5) * 1.25 + (way - turn) * 0.35;
      x += Math.cos(turn) * STRIDE;
      z += Math.sin(turn) * STRIDE;
      points.push({ x, z });
      if (left - gone < STRIDE * 3 || random() > FORKS) continue;
      const side = random() < 0.5 ? -1 : 1;
      grow(x, z, turn + side * (0.5 + random() * 0.5), (left - gone) * 0.62, from + gone);
    }
  };
  for (let i = 0; i < TRUNKS; i++)
    grow(0, 0, ((i + random() * 0.7) / TRUNKS) * Math.PI * 2, FAR * (0.55 + random() * 0.45), 0);
  return all;
}

/** Flat bands along the branches: place, side of the band, distance from the middle, and width. */
function bands(all: readonly Branch[]): THREE.BufferGeometry {
  const place: number[] = [];
  const across: number[] = [];
  const index: number[] = [];
  for (const { points, from, left } of all)
    points.forEach(({ x, z }, i) => {
      const a = points[Math.max(0, i - 1)]!;
      const b = points[Math.min(points.length - 1, i + 1)]!;
      const long = Math.hypot(b.x - a.x, b.z - a.z) || 1;
      const [sx, sz] = [-(b.z - a.z) / long, (b.x - a.x) / long];
      const n = place.length / 3;
      const wide = Math.max(0, left - i * STRIDE) / FAR;
      for (const side of [-1, 1]) {
        place.push(x, z, from + i * STRIDE);
        across.push(sx, sz, side, wide);
      }
      if (i < points.length - 1) index.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(place, 3));
  geometry.setAttribute("aAcross", new THREE.Float32BufferAttribute(across, 4));
  geometry.setIndex(index);
  return geometry;
}

const currentVertex = /* glsl */ `
${HALL}
${WATER_GLSL}
uniform float uPx, uSince;
attribute vec4 aAcross; // x, z, side of the band, width
varying float vAcross;
varying vec3 vLight;
void main() {
  // Turned and mirrored, so that no two strikes leave the same figure.
  float a = uStrike.w * 2.7;
  mat2 turn = mat2(cos(a), sin(a), -sin(a), cos(a));
  vec2 flip = vec2(step(.5, fract(uStrike.w)) * 2. - 1., 1.);
  vec2 p = uStrike.xz + turn * (position.xy * flip), side = turn * (aAcross.xy * flip);
  float away = position.z, width = aAcross.w;
  float front = ${FAR.toFixed(2)} * 1.25 * (1. - exp(-uSince / ${RUNS.toFixed(2)}));
  float there = smoothstep(front, front - .3, away) * step(length(p), ${(BASIN - 0.05).toFixed(2)});
  // It rides on the waves.
  p += slopeAt(p) * .35;
  vec3 at = vec3(p.x, .03, p.y);
  float pixel = -(viewMatrix * vec4(at, 1.)).z / uPx, thin = .010 + .030 * width, wide = max(thin, pixel * 1.3) * 2.2;
  at.xz += side * aAcross.z * wide;
  vAcross = aAcross.z;
  // White hot, then blue, then the thick ones glow on for a while. The tips go out first.
  float crest = exp(-pow((away - front) * 5., 2.)) * step(uSince, .5);
  float heat = exp(-uSince / (.22 + .5 * width)), glow = exp(-uSince / (1.2 + 2.2 * width));
  vLight = (vec3(.9, .96, 1.) * (heat * 5. + crest * 3.) + vec3(.20, .50, 1.) * glow * 5.) * there * min(1., thin / wide * 2.2);
  // The last of it breaks up, as embers do.
  vLight *= mix(1., step(.35, h1(floor(position.xy * 9.) + floor(uSince * 6.))), smoothstep(.6, 2., uSince));
  // What is not there yet has no light, but keeps its place: its neighbours in the band are drawn.
  gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.);
}`;

const currentFragment = /* glsl */ `
varying float vAcross;
varying vec3 vLight;
void main() {
  float r = abs(vAcross), light = smoothstep(.5, .15, r) + .16 * pow(1. - r, 2.);
  // Alpha above 1 tells the lens to keep it sharp.
  gl_FragColor = vec4(vLight * light, light * step(.02, vLight.b));
}`;

const steamVertex = /* glsl */ `
${HALL}
uniform float uSince;
attribute float aOwn;
varying vec2 vQ;
varying float vThere, vOwn, vHigh;
void main() {
  // One wisp after another, for as long as the water boils. Each one grows and slows down.
  float n = aOwn + floor(uStrike.w * 10.), born = .15 + 2.6 * h1(vec2(n, 1.)) * h1(vec2(n, 9.)), age = uSince - born;
  float life = 2.6 + 1.7 * h1(vec2(n, 2.)), t = clamp(age / life, 0., 1.);
  float a = 6.2832 * h1(vec2(n, 3.)), r = .85 * sqrt(h1(vec2(n, 4.)));
  float size = mix(.28, 1.05, sqrt(t)) * (.7 + .6 * h1(vec2(n, 5.)));
  vec3 c = vec3(uStrike.x + cos(a) * r, .1 + 1.9 * t * (1.6 - .6 * t), uStrike.z + sin(a) * r);
  c.x += .5 * t * t * (h1(vec2(n, 6.)) - .3) + .10 * sin(age * 1.3 + a);
  vQ = position.xy;
  vThere = age > 0. ? smoothstep(0., .22, t) * pow(1. - t, 1.4) : 0.;
  vOwn = aOwn;
  vec4 mv = viewMatrix * vec4(c, 1.);
  // Taller than wide.
  mv.xy += position.xy * size * vec2(.8, 1.25);
  vHigh = c.y + position.y * size * 1.25;
  gl_Position = vThere > 0. ? projectionMatrix * mv : vec4(2., 2., 2., 1.);
}`;

const steamFragment = /* glsl */ `
${HALL}
uniform float uSince;
varying vec2 vQ;
varying float vThere, vOwn, vHigh;
void main() {
  float r = dot(vQ, vQ);
  if (r > 1.) discard;
  // Thin sheets that curl, not a cloud: the ridge between two hills of noise.
  vec2 q = vQ * vec2(1.9, 1.0) + vec2(vOwn * 3.7, vOwn * 1.3 - uSince * .55);
  float bend = fbm(q + 5.), ridge = 1. - abs(fbm(q * 1.4 + bend * 2.2) * 2. - 1.);
  float thick = pow(smoothstep(.62, 1., ridge), 2.) * (1. - r) * (1. - r) * smoothstep(0., .5, vHigh) * vThere;
  // The sky from above, what glows on the water from below, and every flash.
  vec3 light = uCool * .16 + uBeam * .05 + uGlow * uHolo * .07;
  light += vec3(.24, .50, 1.) * .9 * exp(-uSince / 1.1) * exp(-vHigh * 1.4);
  light += vec3(1., .22, .08) * .16 * exp(-vHigh * 1.8);
  // No alpha: it has no edges that the lens would have to keep.
  gl_FragColor = vec4(light * thick, 0.);
}`;

/**
 * What lightning leaves on the water: the current runs out over it in branches and cools down, the water
 * boils there, and steam goes up. Everything follows the seconds since the strike, so that a hand can
 * move them to and fro.
 */
export class Scar {
  readonly current: THREE.Mesh;
  readonly steam: THREE.Mesh;
  /** The light that it throws on the hall, from below. */
  readonly fire = newFire();
  private readonly since = { value: 0 };
  private sinceBubble = 0;

  constructor(
    private readonly uniforms: Uniforms,
    water: { value: THREE.Texture },
    wisps: number,
    private readonly random = seededRandom(83),
  ) {
    const own = { ...uniforms, uSince: this.since, tWater: water };
    this.current = new THREE.Mesh(
      bands(branches(random)),
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: own,
        vertexShader: currentVertex,
        fragmentShader: currentFragment,
        side: THREE.DoubleSide,
      }),
    );
    const sheet = new THREE.InstancedBufferGeometry();
    const corners = [-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0];
    sheet.setAttribute("position", new THREE.Float32BufferAttribute(corners, 3));
    sheet.setIndex([0, 1, 2, 1, 3, 2]);
    const numbers = Float32Array.from({ length: wisps }, (_, i) => i);
    sheet.setAttribute("aOwn", new THREE.InstancedBufferAttribute(numbers, 1));
    sheet.instanceCount = wisps;
    this.steam = new THREE.Mesh(
      sheet,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: own,
        vertexShader: steamVertex,
        fragmentShader: steamFragment,
      }),
    );
    for (const mesh of [this.current, this.steam]) {
      mesh.frustumCulled = false;
      mesh.visible = false;
      mesh.renderOrder = 3;
    }
    this.fire.tint.set(0.34, 0.62, 1);
  }

  /**
   * `since`: seconds since the strike. `faint`: a hand holds the time, so the hall must not flash with it.
   * `bubble` gets the places where the water boils.
   */
  step(dt: number, since: number, faint: boolean, bubble: (x: number, z: number) => void): void {
    this.current.visible = since < COOLED * 0.7;
    this.steam.visible = since < COOLED;
    const { fire } = this;
    fire.power = since < COOLED ? Math.exp(-since / 0.9) * Math.min(1, since / 0.1) : 0;
    if (faint) fire.power *= 0.3;
    if (!this.steam.visible) return;
    this.since.value = since;
    const { x, z } = this.uniforms.uStrike.value;
    fire.at.set(x, 0.35, z);
    this.sinceBubble += dt;
    if (since > BOILS || this.sinceBubble < BUBBLE) return;
    this.sinceBubble = 0;
    const turn = this.random() * Math.PI * 2;
    const far = Math.sqrt(this.random()) * HOT;
    bubble(x + Math.cos(turn) * far, z + Math.sin(turn) * far);
  }
}
