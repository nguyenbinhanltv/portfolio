/** The page needs this file at once, so it must not bring three.js along. */
export type Triple = [number, number, number];

/** What comes through the oculus at one time of day. Colour times strength. */
export interface Sky {
  /** The light of the sky itself, which fills the shade. */
  shade: Triple;
  /** The beam: the moon at night, else the sun. */
  beam: Triple;
  /** Share of their power that the lamps in the hall run at. */
  lamps: number;
}

const MOON: Triple = [0.63, 0.96, 1.725];

/**
 * By the visitor's own clock. The nights are blue all through. By day the sun is silver at its
 * highest and golden on both sides of that. It stays dim enough for white words, because this is a
 * hall with one hole in its roof.
 */
const HOURS: { at: number; shade: Triple; beam: Triple; lamps: number }[] = [
  { at: 5, shade: MOON, beam: MOON, lamps: 1 },
  { at: 6.5, shade: [0.82, 0.86, 1.5], beam: [2.7, 1.45, 1.1], lamps: 0.9 },
  { at: 8.5, shade: [0.85, 1.05, 1.7], beam: [3.7, 2.45, 1.2], lamps: 0.75 },
  { at: 11, shade: [0.75, 1.15, 1.9], beam: [2.7, 2.9, 3.05], lamps: 0.75 },
  { at: 14, shade: [0.75, 1.15, 1.9], beam: [2.7, 2.9, 3.05], lamps: 0.75 },
  { at: 16, shade: [0.85, 1.05, 1.7], beam: [3.7, 2.45, 1.2], lamps: 0.75 },
  { at: 17.75, shade: [0.84, 0.8, 1.35], beam: [3.6, 1.55, 0.55], lamps: 0.9 },
  { at: 19, shade: MOON, beam: MOON, lamps: 1 },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

export function skyAt(hour: number): Sky {
  const time = ((hour % 24) + 24) % 24;
  const next = HOURS.findIndex((h) => h.at > time);
  // Before the first and after the last it is night, and both of these are night.
  const a = HOURS[next <= 0 ? 0 : next - 1]!;
  const b = HOURS[next <= 0 ? 0 : next]!;
  const t = a === b ? 0 : smooth((time - a.at) / (b.at - a.at));
  const mix = (from: Triple, to: Triple) => from.map((v, i) => v + (to[i]! - v) * t) as Triple;
  return {
    shade: mix(a.shade, b.shade),
    beam: mix(a.beam, b.beam),
    lamps: a.lamps + (b.lamps - a.lamps) * t,
  };
}

/** Hours since midnight where the visitor is. */
export function hourOf(date: Date): number {
  return date.getHours() + date.getMinutes() / 60;
}
