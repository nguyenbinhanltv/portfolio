import { describe, expect, it } from "vitest";
import { STOREYS } from "../hall/shaft";
import { sideOf } from "./compare";
import { career, earlier, idOf, projectsOf } from "./career";
import { experience, facts, years } from "./profile";
import { systems } from "./systems";

const MONTHS =
  "January February March April May June July August September October November December".split(
    " ",
  );
/** Months since the year 0, for every "March 2023" in a text. */
const monthsIn = (text: string) =>
  [...text.matchAll(/([A-Z][a-z]+) (\d{4})/g)].map(([, m, y]) => +y! * 12 + MONTHS.indexOf(m!));

describe("the career", () => {
  it("has a storey for every job, below the first one", () => {
    expect(career.length).toBe(STOREYS - 1);
    expect(new Set(career.map(idOf)).size).toBe(career.length);
  });

  it("goes back without a gap of more than a month", () => {
    const spans = career.map(({ when }) => monthsIn(when)).filter((span) => span.length > 0);
    expect(spans[0]!.length).toBe(1);
    for (let i = 1; i < spans.length; i++) {
      const [from, to] = spans[i]!;
      expect(from).toBeLessThan(to!);
      expect(spans[i - 1]![0]! - to!).toBeLessThanOrEqual(1);
      expect(spans[i - 1]![0]!).toBeGreaterThanOrEqual(to!);
    }
  });

  it("agrees with what is said at a glance", () => {
    const [now, first] = [career[0]!, career.at(-1)!];
    expect(facts.find(([term]) => term === "Now")![1]).toContain(
      now.when.replace("Since", "since"),
    );
    expect(experience[0]!.slice(0, 2)).toEqual([now.name, now.when]);
    const since = years.match(/\d{4}/g)!;
    expect(first.when).toContain(since[0]);
    expect(now.text).toContain(`Since August ${since[1]} I lead`);
  });

  it("names every project once, at the job that it comes from", () => {
    const named = career.flatMap(projectsOf);
    expect(named.map((s) => s.slug).sort()).toEqual(systems.map((s) => s.slug).sort());
    for (const stage of career)
      for (const system of projectsOf(stage)) {
        const [from, to] = monthsIn(stage.when);
        const [began, ended] = monthsIn(new Map(system.facts).get("Since") ?? sideOf(system).when);
        expect(began).toBeGreaterThanOrEqual(from!);
        if (to) expect(ended).toBeLessThanOrEqual(to);
      }
  });

  it("says what the others were built with", () => {
    for (const stage of career)
      expect(Boolean(stage.projects || stage.built || stage.link), stage.name).toBe(true);
    expect(earlier.map(({ name }) => name)).toEqual(["INOTEK", "First job"]);
  });
});
