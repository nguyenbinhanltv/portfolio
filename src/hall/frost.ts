import { COLD_SECONDS, isBeaten } from "../sim/engine";

/**
 * A new instance starts cold: nothing is compiled, cached or connected yet. Its layer comes in under
 * frost, which melts while it warms up. Until then its answers take so long that callers ask a second
 * instance as well. In the hall the stream forks in front of the frosted layer: what goes in there dies
 * down, and a brighter thread leaps over to a warm one.
 */

/**
 * Steps of coldness. Three numbers of this size fit into one of the GPU, and a power of two is taken apart
 * there without any rounding.
 */
const STEPS = 128;

/** How cold each instance is, 1 to 0, as two numbers: the first three instances, then the others. */
export function packed(cold: readonly number[], out: { x: number; y: number }): void {
  const step = (i: number) => Math.ceil(Math.min(1, (cold[i] ?? 0) / COLD_SECONDS) * (STEPS - 1));
  out.x = step(0) + STEPS * (step(1) + STEPS * step(2));
  out.y = step(3) + STEPS * step(4);
}

/** The instance that answers a call in place of a cold one: the nearest that is warm, or none. */
export function rescues(cold: readonly number[], mine: number, count: number, lost = -1): number {
  if (!isBeaten(cold[mine] ?? 0)) return -1;
  for (let away = 1; away < count; away++)
    for (const other of [mine - away, mine + away])
      if (other >= 0 && other < count && other !== lost && !isBeaten(cold[other] ?? 0))
        return other;
  return -1;
}

/** Share of its coldness below which an instance answers in time by itself. */
export const BEATEN = (() => {
  let share = 1;
  while (share > 0 && isBeaten(share * COLD_SECONDS)) share -= 0.01;
  return share;
})();

export const FROST = /* glsl */ `
// How cold instance i is, 1 to 0.
float coldOf(vec2 pack, float i) {
  float at = i < 2.5 ? i : i - 3.;
  float unit = at < .5 ? 1. : at < 1.5 ? ${1 / STEPS} : ${1 / STEPS ** 2};
  return mod(floor((i < 2.5 ? pack.x : pack.y) * unit), ${STEPS}.) / ${STEPS - 1}.;
}`;

/** Needs FROST. The same as `rescues`, for the traffic. */
export const HEDGE = /* glsl */ `
float rescues(vec2 pack, float mine, float count, float lost) {
  for (float away = 1.; away < count; away++) {
    for (float way = -1.; way < 2.; way += 2.) {
      float other = mine + way * away;
      if (other >= 0. && other < count && other != lost && coldOf(pack, other) <= ${BEATEN.toFixed(2)}) return other;
    }
  }
  return -1.;
}`;

/** Ice on a pane, needs `ns`. x how much of it is there, y how bright its crystals are. `edge`: metres to the frame. */
export const ICE = /* glsl */ `
vec2 ice(vec2 at, float edge, float cold) {
  // Needles: a ridge in noise that is bent by coarser noise. Fine ones grow on the coarse ones.
  vec2 bent = at + (vec2(ns(at * 6.), ns(at * 6. + 19.)) - .5) * .22;
  float coarse = 1. - abs(2. * ns(bent * 17.) - 1.), fine = 1. - abs(2. * ns(bent * 46. + 7.) - 1.);
  float grown = coarse * .62 + fine * .38;
  // It melts from the middle of the pane, and holds longest in the corners.
  float here = smoothstep(0., .34, cold * 1.3 + exp(-edge * 16.) * .30 - .34 + (grown - .5) * .55);
  return vec2(here, pow(coarse, 5.) * .75 + pow(fine, 4.) * .5);
}`;
