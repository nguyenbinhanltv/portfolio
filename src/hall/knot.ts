import * as THREE from "three";
import { FIRST_PAUSE, type NodeState, type World } from "../sim/engine";
import { points } from "./architecture";
import { newFire } from "./blaze";
import { seededRandom } from "./random";
import type { Uniforms } from "./uniforms";

/** With this many units of work waiting, the knot has two thirds of its full size. */
const FULL = 9;
/** Radius in metres of the biggest one, and where it hangs: the share of the way to the service. */
const RADIUS = 0.72;
const DOOR = 0.84;
/** Seconds in which it comes undone. */
const UNDONE = 1.3;
const THREADS = 16;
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
varying vec4 vC;
float h(float n) { return fract(sin(n * 91.345) * 47453.5453); }
void main() {
  float i = floor(aSeed.x * ${THREADS}.), grown = smoothstep(0., .12, uState.x * 1.15 - i / ${THREADS}.);
  // Every caller goes round on a thread of its own: up to the door, turned away, back again.
  vec3 n = normalize(vec3(h(i + 1.), h(i + 2.3), h(i + 5.7)) - .5);
  float swing = uT * (h(i + 9.1) - .5) * .9;
  n.xz = mat2(cos(swing), -sin(swing), sin(swing), cos(swing)) * n.xz;
  vec3 u = normalize(cross(n, vec3(.31, 1., .17))), v = cross(n, u);
  float a = 6.2832 * (aSeed.y + uT * (.16 + .22 * h(i + 3.9)));
  float far = .66 + .34 * sin(a * 2. + 6.28 * h(i + 7.7));
  vec3 p = (u * cos(a) + v * sin(a)) * far + n * .42 * sin(a * 3. + 6.28 * h(i + 4.2));
  p = uKnot.xyz + p * uKnot.w + (fract(aSeed.w * vec3(13., 31., 57.)) - .5) * .012;
  // Undone, the threads fly apart and fall on the water.
  float t = uState.y;
  p += (p - uKnot.xyz) * t * 2.2;
  p.y = mix(p.y, .03, t * t * (.55 + .45 * aSeed.z));
  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  // A few are much brighter: the calls themselves, on a way that shines faintly.
  float call = step(.97, aSeed.z);
  gl_PointSize = max(1.2, mix(.021, .062, call) * uPx / -mv.z);
  vec3 tint = mix(vec3(.66, .82, 1.), vec3(1., .46, .13), clamp(uState.x * 1.25 - .3 + .5 * (h(i + 6.4) - .5), 0., 1.) * (1. - .9 * uState.w));
  vC = vec4(mix(tint, vec3(1., .95, .88), call * .55), uState.z * grown * mix(.95, 2.4, call) * (1. - t));
}`;

/**
 * Calls that failed and will be tried again. Without a queue or a breaker they gather before the
 * service that is down, and rush in when it is back.
 */
export class Knot {
  readonly mesh: THREE.Points;
  /** 0 to 1. */
  size = 0;
  readonly place = new THREE.Vector4();
  private readonly state = new THREE.Vector4();
  private readonly end = new THREE.Vector3();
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
      },
    );
    this.mesh.renderOrder = 2;
    this.mesh.visible = false;
  }

  /** Another system hangs in the hall. */
  clear(): void {
    this.size = this.inside = this.state.y = this.state.w = this.fire.power = 0;
    this.queue = -1;
    this.mesh.visible = false;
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
    if (i < 0) return void (this.mesh.visible = false);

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
    this.fire.at.set(place.x, place.y, place.z);
    this.fire.tint.copy(PALE).lerp(HOT, Math.min(1, this.size * 1.4) * (1 - 0.9 * state.w));
    this.fire.power = this.size * state.z * (1 - state.y);
  }
}
