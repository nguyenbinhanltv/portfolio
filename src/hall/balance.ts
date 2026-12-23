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

/**
 * How far above the middle of one instance alone this call goes in, as a share of its height. `w` is
 * how many there are, with the fraction that the newest one has got. BALANCE does the same.
 */
export function berth(lot: number, w: number): number {
  const whole = Math.max(1, Math.floor(w + 1e-3));
  const now = storey(instanceOf(lot, whole), w)[0];
  const grown = w - whole;
  if (grown <= 0 || instanceOf(lot, whole + 1) !== whole) return now;
  return now + (storey(whole, w)[0] - now) * smoothstep(SETTLED, 1, grown);
}

/** How much of that height a call has at `t` on its way from one service to the next. */
export const enters = (t: number): number => smoothstep(TURNS, LEVEL, t);
export const leaves = (t: number): number => enters(1 - t);

/** Needs STACK. */
export const BALANCE = /* glsl */ `
float berth(float lot, float w) {
  float whole = max(1., floor(w + 1e-3)), grown = w - whole;
  float now = storey(instanceOf(lot, whole), w).x;
  if (grown <= 0. || instanceOf(lot, whole + 1.) != whole) return now;
  return mix(now, storey(whole, w).x, smoothstep(${SETTLED}, 1., grown));
}
float enters(float t) { return smoothstep(${TURNS.toFixed(2)}, ${LEVEL.toFixed(2)}, t); }`;
