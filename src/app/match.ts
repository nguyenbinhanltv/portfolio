import { type Skill, skills } from "../content/skills";

/** The skills that a text asks for, in its order: what matters most stands first. */
export function skillsIn(text: string): Skill[] {
  return skills
    .map((skill): [Skill, number] => [skill, text.search(skill.written)])
    .filter(([, at]) => at >= 0)
    .sort(([, a], [, b]) => a - b)
    .map(([skill]) => skill);
}

/** `#skills=redis+kafka`. Only the names of skills, never the text that somebody pasted. */
export const writeSkills = (asked: readonly Skill[]) =>
  asked.length ? `#skills=${asked.map(({ id }) => id).join("+")}` : "";
export function readSkills(hash: string): Skill[] {
  const ids = /^#skills=([\w+-]+)$/.exec(hash)?.[1]!.split("+") ?? [];
  return [...new Set(ids)].flatMap((id) => skills.filter((skill) => skill.id === id));
}

/** The name of the file, when somebody keeps the result. Some systems allow no colon or slash in it. */
export const fileName = (asked: number, shown: number) =>
  `An Nguyen, solution architect${asked ? ` - ${shown} of ${asked} skills` : ""}`;

/** What comes of it, in a sentence. */
export function verdict(asked: number, shown: number): string {
  if (shown === 0)
    return `Nothing on this site shows ${asked === 1 ? "this skill" : `these ${asked} skills`}.`;
  if (asked === 1) return "My work shows this skill.";
  return `My work shows ${shown === asked ? `all ${asked}` : `${shown} of these ${asked}`} skills.`;
}
