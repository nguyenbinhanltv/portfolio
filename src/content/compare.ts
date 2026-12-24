/** What the page that sets two projects side by side says. All of it comes from their own pages. */
import { nameOf, STANDARD, writeScene } from "../app/scene";
import type { SystemPage } from "./types";

/** Something a project is built with. `kind` says which of its kind, and does not count as a difference. */
export interface Tool {
  name: string;
  kind?: string;
}
export interface Side {
  slug: string;
  title: string;
  /** Without its last word, "platform" or "network". Two of these fit beside each other on a phone. */
  short: string;
  role: string;
  team: string;
  when: string;
  handles: string;
  built: Tool[];
  fails: { name: string; text: string; action: string; to: string };
  steps: { name: string; to: string }[];
}

const CLUSTERS: Record<string, string> = {
  "AWS EKS": "AWS EKS",
  EKS: "AWS EKS",
  "self-hosted Kubernetes": "self-hosted",
};
/** Every cluster is Kubernetes, wherever it stands. */
export const toolOf = (name: string): Tool =>
  CLUSTERS[name] ? { name: "Kubernetes", kind: CLUSTERS[name] } : { name };

const capital = (text: string) => text.replace(/^./, (first) => first.toUpperCase());

export function sideOf(system: SystemPage): Side {
  const { slug, title, brief, scenario, steps } = system;
  const facts = new Map(system.facts);
  const fact = (term: string) => facts.get(term) ?? "";
  // "Tech lead, team of 7"
  const [role, team] = fact("Role").split(/, (?=(?:core )?team of )/);
  const lost = system.nodes.find(({ id }) => id === scenario.drop);
  const scene = writeScene({
    ...STANDARD,
    load: scenario.load,
    down: lost ? [nameOf(lost.label)] : [],
  });
  return {
    slug,
    title,
    short: title.slice(0, title.lastIndexOf(" ")),
    role: role!,
    team: capital(team!),
    when: facts.has("Since") ? `Since ${fact("Since")}` : fact("When"),
    // Its first sentence is the role again.
    handles: brief.slice(brief.indexOf(". ") + 2).replace(/\.$/, ""),
    built: fact("Built with").split(", ").map(toolOf),
    fails: {
      name: capital(scenario.name.replace("Drill: ", "")),
      text: scenario.text,
      action: scenario.action,
      to: `work/${slug}/${scene}`,
    },
    steps: steps.map(({ name }) => ({ name, to: `work/${slug}/#${nameOf(name)}` })),
  };
}
