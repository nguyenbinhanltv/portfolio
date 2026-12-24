import { describe, expect, it } from "vitest";
import { journeys, partsOf } from "./follow";
import { skimmed } from "./skim";
import { systems } from "./systems";

describe.each(systems)("the way through $slug", (system) => {
  const { name, stages } = journeys[system.slug]!;
  const linked = (a: string, b: string) =>
    system.links.some(({ from, to }) => (from === a && to === b) || (from === b && to === a));

  it("goes over lines that are there, from where it has been", () => {
    const been = new Set<string>();
    stages.forEach(({ way }, at) => {
      for (const id of way) expect(system.nodes.map((n) => n.id)).toContain(id);
      way.slice(1).forEach((id, i) => {
        expect(linked(way[i]!, id), `${way[i]} to ${id}`).toBe(true);
      });
      // Devices and blockchains speak up by themselves.
      const { kind } = system.nodes.find((n) => n.id === way[0])!;
      if (at > 0 && !["device", "external"].includes(kind)) expect(been).toContain(way[0]);
      for (const id of way) been.add(id);
    });
  });

  it("comes to something new every time, and to almost all parts in the end", () => {
    const parts = stages.map((_, at) => partsOf(stages, at));
    for (const now of parts) expect(now.length).toBeGreaterThan(0);
    expect(parts.flat().length).toBeGreaterThanOrEqual(system.nodes.length - 1);
  });

  it("says no name that the page does not say", () => {
    const page = [
      system.summary,
      system.scenario.text,
      ...system.facts.flat(),
      ...system.steps.flatMap((s) => [s.name, s.text]),
    ].join(" ");
    for (const { says } of stages)
      for (const [word] of says.matchAll(
        /\b(?:\w*[A-Z]\w*[A-Z.]\w*|[A-Z]\w+(?= (?:rules|web|core|lock|app|queue|services)))\b/g,
      ))
        expect(page, says).toContain(word);
    const names = stages.flatMap(({ says }) => skimmed(says).filter((_, i) => i % 2));
    for (const said of names) expect(page).toContain(said);
    expect(names.length).toBeGreaterThan(4);
  });

  it("fits its button and its place", () => {
    expect(name.split(" ").length).toBeLessThanOrEqual(3);
    expect(stages.length).toBe(6);
    for (const { says } of stages) expect(says.length, says).toBeLessThanOrEqual(115);
  });

  it("has a name to stop at in every step of the page", () => {
    for (const { text } of system.steps) {
      const pieces = skimmed(text);
      expect(pieces.join("")).toBe(text);
      // Two steps speak of people and places only.
      if (!/^Drivers book|^The slot engine/.test(text))
        expect(pieces.length, text).toBeGreaterThan(1);
    }
  });
});
