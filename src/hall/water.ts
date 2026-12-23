import * as THREE from "three";

/** Radius of the water in metres. The stone rim starts here and throws waves back. */
export const BASIN = 5.25;
const SIZE = BASIN * 2;
/** 5.5 cm each: fine enough for the wake of a hand, 37,000 in all. */
const CELLS = 192;
const CELL = SIZE / CELLS;
/** Waves are counted in fixed steps, so they run the same at any frame rate. */
const STEP = 1 / 60;
/** After a slow frame the water catches up by this many steps at most. */
const MOST_STEPS = 3;
/** Metres a second. Slower than real water, which suits a hall this quiet. */
export const SPEED = 1.9;
/** How far a wave gets in one step, in cells, squared. Above a half it would blow up. */
export const PACE = ((SPEED * STEP) / CELL) ** 2;

/** Metres. A hand is narrow, so its wake is made of fine lines. */
const HAND = 0.17;
const DROP = 0.24;
/** Metres a second at which a hand moves as much water as it can. */
const FAST = 5;
/** Metres of water that a fast hand, or a drop of strength 1, pushes away. */
const PUSH = 0.016;
const SPLASH = 0.07;
/** Rain: metres of water that one of its drops pushes away, and how many fall in a second at most. */
const PATTER = 0.011;
const PATTER_RATE = 130;
/** In one step at most one drop falls into each field of this size, in metres. */
const FIELD = 0.9;
const FIELDS = (Math.PI * BASIN ** 2) / FIELD ** 2;
/** Seconds between drips from the oculus, at least and at most. */
const DRIPS = [5, 9] as const;

const vertexShader = /* glsl */ `
varying vec2 vU;
void main() {
  vU = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}`;

/** One step of the wave equation. Red is the height in metres, green its change per step. */
const fragmentShader = /* glsl */ `
varying vec2 vU;
uniform sampler2D tWater;
uniform vec4 uHand; // from x, z, to x, z
uniform vec3 uDrop; // x, z, metres
uniform float uPush;
uniform vec3 uShower; // chance of a drop in each field, two random numbers
const float SIZE = ${SIZE.toFixed(3)}, E = 1. / ${CELLS}.;
// Outside the basin there is stone: the neighbour answers with our own height, and the wave returns.
float at(vec2 p, vec2 way, float here) {
  return length(p + way * SIZE) > ${BASIN.toFixed(3)} ? here : texture2D(tWater, vU + way).r;
}
// A dent with a raised ring around it, so that no water is made or lost.
float dent(float d, float r) { d = d * d / (r * r); return (1. - d) * exp(-d); }
float luck(vec2 p) { return fract(sin(dot(p + uShower.yz, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 p = (vU - .5) * SIZE, s = texture2D(tWater, vU).rg;
  float around = at(p, vec2(E, 0.), s.r) + at(p, vec2(-E, 0.), s.r) + at(p, vec2(0., E), s.r) + at(p, vec2(0., -E), s.r);
  // Fades to nothing in about four seconds.
  float v = (s.g + (around - 4. * s.r) * ${PACE.toFixed(5)}) * .991;
  float h = (s.r + v) * .9985;
  vec2 a = p - uHand.xy, b = uHand.zw - uHand.xy;
  float along = clamp(dot(a, b) / max(dot(b, b), 1e-6), 0., 1.);
  h -= uPush * dent(length(a - b * along), ${HAND.toFixed(3)});
  h -= uDrop.z * dent(length(p - uDrop.xy), ${DROP.toFixed(3)});
  vec2 field = floor(p / ${FIELD.toFixed(2)});
  if (luck(field) < uShower.x) {
    // Kept off the edges, so that no ring is cut where the next field begins.
    vec2 hit = (field + .25 + .5 * vec2(luck(field + 31.), luck(field + 57.))) * ${FIELD.toFixed(2)};
    h -= ${PATTER.toFixed(4)} * dent(length(p - hit), .09);
  }
  gl_FragColor = vec4(h, v, 0., 1.);
}`;

/** For what lies on the basin: how high the water is here, and how steep, as x and z. */
export const WATER_GLSL = /* glsl */ `
uniform sampler2D tWater;
float heightAt(vec2 p) {
  return texture2D(tWater, p / ${SIZE.toFixed(3)} + .5).r * step(length(p), ${(BASIN - CELL).toFixed(3)});
}
vec2 slopeAt(vec2 p) {
  const vec2 e = vec2(1. / ${CELLS}., 0.);
  vec2 u = p / ${SIZE.toFixed(3)} + .5;
  vec2 rise = vec2(
    texture2D(tWater, u + e.xy).r - texture2D(tWater, u - e.xy).r,
    texture2D(tWater, u + e.yx).r - texture2D(tWater, u - e.yx).r
  ) / ${(2 * CELL).toFixed(5)};
  // The last cells lie half under the rim.
  return rise * smoothstep(${BASIN.toFixed(3)}, ${(BASIN - 0.12).toFixed(3)}, length(p));
}`;

/** The nearest place where something can fall into the water. */
export function overWater(x: number, z: number): [number, number] {
  const r = Math.hypot(x, z);
  const inside = Math.min(1, (BASIN - DROP * 2) / Math.max(r, 1e-6));
  return [x * inside, z * inside];
}

interface Drop {
  x: number;
  z: number;
  /** Seconds, on the clock of the hall. */
  at: number;
  strength: number;
}

/** Real waves on the basin: a hand leaves a wake, falling shapes leave rings, the rim sends both back. */
export class Water {
  /** Shared with the floor. Points at the newest of the two pictures. */
  readonly surface: { value: THREE.Texture };
  /** How restless the water is, 0 to 1. */
  unrest = 0;
  /** How hard it rains into the basin, 0 to 1. */
  rain = 0;

  private readonly targets = [0, 1].map(
    () =>
      new THREE.WebGLRenderTarget(CELLS, CELLS, {
        type: THREE.HalfFloatType,
        format: THREE.RGFormat,
        depthBuffer: false,
      }),
  ) as [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
  private readonly quad: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly uniforms = {
    tWater: { value: null as THREE.Texture | null },
    uHand: { value: new THREE.Vector4() },
    uDrop: { value: new THREE.Vector3() },
    uPush: { value: 0 },
    uShower: { value: new THREE.Vector3() },
  };
  private readonly drops: Drop[] = [];
  private hand: { x: number; z: number } | undefined;
  private last: { x: number; z: number } | undefined;
  private owed = 0;
  private nextDrip = 0;

  constructor(private readonly random: () => number) {
    this.surface = { value: this.targets[0].texture };
    this.quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader,
        fragmentShader,
        depthTest: false,
        depthWrite: false,
      }),
    );
    this.quad.frustumCulled = false;
  }

  /** Builds the shader, so that the first wave does not wait for it. */
  compile(renderer: THREE.WebGLRenderer): Promise<unknown> {
    renderer.setRenderTarget(this.targets[1]);
    return renderer.compileAsync(this.quad, this.camera);
  }

  drop(x: number, z: number, at: number, strength: number): void {
    const [inX, inZ] = overWater(x, z);
    this.drops.push({ x: inX, z: inZ, at, strength });
  }

  /** Where the pointer meets the floor, or nothing when it points elsewhere. */
  touch(x?: number, z?: number): void {
    this.hand =
      x === undefined || z === undefined || Math.hypot(x, z) > BASIN ? undefined : { x, z };
  }

  step(renderer: THREE.WebGLRenderer, now: number, dt: number): void {
    this.owed = Math.min(this.owed + dt / STEP, MOST_STEPS);
    this.unrest = Math.max(this.unrest * Math.exp(-dt * 0.9), this.rain * 0.6);
    if (now > this.nextDrip) {
      const [soon, late] = DRIPS;
      if (this.nextDrip) {
        const turn = this.random() * Math.PI * 2;
        const far = Math.sqrt(this.random()) * (BASIN - 1);
        this.drop(Math.cos(turn) * far, Math.sin(turn) * far, now, 0.35);
      }
      this.nextDrip = now + soon + this.random() * (late - soon);
    }
    for (; this.owed >= 1; this.owed--) this.advance(renderer, now, dt);
  }

  private advance(renderer: THREE.WebGLRenderer, now: number, dt: number): void {
    const { uniforms: u, hand, targets } = this;
    const from = this.last ?? hand;
    u.uPush.value = 0;
    if (hand && from) {
      const speed = Math.min(1, Math.hypot(hand.x - from.x, hand.z - from.z) / dt / FAST);
      u.uHand.value.set(from.x, from.z, hand.x, hand.z);
      u.uPush.value = PUSH * speed;
      this.unrest += (1 - this.unrest) * speed * 0.05;
    }
    this.last = hand;

    const due = this.drops.findIndex((d) => d.at <= now);
    const [drop] = due < 0 ? [] : this.drops.splice(due, 1);
    u.uDrop.value.set(drop?.x ?? 0, drop?.z ?? 0, SPLASH * (drop?.strength ?? 0));
    if (drop) this.unrest += (1 - this.unrest) * Math.min(1, drop.strength * 0.4);

    const chance = (this.rain * PATTER_RATE * STEP) / FIELDS;
    u.uShower.value.set(chance, this.random() * 50, this.random() * 50);

    u.tWater.value = targets[0].texture;
    renderer.setRenderTarget(targets[1]);
    renderer.render(this.quad, this.camera);
    targets.reverse();
    this.surface.value = targets[0].texture;
  }
}
