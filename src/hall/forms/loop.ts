/** How the whip lies at rest. Apart from lash.ts, because every page needs it, and hardly one the rest. */

/** Points of the rope, from the hand to its tip. */
export const LASH = 18;
/** Metres between two points. */
export const LINK = 0.2;
/** Where the hand is at rest, and the shoulder that it cannot leave. */
export const HAND = [-1.28, 0.98] as const;
export const SHOULDER = [-1.62, 1.3] as const;
export const ARM = 1.05;
/** The floor, for the middle of the rope. */
export const FLOOR = 0.09;
/** At rest it falls from the hand to the floor, runs along it, and ends in a loop. */
export function atRest(): Float32Array {
  const at = new Float32Array(LASH * 2);
  let [x, y] = HAND as readonly [number, number];
  // Degrees in which each piece leaves the one before. Straight down is -90.
  const ways = [-80, -72, -62, -40, -12, 0, 0, 0, 2, 8, 28, 62, 100, 142, 186, 232, 280];
  for (let i = 0; i < LASH; i++) {
    at[i * 2] = x;
    at[i * 2 + 1] = Math.max(y, FLOOR);
    const a = ((ways[i] ?? 0) * Math.PI) / 180;
    const link = i > 10 ? LINK * 0.8 : LINK;
    x += Math.cos(a) * link;
    y = Math.max(y + Math.sin(a) * link, FLOOR);
  }
  return at;
}
