export type Random = () => number;

/** Mulberry32. Seeded, so the same system always condenses into the same dots. */
export function seededRandom(seed: number): Random {
  let s = seed | 0;
  return () => {
    // The state only ever counts up, so it cannot fall into a short loop.
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
