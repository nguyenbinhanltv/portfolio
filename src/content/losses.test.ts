import { describe, expect, it } from "vitest";
import { canLose, createWorld, hasStandby, toggleOutage } from "../sim/engine";
import { HURTS, LOAD, lossesOf } from "./losses";
import { systems } from "./systems";

describe.each(systems)("the table of $slug", (system) => {
  const rows = lossesOf(system);

  it("has a row for everything that can fail", () => {
    const able = system.nodes.filter(({ kind }) => /service|store|external/.test(kind));
    expect([...new Set(rows.map(({ breaks: [, id] }) => id))]).toEqual(able.map(({ id }) => id));
    // It has to fit a phone, under the picture.
    expect(rows.length).toBeLessThanOrEqual(6);
  });

  it("says that one loss hurts, and only one", () => {
    const hurts = rows.filter(({ lost }) => lost >= HURTS);
    expect(hurts).toHaveLength(1);
    expect(hurts[0]!.breaks[0]).toBe("all");
    expect(rows.filter(({ caught }) => /Nothing|Partly/.test(caught))).toEqual(hurts);
  });

  it("can be shown in the hall", () => {
    for (const {
      breaks: [way, id],
    } of rows) {
      const world = createWorld(system);
      if (way === "one") expect(canLose(world, id)).toBe(true);
      toggleOutage(world, id);
      expect(world.nodes[id]!.down).toBeGreaterThan(0);
      expect(hasStandby(world, id)).toBe(way === "standby");
    }
  });
});

it("is measured at the load that every visitor finds", () => {
  expect(LOAD).toBe(2);
  const parts = lossesOf(systems[0]!).map(({ part, caught, lost }) => [part, caught, lost]);
  expect(parts).toContainEqual(["Workers", "Their queue", 0]);
  expect(parts).toContainEqual(["PostgreSQL", "Its standby", 0]);
  expect(parts).toContainEqual(["Claims API, both", "Nothing", 40]);
});

describe("the button of a step", () => {
  const steps = systems.flatMap((system) => system.steps.map((step) => ({ system, step })));

  it.each(steps)("$step.name: breaks what the step speaks of", ({ system, step }) => {
    const [way, id] = step.breaks;
    const world = createWorld(system);
    // A step about the whole system may take any part of it.
    expect(step.nodes.length === 0 || step.nodes.includes(id)).toBe(true);
    if (way === "one") expect(canLose(world, id)).toBe(true);
    toggleOutage(world, id);
    if (way === "standby") expect(hasStandby(world, id)).toBe(true);
    expect(step.action.split(" ").length).toBeLessThanOrEqual(3);
  });
});
