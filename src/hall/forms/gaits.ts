/**
 * Ways for the walking person to move, as what each adds to the walk that the shader knows by heart.
 * In radians: how far a knee is bent, and how much more as the leg swings; how far the thighs lean
 * forward, how wide they swing, and how high the free one is lifted; the elbows and their swing; the
 * arms and theirs; how far the body bows. In metres of the statue: how much higher it stands, and the
 * two waves with which it goes up and down in every step. The last number is the pace.
 */
const way = (pace: number, ...adds: number[]): readonly number[] =>
  Array.from({ length: 16 }, (_, i) => (i === 15 ? pace : (adds[i] ?? 0)));

// prettier-ignore
export const GAITS = {
  Walk: way(0),
  Run: way(0.9, -0.2, -0.95, 0.12, 0.24, 0.46, 1.3, -0.05, -0.12, -0.3, -0.2, -0.12, 0.02, 0.1),
  Sneak: way(-0.4, -0.95, -0.35, 0.62, -0.02, 0.42, 1, 0.05, 0.55, 0.12, -0.52, -0.27, -0.06, 0.13),
  March: way(0.1, 0.08, -0.55, -0.02, -0.12, 1.15, -0.3, 0.1, 0, -0.42, 0.03, -0.05, -0.05, 0),
};
export type Gait = keyof typeof GAITS;
