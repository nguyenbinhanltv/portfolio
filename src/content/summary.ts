/**
 * The person and the work on one page, for the file of somebody who hires. All of it stands on other pages
 * of this site, so it says nothing that a reader could not check there.
 */
import { earlier } from "./career";
import { sideOf } from "./compare";
import { facts, more, profile } from "./profile";
import { type Entry, featured, gist } from "./project";
import { systems } from "./systems";

export interface Job {
  title: string;
  when: string;
  /** "Tech lead, team of 7" */
  part: string;
  text: string;
  built: string;
  to: string;
}
export interface Summary {
  name: string;
  headline: string;
  facts: [term: string, detail: string][];
  work: Job[];
  /** Jobs before those, which no project of this site tells about. */
  before: { title: string; when: string; part: string; text: string; built: string }[];
  own: { title: string; text: string; to: string }[];
  strengths: string;
  links: [label: string, href: string][];
}

const STRENGTHS = "Strengths";

export const summaryOf = (projects: Entry[]): Summary => ({
  name: profile.name,
  headline: profile.brief.join(" "),
  facts: [...facts, ...more.filter(([term]) => term !== STRENGTHS)],
  work: systems.map((system) => {
    const { title, slug, when, role, team } = sideOf(system);
    return {
      title,
      when,
      part: `${role}, ${team.toLowerCase()}`,
      text: system.summary,
      built: new Map(system.facts).get("Built with")!,
      to: `work/${slug}/`,
    };
  }),
  before: earlier.map(({ name, when, role, text, built }) => ({
    title: name,
    when,
    part: role,
    text,
    built: built!,
  })),
  own: featured(projects).map(({ id, data }) => ({
    title: data.title,
    text: gist(data),
    to: `lab/${id}/`,
  })),
  strengths: more.find(([term]) => term === STRENGTHS)![1],
  links: profile.links,
});

/** Without the parts of an address that nobody types. */
export const plain = (href: string) => href.replace(/^https?:\/\/(www\.)?|\/$/g, "");

/** The same as plain text, for an email, a chat or the system that keeps the applicants. */
export function textOf(summary: Summary, address: string): string {
  const { name, headline, facts, work, before, own, strengths, links } = summary;
  const part = (heading: string, blocks: string[], between = "\n") =>
    `${heading.toUpperCase()}\n${blocks.join(between)}`;
  return [
    `${name}\n${headline}`,
    facts.map(([term, detail]) => `${term}: ${detail}`).join("\n"),
    part(
      "Work",
      [...work, ...before].map(
        ({ title, when, part, text, built }) =>
          `${title} (${when})\n${part}\n${text}\nBuilt with ${built}`,
      ),
      "\n\n",
    ),
    part(
      "Own projects",
      own.map(({ title, text }) => `${title}: ${text}`),
    ),
    part(STRENGTHS, [strengths]),
    [...links.map(([label, href]) => `${label}: ${href}`), `This page: ${address}`].join("\n"),
  ].join("\n\n");
}
