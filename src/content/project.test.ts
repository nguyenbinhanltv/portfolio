import { expect, it } from "vitest";
import { z } from "astro/zod";
import { type Entry, featured, grouped, projectSchema } from "./project";

const schema = projectSchema(z.any());

const good = {
  title: "Test bench",
  tag: "3D",
  kind: "tool",
  from: 2024,
  summary: "A bench.",
  role: "Solo project",
  status: "live",
  built: ["three.js"],
  published: true,
  rights: "own",
};
const entry = (id: string, more: object = {}): Entry => ({
  id,
  data: schema.parse({ ...good, ...more }),
});
const ids = (entries: Entry[]) => entries.map((e) => e.id);

it("accepts a project written in ten lines, and keeps it a draft unless told otherwise", () => {
  expect(schema.safeParse(good).success).toBe(true);
  expect(schema.parse({ ...good, published: undefined }).published).toBe(false);
});

it("refuses long copy, unknown fields, open links and work without credit", () => {
  for (const bad of [
    { title: "One two three four five" },
    { summary: "word ".repeat(26) },
    { steps: [{ name: "Fine", text: "word ".repeat(36) }] },
    { sumary: "a typo" },
    { links: [{ label: "Play", href: "http://example.com" }] },
    { links: [{ label: "Play", href: "javascript:alert(1)" }] },
    { rights: "team" },
    { rights: "reuse" },
    { to: 2023 },
    { featured: 1 },
    { steps: [{ name: "Fine", text: "Fine.", parts: ["wheels"] }] },
    { proof: [{ text: "Trust me", href: "http://example.com" }] },
  ])
    expect(schema.safeParse({ ...good, ...bad }).success, JSON.stringify(bad)).toBe(false);
  expect(schema.safeParse({ ...good, rights: "team", credit: "With Lan" }).success).toBe(true);
});

it("lists published projects by kind, newest first, without empty headings", () => {
  const list = grouped([
    entry("old"),
    entry("draft", { published: false }),
    entry("game", { kind: "game" }),
    entry("long", { from: 2020, to: 2026 }),
    entry("new", { from: 2025 }),
  ]);
  expect(list.map(([heading, projects]) => [heading, ids(projects)])).toEqual([
    ["Tools", ["long", "new", "old"]],
    ["Games", ["game"]],
  ]);
});

it("puts chosen projects on the home page in order, one to a place", () => {
  const steps = [{ name: "One", text: "A step." }];
  const b = entry("b", { featured: 2, steps });
  expect(
    ids(
      featured([
        b,
        entry("a", { featured: 1, steps }),
        entry("c"),
        entry("d", { featured: 3, steps, published: false }),
      ]),
    ),
  ).toEqual(["a", "b"]);
  expect(() => featured([b, entry("e", { featured: 2, steps })])).toThrow("b and e");
});
