import { describe, expect, it } from "vitest";
import { earlier } from "./career";
import { more, profile } from "./profile";
import type { Entry } from "./project";
import { summaryOf, textOf } from "./summary";
import { systems } from "./systems";

const lab = {
  id: "one",
  data: { title: "One", summary: "Does it. Then more.", featured: 1, published: true },
} as unknown as Entry;
const summary = summaryOf([lab]);
const text = textOf(summary, "https://example.com/about/summary/");

describe("the summary on one page", () => {
  it("says of every system what its page says", () => {
    expect(summary.work.map(({ title }) => title)).toEqual(systems.map(({ title }) => title));
    summary.work.forEach(({ part, when, text, built }, i) => {
      const told = [systems[i]!.summary, ...systems[i]!.facts.map(([, detail]) => detail)];
      expect(told).toContain(part);
      expect(told).toContain(built);
      expect(told).toContain(when.replace(/^Since /, ""));
      expect(told).toContain(text);
    });
  });

  it("says of the jobs before them what the page about the career says", () => {
    expect(summary.before).toHaveLength(earlier.length);
    for (const { name, when, role, text: line, built } of earlier)
      for (const said of [name, when, role, line, built!]) expect(text).toContain(said);
  });

  it("leaves nothing out that the page about the person has at a glance", () => {
    const all = [...summary.facts.map(([, detail]) => detail), summary.strengths];
    expect(all).toEqual(expect.arrayContaining(more.map(([, detail]) => detail)));
  });

  it("is the same in plain text, with addresses that can be pressed", () => {
    for (const { title, part, text: line, built } of summary.work)
      for (const said of [title, part, line, built]) expect(text).toContain(said);
    expect(text).toContain("One: Does it.\n");
    for (const [, href] of profile.links) expect(text).toContain(href);
    expect(text).toContain("https://example.com/about/summary/");
    expect(text).not.toMatch(/undefined|<|\n{3}/);
  });

  it("holds no address or number that is not public here", () => {
    expect(text).not.toMatch(/\S@\S/);
    expect(text).not.toMatch(/\+?\d[\d ()-]{8,}/);
  });
});
