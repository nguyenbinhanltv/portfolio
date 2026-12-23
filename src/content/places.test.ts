import { describe, expect, it } from "vitest";
import { placesOf } from "./places";
import { experience, facts } from "./profile";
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
      proof: [],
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
    expect(groups[2]!.places.map((p) => p.to)).toEqual(["about/", "#contact"]);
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
    expect(about).toEqual(expect.arrayContaining(facts));
    expect(about.map(([, text]) => text)).toEqual(
      expect.arrayContaining(experience.map((e) => e[2])),
    );
    for (const place of all) for (const [, text] of place.says) expect(text).toBeTruthy();
  });
});
