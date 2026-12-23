/**
 * Load balancing that can be seen: before a service with several instances the stream of calls splits,
 * and each call goes into one of them. A new instance gets its share as soon as it stands.
 */
import { instanceOf, storey } from "./stack";

/** Where on its way a call turns toward its instance, and where it is level with it. */
const [TURNS, LEVEL] = [0.42, 0.68];
/** How far a new instance has to have settled before calls turn to it. */
const SETTLED = 0.75;
/** From one call to the next. Steps of this size fill a circle evenly, so nobody has to wait twice. */
const NEXT = 0.618034;

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** The number that decides which instance call `n` goes to, 0 to 1. */
export const lotOf = (n: number): number => (n * NEXT) % 1;

/** The instance that takes this call in place of the one that is lost. Every other gets as many of them. */
export const stepsIn = (lot: number, lost: number, whole: number): number =>
  (lost + 1 + Math.floor(((lot * 97.3) % 1) * (whole - 1))) % whole;

/**
 * How far above the middle of one instance alone this call goes in, as a share of its height. `w` is
 * how many there are, with the fraction that the newest one has got. One of them may be `lost`, and
 * `shift` is how far its calls have turned to the others. BALANCE does the same.
 */
export function berth(lot: number, w: number, lost = -1, shift = 0): number {
  const whole = Math.max(1, Math.floor(w + 1e-3));
  const mine = instanceOf(lot, whole);
  let now = storey(mine, w)[0];
  if (shift > 0 && mine === lost && whole > 1)
    now += (storey(stepsIn(lot, lost, whole), w)[0] - now) * shift;
  const grown = w - whole;
  if (grown <= 0 || instanceOf(lot, whole + 1) !== whole) return now;
  return now + (storey(whole, w)[0] - now) * smoothstep(SETTLED, 1, grown);
}

/** How much of that height a call has at `t` on its way from one service to the next. */
export const enters = (t: number): number => smoothstep(TURNS, LEVEL, t);
export const leaves = (t: number): number => enters(1 - t);

/** Needs STACK. */
export const BALANCE = /* glsl */ `
float berth(float lot, float w, float gone, float shift) {
  float whole = max(1., floor(w + 1e-3)), grown = w - whole, mine = instanceOf(lot, whole);
  float now = storey(mine, w).x;
  if (shift > 0. && mine == gone && whole > 1.)
    now = mix(now, storey(mod(gone + 1. + floor(fract(lot * 97.3) * (whole - 1.)), whole), w).x, shift);
  if (grown <= 0. || instanceOf(lot, whole + 1.) != whole) return now;
  return mix(now, storey(whole, w).x, smoothstep(${SETTLED}, 1., grown));
}
float enters(float t) { return smoothstep(${TURNS.toFixed(2)}, ${LEVEL.toFixed(2)}, t); }`;
