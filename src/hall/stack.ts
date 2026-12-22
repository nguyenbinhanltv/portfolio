/**
 * A service is a stack of equal instances, so what autoscaling does can be seen and counted. A new
 * one swells out of the top like a drop, hangs there for a moment and settles as the next layer.
 * One that is no longer needed goes the same way back.
 */

/** How much the whole stack grows with every instance, as a share of one alone. */
const TALLER = 0.1;
/** Air between two instances. */
const GAP = 0.05;
/** How far a new one rises above its place before it settles. */
const LIFT = 0.3;

/** Seconds an instance takes to split off or to go back. Less than the simulation waits between two. */
export const SPLIT = 1.1;

/** Height of a stack of `w` instances. One alone is 1 high. */
export const stackHeight = (w: number) => 1 + TALLER * Math.max(w - 1, 0);

/** Moves the number of instances on screen toward the real one, faster if it is far behind. */
export function count(shown: number, real: number, dt: number): number {
  const gap = real - shown;
  const most = (dt / SPLIT) * Math.max(1, Math.abs(gap));
  return Math.abs(gap) <= most ? real : shown + Math.sign(gap) * most;
}

/**
 * Middle and height of instance `i` in a stack of `w`, both as shares of the height of one alone.
 * The stack grows upward: its foot stays where it is, and so does the name below it.
 * The fraction of `w` is how far the last one has got. The shaders do the same, see STACK.
 */
export function storey(i: number, w: number): [middle: number, height: number] {
  const whole = Math.floor(w);
  const t = w - whole;
  const grown = t * t * (3 - 2 * t);
  const all = whole + grown;
  const each = stackHeight(all) / all;
  const own = i < whole ? 1 : grown;
  const lift = i < whole ? 0 : LIFT * Math.sin(Math.PI * t);
  const gap = GAP * Math.min(all - 1, 1);
  return [-0.5 + each * (i + own / 2) + lift, Math.max(each * own - gap, 0)];
}

/**
 * Which instance a dot belongs to when there are `n`. Every new one takes an equal share of dots
 * from each of those before it, and all others stay where they are.
 */
export function instanceOf(seed: number, n: number): number {
  let mine = 0;
  for (let m = 2; m <= n; m++) if ((seed * (61 + 37 * m)) % 1 < 1 / m) mine = m - 1;
  return mine;
}

export const STACK = /* glsl */ `
vec2 storey(float i, float w) {
  float whole = floor(w), t = w - whole;
  float grown = t * t * (3. - 2. * t);
  float all = whole + grown;
  float tall = 1. + ${TALLER} * (all - 1.);
  float each = tall / all;
  float own = i < whole ? 1. : grown;
  float lift = i < whole ? 0. : ${LIFT} * sin(3.14159 * t);
  float gap = ${GAP} * min(all - 1., 1.);
  return vec2(-.5 + each * (i + own * .5) + lift, max(each * own - gap, 0.));
}
float instanceOf(float seed, float n) {
  float mine = 0.;
  for (float m = 2.; m <= n; m++) if (fract(seed * (61. + 37. * m)) < 1. / m) mine = m - 1.;
  return mine;
}`;
