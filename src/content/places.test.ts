import { describe, expect, it } from "vitest";
import { nameOf } from "../app/scene";
import factsPart from "../layouts/Facts.astro?raw";
import drillPart from "../layouts/Scenario.astro?raw";
import { DRILL, FACTS, placesOf } from "./places";
import { career, idOf } from "./career";
import { experience, facts, more, storeys } from "./profile";
import { systems } from "./systems";

const project = (id: string, published: boolean, steps = 1) =>
  ({
    id,
    data: {
      title: id,
      tag: "Tool",
      kind: "tool",
      from: 2026,
      summary: "Does something.",
      role: "Solo project",
      status: "live",
      built: ["Rust", "WebGPU"],
      published,
      rights: "own",
      links: [],
      steps: Array.from({ length: steps }, () => ({ name: "A step", text: "It runs.", parts: [] })),
      pictures: [],
    },
  }) as unknown as Parameters<typeof placesOf>[0][number];

describe("the places of the site", () => {
  const groups = placesOf(
    [project("one", true), project("draft", false), project("small", true, 0)],
    [],
  );
  const all = groups.flatMap((g) => g.places);

  it("are the systems, the projects that are out, and the person", () => {
    expect(groups.map((g) => g.name)).toEqual(["Work", "Lab", "An Nguyen"]);
    expect(groups[0]!.places.map((p) => p.to)).toEqual(systems.map((s) => `work/${s.slug}/`));
    expect(groups[1]!.places.map((p) => p.title).sort()).toEqual(["one", "small"]);
    expect(groups[2]!.places.map((p) => p.to)).toEqual([
      "map/",
      "about/",
      "about/career/",
      "about/summary/",
      "#contact",
    ]);
  });

  it("lead to the list where a project has no page of its own", () => {
    expect(all.find((p) => p.title === "one")!.to).toBe("lab/one/");
    expect(all.find((p) => p.title === "small")!.to).toBe("lab/");
  });

  it("say what their pages say", () => {
    for (const s of systems) {
      const place = all.find((p) => p.to === `work/${s.slug}/`)!;
      const said = place.says.map(([, text]) => text);
      for (const text of [s.summary, ...s.facts.map((f) => f[1]), ...s.steps.map((x) => x.text)])
        expect(said).toContain(text);
    }
    const about = all.find((p) => p.to === "about/")!.says;
    expect(about.map(([where, text]) => [where, text])).toEqual(
      expect.arrayContaining([...facts, ...more]),
    );
    expect(about.map(([, text]) => text)).toEqual(
      expect.arrayContaining(experience.map((e) => e[2])),
    );
    const jobs = all.find((p) => p.to === "about/career/")!.says.map(([, text]) => text);
    for (const { role, when, text } of career)
      expect(jobs).toEqual(expect.arrayContaining([`${role}, ${when}`, text]));
    for (const place of all) for (const [, text] of place.says) expect(text).toBeTruthy();
  });

  it("name parts that the pages have", () => {
    const parts = new Set(
      [...systems.flatMap((s) => s.steps.map((x) => x.name)), ...Object.values(storeys), "A step"]
        .map(nameOf)
        .concat(FACTS, DRILL, ...career.map(idOf)),
    );
    for (const { says } of all) for (const [, , at] of says) if (at) expect(parts).toContain(at);
    expect(factsPart).toContain(`id="${FACTS}"`);
    expect(drillPart).toContain(`id="${DRILL}"`);
    // Without a page of its own there is no part to go to.
    expect(all.find((p) => p.title === "small")!.says.some(([, , at]) => at)).toBe(false);
  });
});
