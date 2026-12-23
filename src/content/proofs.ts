/** Which skills this site shows, and the sentence that does. Made with the search, while the site is built. */
import { type Found, shows } from "../app/find";
import type { Place } from "./places";
import { type Skill, skills } from "./skills";

export interface Proof {
  skill: Skill;
  /** The best of the places that show it, and how many do. */
  found: Found;
  places: number;
}

/** Naming a skill among one's strengths shows nothing. */
const CLAIMED = "Strengths";
const said = (pieces: Found["where"]) => pieces.map(([text]) => text).join("");

export function proofsOf(places: readonly Place[]): { shown: Proof[]; missing: Skill[] } {
  const shown: Proof[] = [];
  const missing: Skill[] = [];
  for (const skill of skills) {
    const found = skill.look
      ? shows(places, skill.look).filter(({ where }) => said(where) !== CLAIMED)
      : [];
    if (found[0]) shown.push({ skill, found: found[0], places: found.length });
    else missing.push(skill);
  }
  return { shown, missing };
}
