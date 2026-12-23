import type * as THREE from "three";
import type { Uniforms } from "./uniforms";
import { BASIN, SPEED } from "./water";

/** So many rings count at once. An older one has long gone by. */
export const SHOCKS = 2;
/** Seconds from the start of a fall until the shape hits the water. */
export const LANDS = 0.35;
/** Seconds after the hit in which the ring crosses the basin and all it threw up is back. */
const LASTS = (BASIN * 2) / SPEED + 5;
/** Metres a second, at most, with which the ring throws up what it passes a metre from the hit. */
const LEAP = 3.3;
/** Metres a second, squared. Half of the real one, as everything falls slowly in this hall. */
const PULL = 4.9;

/**
 * For the dots of a fallen shape: how far the rings of later falls have moved them. Every dot flies
 * for itself, up and a little along with the ring, and then drifts back to its place. The last
 * number says how much it has been stirred, 1 as the ring passes.
 */
export const SHOCK_GLSL = /* glsl */ `
uniform vec4 uShock[${SHOCKS}]; // x, z, seconds since the hit, strength
uniform int uLying[${SHOCKS}]; // one bit for each shape that lay there at the hit
vec4 thrown(vec2 at, int k, float luck) {
  vec4 sum = vec4(0.);
  for (int i = 0; i < ${SHOCKS}; i++) {
    vec4 hit = uShock[i];
    vec2 way = at - hit.xy;
    float far = max(length(way), .01), t = hit.z - far / ${SPEED.toFixed(2)} - luck * .14;
    if (hit.w <= 0. || t <= 0. || (uLying[i] >> k & 1) == 0) continue;
    // A few jump high, most of them hardly leave the water.
    float leap = hit.w * ${LEAP.toFixed(2)} * mix(.18, 1., luck * luck * luck) * pow(max(far, 1.), -.3);
    float whole = leap * ${(2 / PULL).toFixed(4)}, u = min(t, whole);
    sum.y += u * (leap - ${(PULL / 2).toFixed(3)} * u);
    sum.xz += way / far * leap * .16 * (u / whole) * exp(-.8 * (t - u));
    sum.w = max(sum.w, hit.w * smoothstep(0., .08, t) * exp(-2.4 * t) * (.35 + .65 * luck));
  }
  return sum * smoothstep(${BASIN.toFixed(2)}, ${(BASIN - 0.3).toFixed(2)}, length(at));
}`;

interface Fall {
  x: number;
  z: number;
  /** Seconds since it began. */
  since: number;
  /** The numbers of the shapes that lay on the water at that time. */
  lying: readonly number[];
}

/** When a shape falls while another one already lies there, its ring stirs up what is left of that. */
export class Shock {
  private readonly rings: readonly THREE.Vector4[];
  private readonly lying: number[];
  constructor({ uShock, uLying }: Pick<Uniforms, "uShock" | "uLying">) {
    this.rings = uShock.value;
    this.lying = uLying.value;
  }

  /** A shape begins to fall here, while those with these numbers lie on the water. */
  fall(x: number, z: number, lying: readonly number[], power = 1): void {
    const [a, b] = this.rings as [THREE.Vector4, THREE.Vector4];
    this.set(a.w === 0 || (b.w > 0 && a.z > b.z) ? 0 : 1, { x, z, since: 0, lying }, power);
  }

  step(dt: number): void {
    for (const ring of this.rings) {
      ring.z += dt;
      if (ring.z > LASTS) ring.w = 0;
    }
  }

  /** For a moment that is over: the last falls before it, and how many seconds ago they began. */
  recall(falls: readonly Fall[]): void {
    this.rings.forEach((ring, i) => {
      const fall = falls[falls.length - 1 - i];
      if (fall && fall.since < LASTS) this.set(i, fall, 1);
      else ring.w = 0;
    });
  }

  private set(i: number, { x, z, since, lying }: Fall, power: number): void {
    this.rings[i]!.set(x, z, since - LANDS, power);
    this.lying[i] = lying.reduce((bits, k) => bits | (1 << k), 0);
  }
}

/** Seconds after the start of a fall until its ring has thrown up what lies so many metres away. */
export const reaches = (metres: number): number => LANDS + metres / SPEED;
