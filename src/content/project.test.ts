import { expect, it } from "vitest";
import { z } from "astro/zod";
import { type Entry, featured, framed, grouped, inShort, madeWith, projectSchema } from "./project";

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
    ...["http://example.com", "javascript:alert(1)", "/lab/"].map((href) => ({
      steps: [{ name: "Fine", text: "Fine.", proof: [{ text: "Trust me", href }] }],
    })),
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

it("takes a clip that lies beside the project, or the address of one", () => {
  const clip = (src: string) =>
    schema.safeParse({ ...good, clip: { src, poster: "./play.jpg", alt: "It runs." } }).success;
  expect(clip("./play.mp4")).toBe(true);
  expect(clip("https://example.com/play.mp4")).toBe(true);
  for (const src of ["play.mp4", "../play.mp4", "./play.mov", "http://example.com/play.mp4"])
    expect(clip(src), src).toBe(false);
});

it("takes a clip in other languages, but only beside the clip itself", () => {
  const film = (src: string) => ({ src, poster: "./play.jpg", alt: "It runs." });
  const versions = [film("./play-vi.mp4"), film("./long-vi.mp4")];
  const fits = (more: object) => schema.safeParse({ ...good, ...more }).success;
  expect(fits({ clip: film("./play.mp4"), versions })).toBe(true);
  expect(fits({ versions })).toBe(false);
  expect(fits({ clip: film("./play.mp4"), versions: [...versions, film("./a.mp4")] })).toBe(false);
});

it("says in one line what a project is, for a phone", () => {
  expect(inShort(entry("a", { search: "Test bench: a bench in the browser" }).data)).toBe(
    "A bench in the browser",
  );
  expect(inShort(entry("b", { summary: "A bench. It stands." }).data)).toBe("A bench.");
});

it("says how much Play downloads", () => {
  const links = [{ label: "Play", href: "https://example.com/" }];
  expect(schema.safeParse({ ...good, links }).success).toBe(false);
  expect(schema.safeParse({ ...good, links, loads: 12 }).success).toBe(true);
});

it("finds what was made with a project, but no drafts", () => {
  const made = { madeWith: { project: "bench", what: "the hero" } };
  const all = [entry("bench"), entry("game", made), entry("draft", { ...made, published: false })];
  expect(ids(madeWith(all, "bench"))).toEqual(["game"]);
  expect(madeWith(all, "game")).toEqual([]);
});

it("opens a game over the page only from an address beside this site", () => {
  const game = { title: "A Game" };
  expect(framed(game, "https://a-game.alandev.io.vn/")).toBe("A Game");
  for (const other of [
    "https://alandev.io.vn/",
    "https://example.com/",
    "https://a-game.alandev.io.vn.example.com/",
    "https://example.com/?https://a-game.alandev.io.vn/",
    "http://a-game.alandev.io.vn/",
  ])
    expect(framed(game, other), other).toBeUndefined();
});
