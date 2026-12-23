import * as THREE from "three";
import { carries, FIRST_PAUSE, type NodeState, type World } from "../sim/engine";
import { points } from "./architecture";
import { newFire } from "./blaze";
import { seededRandom } from "./random";
import { ADDITIVE, type Uniforms } from "./uniforms";

/** With this many units of work waiting, the knot has two thirds of its full size. */
const FULL = 9;
/** Radius in metres of the biggest one, and where it hangs: the share of the way to the service. */
const RADIUS = 0.72;
const DOOR = 0.84;
/** Seconds in which it comes undone. */
const UNDONE = 1.3;
const THREADS = 16;
/** Of its dots, this share flies off when there are too many. */
const SHED = 0.16;
/** With this many calls given up in a second, two thirds of those fly. */
const HAIL = 1.4;
/** Metres a second, squared. */
const GRAVITY = 5.2;
const PALE = new THREE.Vector3(0.62, 0.8, 1);
const HOT = new THREE.Vector3(1, 0.5, 0.17);

const CALM = { close: 0, thrown: 0 };

/** How big the knot is, 0 to 1, for this much work that will be tried again. */
export const sizeOf = (again: number) => 1 - Math.exp(-again / FULL);

type Pause = Pick<NodeState, "pause" | "next">;

/**
 * Which of the rings on the cable stands for the present pause, from 0, and behind the point how much of
 * it is over. Below 0 while nobody waits.
 */
export const ringOf = ({ pause, next }: Pause) =>
  pause > 0 ? Math.log2(pause / FIRST_PAUSE) + Math.min(0.999, 1 - next / pause) : -1;

/** Seconds in which callers who back off gather for their next try. */
const GATHER = 0.4;

/**
 * How callers who back off breathe: they gather for a try, are turned away all at once, and drift
 * apart until the next one. 1 is close together at the door.
 */
export function breathOf({ pause, next }: Pause): { close: number; thrown: number } {
  if (pause <= 0) return { close: 0, thrown: 0 };
  const since = pause - next;
  const gather = Math.max(0, 1 - next / GATHER) ** 2;
  return {
    close: Math.max(gather, Math.exp(-since * 9)),
    // At most 1, half a second after the try.
    thrown: since * 2 * Math.exp(1 - since * 2),
  };
}

const vertex = /* glsl */ `
attribute vec4 aSeed;
uniform float uT, uPx;
uniform vec4 uKnot; // place and radius
uniform vec4 uState; // x size 0 to 1, y come undone, z light, w patience
uniform vec4 uGrip; // x radius that the service can carry, y light of its ring, z hail, w held by a hand
varying vec4 vC;
float h(float n) { return fract(sin(n * 91.345) * 47453.5453); }
// Those over the budget are given up: grey sparks, thrown off the outside of the knot.
void spark() {
  float life = 1.5, rounds = uT / life + aSeed.x, n = floor(rounds) + aSeed.y * 311., t = fract(rounds) * life;
  vec3 way = normalize(vec3(h(n), h(n + 3.1), h(n + 5.9)) - .5);
  vec3 p = uKnot.xyz + way * uKnot.w * .9 + (way * mix(.5, 1.7, h(n + 7.3)) + vec3(0., 1.1, 0.)) * t;
  p.y -= ${(GRAVITY / 2).toFixed(2)} * t * t;
  float on = step(aSeed.z, uGrip.z) * smoothstep(0., .05, t) * smoothstep(.03, .10, p.y);
  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.2, mix(.05, .022, min(t * 1.6, 1.)) * uPx / -mv.z);
  vC = vec4(mix(vec3(1., .97, .92), vec3(.36, .42, .50), min(t * 2.2, 1.)), on * (.55 + 2. * exp(-t * 4.)) * smoothstep(life, life * .6, t));
}
void main() {
  if (aSeed.w > ${(1 - SHED).toFixed(2)}) { spark(); return; }
  float i = floor(aSeed.x * ${THREADS}.), grown = smoothstep(0., .12, uState.x * 1.15 - i / ${THREADS}.);
  // Every caller goes round on a thread of its own: up to the door, turned away, back again.
  vec3 n = normalize(vec3(h(i + 1.), h(i + 2.3), h(i + 5.7)) - .5);
  float swing = uT * (h(i + 9.1) - .5) * .9;
  n.xz = mat2(cos(swing), -sin(swing), sin(swing), cos(swing)) * n.xz;
  vec3 u = normalize(cross(n, vec3(.31, 1., .17))), v = cross(n, u);
  float a = 6.2832 * (aSeed.y + uT * (.16 + .22 * h(i + 3.9)));
  float far = .66 + .34 * sin(a * 2. + 6.28 * h(i + 7.7));
  vec3 p = (u * cos(a) + v * sin(a)) * far + n * .42 * sin(a * 3. + 6.28 * h(i + 4.2));
  // Under a hand it trembles.
  p *= 1. + .05 * uGrip.w * sin(uT * 41. + i * 2.4);
  p = uKnot.xyz + p * uKnot.w + (fract(aSeed.w * vec3(13., 31., 57.)) - .5) * .012;
  // Undone, the threads fly apart and fall on the water.
  float t = uState.y;
  p += (p - uKnot.xyz) * t * 2.2;
  p.y = mix(p.y, .03, t * t * (.55 + .45 * aSeed.z));
  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  // A few are much brighter: the calls themselves, on a way that shines faintly.
  float call = step(.97, aSeed.z);
  float size = mix(.021, .062, call) * uPx / -mv.z;
  gl_PointSize = max(1.2, size);
  vec3 tint = mix(vec3(.66, .82, 1.), vec3(1., .46, .13), clamp(uState.x * 1.25 - .3 + .5 * (h(i + 6.4) - .5), 0., 1.) * (1. - .9 * uState.w));
  vC = vec4(mix(tint, vec3(1., .95, .88), call * .55), uState.z * grown * mix(.95, 2.4, call) * (1. - t));
  // In the small mirror picture they are less than a pixel, and must not add up to a ball of light.
  vC.a *= min(1., size * size / 1.44);
}`;

/** The plate that the ring is drawn on is this much wider than the ring. */
const MARGIN = 1.3;

const ringVertex = /* glsl */ `
uniform vec4 uKnot, uGrip;
uniform float uPx;
varying vec3 vP; // place on the plate, 1 at the ring, and what one pixel measures there
void main() {
  vP.xy = position.xy * ${MARGIN.toFixed(1)};
  vec4 mv = viewMatrix * vec4(uKnot.xyz, 1.);
  mv.xy += vP.xy * uGrip.x;
  vP.z = -mv.z / uPx / uGrip.x;
  gl_Position = projectionMatrix * mv;
}`;

const ringFragment = /* glsl */ `
uniform vec4 uKnot, uGrip;
uniform float uT;
varying vec3 vP;
// Below a pixel a line gets fainter instead of thinner.
float line(float d, float w) { return smoothstep(w + vP.z * 1.3, w, abs(d)) * min(1., (w + vP.z) / (vP.z * 1.3)); }
void main() {
  float r = length(vP.xy), a = atan(vP.y, vP.x), fits = smoothstep(1.06, 1.005, uKnot.w / uGrip.x);
  float ring = line(r - 1., .018) + .55 * line(r - 1.13, .045) * step(.8, fract(a * 5.7296));
  // A light runs around it while a hand is at work, and it shuts with a glow once everyone fits.
  ring *= 1. + 2.2 * uGrip.w * pow(.5 + .5 * cos(a - uT * 5.), 8.);
  float within = fits * uGrip.w * .16 * smoothstep(.2, 1., r) * step(r, 1.);
  vec3 tint = mix(vec3(1., .46, .12), vec3(.42, .78, 1.), fits);
  float light = (ring * (1.1 + .5 * fits) + within) * uGrip.y;
  // Alpha above 1 tells the lens to keep it sharp.
  gl_FragColor = vec4(tint, 1.08) * light;
}`;

/**
 * Calls that failed and will be tried again. Without a queue or a breaker they gather before the
 * service that is down, and rush in when it is back.
 */
export class Knot {
  readonly mesh: THREE.Points;
  /** Says how big the knot may be: as many calls as the service can carry once it is back. */
  readonly ring: THREE.Mesh;
  /** 0 to 1. */
  size = 0;
  readonly place = new THREE.Vector4();
  private readonly state = new THREE.Vector4();
  private readonly end = new THREE.Vector3();
  private readonly grip = new THREE.Vector4();
  /** The queue whose callers a hand squeezes. */
  held: string | undefined;
  /** The light that it throws: pale while it is small, then hot. */
  readonly fire = newFire();
  /** The queue it took the place of. */
  private queue = -1;
  /** 0 at the door, 1 inside the service. */
  private inside = 0;

  constructor(
    private readonly uniforms: Uniforms,
    count: number,
    private readonly still: boolean,
  ) {
    const random = seededRandom(41);
    const seeds = Float32Array.from({ length: count * 4 }, () => random());
    // The position is not used, but three.js counts the dots by it.
    this.mesh = points(
      {
        position: new THREE.BufferAttribute(new Float32Array(count * 3), 3),
        aSeed: new THREE.BufferAttribute(seeds, 4),
      },
      vertex,
      {
        uPx: uniforms.uPx,
        uT: uniforms.uT,
        uKnot: { value: this.place },
        uState: { value: this.state },
        uGrip: { value: this.grip },
      },
    );
    this.mesh.renderOrder = 2;
    this.mesh.visible = false;
    const plate = new THREE.BufferGeometry();
    const corners = [-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0];
    plate.setAttribute("position", new THREE.Float32BufferAttribute(corners, 3));
    plate.setIndex([0, 1, 2, 1, 3, 2]);
    this.ring = new THREE.Mesh(
      plate,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: (this.mesh.material as THREE.ShaderMaterial).uniforms,
        vertexShader: ringVertex,
        fragmentShader: ringFragment,
      }),
    );
    this.ring.frustumCulled = false;
    this.ring.renderOrder = 3;
    this.ring.visible = false;
  }

  /** How firmly a hand holds the calls, 0 to 1. */
  get grasp(): number {
    return this.grip.w;
  }

  /** The number of the queue whose callers these are, while a hand can reach them. */
  get reachable(): number | undefined {
    return this.mesh.visible && this.state.y === 0 && this.state.w < 0.5 ? this.queue : undefined;
  }

  /** Another system hangs in the hall. */
  clear(): void {
    this.size = this.inside = this.state.y = this.state.w = this.fire.power = 0;
    this.grip.set(0, 0, 0, 0);
    this.queue = -1;
    this.mesh.visible = this.ring.visible = false;
  }

  step(dt: number, { def, nodes }: World): void {
    const { state, uniforms, place, end } = this;
    const again = (i: number) => nodes[def.nodes[i]!.id]!.again;
    if (this.size < 0.02)
      this.queue = def.nodes.reduce(
        (most, n, i) => (nodes[n.id]!.again > (most < 0 ? 0.1 : again(most)) ? i : most),
        -1,
      );
    const i = this.queue;
    this.fire.power = 0;
    if (i < 0) return void (this.mesh.visible = this.ring.visible = false);

    const s = nodes[def.nodes[i]!.id]!;
    const reader = nodes[def.links.find((l) => l.from === def.nodes[i]!.id)!.to]!;
    const ease = (rate: number) => 1 - Math.exp(-dt * rate);
    if ((s.breaker || !s.bypassed) && !this.still) {
      // The callers were told to stop. It keeps its size while it falls apart.
      state.y += dt / UNDONE;
      if (state.y >= 1) return this.clear();
    } else {
      state.y = 0;
      this.size += (sizeOf(s.again) - this.size) * ease(this.still ? 60 : 5);
    }
    // Those who back off stay outside, and go in a few at a time.
    const patient = Number(s.backoff && !s.breaker);
    state.w += (patient - state.w) * ease(this.still ? 60 : 4);
    const through = reader.down > 0 ? 0 : 1 - 0.65 * state.w;
    this.inside += (through - this.inside) * ease(this.still ? 60 : 4.5);
    const { close, thrown } = this.still || reader.down <= 0 ? CALM : breathOf(s);

    const t = DOOR + (1 - DOOR) * this.inside - state.w * (0.1 - 0.12 * close + 0.06 * thrown);
    const arc = Math.sin(t * Math.PI);
    end.copy(uniforms.uC.value[i]!).lerp(uniforms.uAfter.value[i]!, t);
    // Pressed through the door it is small and dense.
    const breath = 1 + state.w * (0.3 * thrown - 0.5 * close);
    const radius = RADIUS * Math.sqrt(this.size) * (1 - 0.45 * this.inside) * breath;
    place.set(end.x, end.y + arc * 0.22, end.z + arc * 0.5, radius);
    state.x = this.size;
    state.z =
      Math.min(1, this.size * 8) *
      (1 + state.w * (0.55 * close - 0.25)) *
      uniforms.uCable.value[i]! *
      Math.min(1, uniforms.uLit.value[i]!) *
      (1 - Math.min(1, uniforms.uAway.value * 4));
    this.mesh.visible = this.size > 0.02 && state.z > 0.01;

    const { grip } = this;
    const held = this.held === def.nodes[i]!.id;
    grip.x = RADIUS * Math.sqrt(sizeOf(carries(def, def.nodes[i]!.id)));
    grip.w += (Number(held && !this.still) - grip.w) * ease(9);
    // Callers who back off are let in as there is room, no matter how many they are.
    const matters = (1 - state.w) * (1 - this.inside) * (1 - state.y);
    grip.y = state.z * matters * (0.42 + 0.58 * Math.max(grip.w, Number(held)));
    this.ring.visible = this.mesh.visible && grip.y > 0.01;
    grip.z += (Number(!this.still) * (1 - Math.exp(-s.shed / HAIL)) - grip.z) * ease(6);
    this.fire.at.set(place.x, place.y, place.z);
    this.fire.tint.copy(PALE).lerp(HOT, Math.min(1, this.size * 1.4) * (1 - 0.9 * state.w));
    this.fire.power = this.size * state.z * (1 - state.y);
  }
}
