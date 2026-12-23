import * as THREE from "three";
import { ROOF } from "./outside";
import type { Layout } from "./shapes";
import { Stand } from "./trip";
import { streaks, STREAK } from "./streak";
import type { Uniforms } from "./uniforms";

/**
 * How a visit to the front page begins: over the roof, at the hour of the visitor. A drop falls through the
 * oculus, and the camera after it. Where the drop hits the water, the hall appears around it.
 */

/** Seconds over the roof, at least. It takes longer while the hall is not ready. */
const HOVERS = 1.25;
/** Seconds of the whole way down, and until the drop hits the water. */
const FALLS = 2.75;
const HITS = 1.12;
/** How much faster the power comes on than without a fall, which has shown the visitor nothing before. */
const FASTER = 1.5;
/** For whoever does not want to watch. */
const HURRY = 3.2;
/** Where the drop is let go, in metres, and the middle of the gap in the bars that it leaves through. */
const FROM = 21;
/** The gap for the camera: in front of the lamp ring, between two bars. */
export const GAP = new THREE.Vector3(0, ROOF - 0.3, 2.9);
/** How steep the camera looks through it, in degrees, and its lens there. */
const STEEP = 84;
const WIDE = 68;

interface Hover {
  at: readonly [height: number, back: number];
  look: readonly [height: number, back: number];
  fov: number;
  lift: number;
}
const HOVER: Record<Layout, Hover> = {
  wide: { at: [21.6, 18.4], look: [14.9, -5], fov: 50, lift: 0 },
  tall: { at: [25.5, 24.5], look: [15.4, -5], fov: 62, lift: 0.1 },
  side: { at: [21.6, 18.4], look: [14.9, -5], fov: 46, lift: 0 },
};

const { lerp, degToRad, smoothstep } = THREE.MathUtils;
const UP = new THREE.Vector3(0, 1, 0);
const curve = () =>
  new THREE.CubicBezierCurve3(...([0, 1, 2, 3].map(() => new THREE.Vector3()) as THREE.Vector3[]));

/** Height of the drop, `t` seconds after it was let go. */
export const dropAt = (t: number) => FROM * (1 - (t / HITS) ** 2);

export class Fall {
  /** Seconds over the roof, and seconds since the way down began. */
  private hovered = 0;
  private fallen = 0;
  private pace = 1;
  private readonly down = curve();
  private readonly out = curve();
  private readonly start = new Stand();
  private readonly steep = new THREE.Quaternion();
  private readonly matrix = new THREE.Matrix4();
  private readonly target = new THREE.Vector3();

  constructor() {
    this.steep.setFromEuler(new THREE.Euler(-degToRad(STEEP), 0, 0, "YXZ"));
  }

  hurry(): void {
    this.pace = HURRY;
  }

  /** Whether the drop has hit the water. */
  get hit(): boolean {
    return this.fallen >= HITS;
  }

  /** Whether the camera has arrived. */
  get over(): boolean {
    return this.fallen >= FALLS;
  }

  /** Seconds since the drop was let go. */
  get since(): number {
    return this.fallen;
  }

  /** Goes on by `dt` seconds. `ready` says that the hall can be shown. Gives back how far the power goes on. */
  step(dt: number, ready: boolean): number {
    const passed = dt * this.pace;
    const before = this.fallen;
    this.hovered += passed;
    // A slow computer sees the whole fall as well, in fewer pictures.
    if (this.fallen > 0 || (ready && this.hovered >= HOVERS)) this.fallen += passed;
    return this.hit ? Math.min(this.fallen - HITS, this.fallen - before) * FASTER : 0;
  }

  /** Where the camera is, on its way to `end`. */
  stand(end: Stand, layout: Layout, now: Stand): void {
    const { start, down, out, matrix, target, steep } = this;
    const hover = HOVER[layout];
    // It never stands quite still.
    const drift = 1 - Math.exp(-this.hovered * 0.22);
    start.position.set(0, hover.at[0] - drift * 0.7, hover.at[1] - drift * 1.6);
    target.set(0, ...(hover.look as [number, number]));
    start.turn.setFromRotationMatrix(matrix.lookAt(start.position, target, UP));

    const t = Math.min(1, this.fallen / FALLS);
    // It gathers speed like something that falls, and settles like something with weight.
    const way = t < 0.45 ? 0.5 * (t / 0.45) ** 2.1 : 1 - 0.5 * ((1 - t) / 0.55) ** 2.35;
    if (way < 0.5) {
      const near = way * 2;
      down.v0.copy(start.position);
      down.v1.lerpVectors(start.position, GAP, 0.35).setY(start.position.y + 0.8);
      down.v2.copy(GAP).add(target.set(0, 5.2, 0.5));
      down.v3.copy(GAP);
      down.getPoint(near, now.position);
      now.turn.slerpQuaternions(start.turn, steep, smoothstep(near, 0.05, 0.8));
      now.fov = lerp(hover.fov, WIDE, smoothstep(near, 0.2, 1));
      now.shift = 0;
      now.lift = hover.lift * (1 - smoothstep(near, 0, 0.6));
      return;
    }
    const near = way * 2 - 1;
    out.v0.copy(GAP);
    // Past the lamp ring on the outside.
    out.v1.copy(GAP).add(target.set(0, -5.6, 1.2));
    out.v2.copy(end.position).multiply(target.set(0.5, 1, 0.62));
    out.v3.copy(end.position);
    out.getPoint(near, now.position);
    const home = smoothstep(near, 0.12, 0.96);
    now.turn.slerpQuaternions(steep, end.turn, home);
    now.fov = lerp(WIDE, end.fov, home);
    now.shift = end.shift * home;
    now.lift = end.lift * home;
  }
}

const dropVertex = /* glsl */ `
${STREAK}
uniform float uDrop, uPx;
const float HITS = ${HITS.toFixed(3)}, FROM = ${FROM.toFixed(1)};
void main() {
  // The tail is where the drop was a moment ago.
  float t = max(uDrop - position.x * .075, 0.), y = FROM * (1. - t * t / (HITS * HITS));
  float away, thin = band(vec3(0., max(y, 0.), 0.), vec3(0., -1., 0.), mix(.032, .004, position.x), uPx, away);
  float there = smoothstep(0., .12, uDrop) * step(uDrop, HITS + .05);
  vC = vec4(vec3(.62, .82, 1.15) * 2.6 * (1. - position.x) * thin * there, 1.6 * there);
}`;

/** The drop itself. `uDrop` counts the seconds since it was let go. */
export function createDrop(uniforms: Uniforms): THREE.Mesh {
  const own = new THREE.InstancedBufferAttribute(new Float32Array(1), 1);
  return streaks(1, own, dropVertex, uniforms);
}
