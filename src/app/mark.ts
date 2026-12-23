import drawing from "../../art/mark.svg?raw";
import { isOverloaded, type World } from "../sim/engine";

/** The outlines of the logo: two legs, and the crossbar as it lies between them. */
export const [LEGS, BAR] = [...drawing.matchAll(/ d="(.+?)"/g)].map(([, d]) => d!) as [
  string,
  string,
];
/** What brings the crossbar from there back into the letter: units of the drawing, and degrees around its middle. */
export const LIFT = { x: 3.4, y: -41.5, turn: 28.05 };
/** The middle of the crossbar where it lies. */
export const MIDDLE = { x: 159, y: 204.5 };

/** The logo is the smallest picture of the system. Its crossbar holds, sags, or has come down. */
export type Mark = "whole" | "sags" | "fallen";

export function markOf({ nodes }: World): Mark {
  const all = Object.values(nodes);
  // What a standby has taken over is not missing any more.
  if (all.some((s) => s.down > 0 && s.standby <= 0)) return "fallen";
  return all.some((s) => isOverloaded(s) || s.strain > 0.2) ? "sags" : "whole";
}
