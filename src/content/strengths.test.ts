import { expect, it } from "vitest";
import kiln from "./lab/pixel-kiln/index.md?raw";
import studio from "./lab/aaa-studio/index.md?raw";
import { profile } from "./profile";
import { proofOf, strengths } from "./strengths";
import { systems } from "./systems";

/** The words of a project, by the address of its page. */
const pages: Record<string, { steps: string[]; all: string }> = {
  "lab/pixel-kiln/": { steps: [...kiln.matchAll(/- name: (.+)/g)].map(([, s]) => s!), all: kiln },
  "lab/aaa-studio/": {
    steps: [...studio.matchAll(/- name: (.+)/g)].map(([, s]) => s!),
    all: studio,
  },
  ...Object.fromEntries(
    systems.map((s) => [
      `work/${s.slug}/`,
      { steps: s.steps.map(({ name }) => name), all: JSON.stringify(s) },
    ]),
  ),
};
/** How a project says it, where that is not the name of the strength. */
const SAID: Record<string, string> = {
  CQRS: "separate commands from queries",
  "Message queues": "RabbitMQ",
  "Distributed locks": "Redis lock",
};

it("shows every strength at a step that a project has", () => {
  for (const [name, page, step] of strengths) {
    expect(pages[page]!.steps, name).toContain(step);
    expect(pages[page]!.all, name).toContain(SAID[name] ?? name);
  }
  expect(proofOf(strengths[2]!)).toBe("work/dashcam/#a-lock-on-every-slot");
});

it("names the same strengths as the summary", () => {
  const short = (name: string) => (name === "Model Context Protocol" ? "MCP" : name).toLowerCase();
  // The first two are the role itself, and the page begins with that.
  expect(strengths.map(([name]) => name.toLowerCase())).toEqual(profile.knows.slice(2).map(short));
});
