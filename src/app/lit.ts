import type { Shining } from "../hall/shine";

/** The ink of the page, see --ink in site.css. */
const INK = [234, 240, 243] as const;
/** Half the way out, a light still has this share of its strength. It never ends in a visible edge. */
const HALFWAY = 0.42;

/**
 * The picture that fills the letters of a title whose corner is here: its ink, as bright as the hall
 * leaves it, and over it the lights that reach it. Nothing at all while the hall is as always.
 */
export function litBy(
  { left, top, right, bottom }: { left: number; top: number; right: number; bottom: number },
  shining: Shining,
): string {
  const falls = shining.lights.filter(({ x, y, reach }) => {
    const beside = Math.max(left - x, 0, x - right);
    const above = Math.max(top - y, 0, y - bottom);
    return Math.hypot(beside, above) < reach;
  });
  if (falls.length === 0 && shining.left > 0.995) return "";
  const layers = falls.map(({ x, y, reach, color, power }) => {
    const at = (share: number) => `rgb(${color.join(" ")} / ${(power * share).toFixed(2)})`;
    const place = `${Math.round(reach)}px at ${Math.round(x - left)}px ${Math.round(y - top)}px`;
    return `radial-gradient(circle ${place}, ${at(1)}, ${at(HALFWAY)} 50%, ${at(0)})`;
  });
  const ink = `rgb(${INK.map((v) => Math.round(v * shining.left)).join(" ")})`;
  return [...layers, `linear-gradient(${ink}, ${ink})`].join(", ");
}
