import { describe, expect, it } from "vitest";
import { inBoth } from "../app/pair";
import { nameOf, readScene } from "../app/scene";
import { sideOf } from "./compare";
import { systems } from "./systems";

describe.each(systems)("$slug, side by side with another", (system) => {
  const side = sideOf(system);
  const facts = Object.fromEntries(system.facts);

  it("says what its own page says, and leaves nothing empty", () => {
    expect(`${side.role}, ${side.team}`.toLowerCase()).toBe(facts.Role!.toLowerCase());
    expect(side.when).toMatch(/^Since \w+ \d{4}$|^\w+ \d{4} to \w+ \d{4}$/);
    expect(side.when).toContain(facts.Since ?? facts.When);
    expect(system.brief).toContain(side.handles);
    expect(side.handles).not.toMatch(/lead|engineer|team/i);
    expect(system.title.startsWith(side.short)).toBe(true);
    expect(side.fails.text).toBe(system.scenario.text);
  });
  it("has a name that fits beside another one on a phone", () => {
    expect(side.short.length).toBeLessThanOrEqual(17);
  });
  it("lists every tool once", () => {
    const names = side.built.map(({ name }) => name);
    expect(new Set(names).size).toBe(names.length);
    expect(names).toHaveLength(facts["Built with"]!.split(", ").length);
  });
  it("leads to the drill of its page", () => {
    const scene = readScene(side.fails.to.replace(/.*#/, "#"))!;
    expect(scene.load).toBe(system.scenario.load);
    const lost = system.nodes.filter((n) => scene.down.includes(nameOf(n.label)));
    expect(lost.map(({ id }) => id)).toEqual(system.scenario.drop ? [system.scenario.drop] : []);
  });
  it("leads to steps with addresses of their own", () => {
    const ids = side.steps.map(({ to }) => to.replace(/.*#/, ""));
    expect(new Set([...ids, "top", "next", "contact", "try"]).size).toBe(ids.length + 4);
    // An address with one of these would play a scene instead.
    for (const id of ids) expect(readScene(`#${id}`)).toBeUndefined();
  });
});

it("finds something that any two projects share", () => {
  const all = systems.map((s) => sideOf(s).built.map(({ name }) => name));
  for (const a of all) for (const b of all) expect(inBoth(a, b)).toContain("Kubernetes");
});
