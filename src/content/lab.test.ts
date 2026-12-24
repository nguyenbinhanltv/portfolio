import { expect, it } from "vitest";

/** Numbers as the steps of a project write them. "One" and "two" are seldom a claim. */
const NUMBER = /\b(\d[\d,.]*|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+ty)\b/i;
const NOT_NUMBERS = /\b(empty|party|quality|every|property|safety|twenty-first)\b/gi;
/** Numbers whose source is not public yet, and why they may stay. */
const WAITING: Record<string, string[]> = {
  "pixel-kiln": ["Agents make, people decide"],
};

/** The steps of a project file, without a parser: a name, its text, and whether proof follows. */
const stepsOf = (text: string) =>
  text
    .split(/^steps:$/m)[1]!
    .split(/^(?:pictures|clip):$/m)[0]!
    .split(/^ {2}- name: /m)
    .slice(1)
    .map((step) => ({
      name: step.split("\n")[0]!,
      text: step.match(/^ {4}text: (.+)$/m)![1]!,
      proof: /^ {4}proof:$/m.test(step),
    }));

const projects = Object.entries(
  import.meta.glob<string>("./lab/*/index.md", { query: "?raw", import: "default", eager: true }),
);
it("finds the projects", () => expect(projects.length).toBeGreaterThan(3));

it.each(projects)("%s proves every number in its steps", (file, text) => {
  const project = file.split("/").at(-2)!;
  const bare = stepsOf(text)
    .filter(({ text, proof }) => !proof && NUMBER.test(text.replace(NOT_NUMBERS, "")))
    .map(({ name }) => name);
  expect(bare).toEqual(WAITING[project] ?? []);
});
