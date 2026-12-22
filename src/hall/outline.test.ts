import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { createWorld, failOver, step, toggleOutage } from "../sim/engine";
import { mendedOf, seenOf, storeysOf } from "./outline";

describe("the outline of a fallen shape", () => {
  const def = systems[0]!;

  it("is drawn out from nothing to all of it while the outage lasts", () => {
    const world = createWorld(def);
    const node = world.nodes.work!;
    expect(mendedOf(node)).toBe(1);
    toggleOutage(world, "work");
    expect(mendedOf(node)).toBe(0);
    let last = 0;
    while (node.down > 0) {
      expect(mendedOf(node)).toBeGreaterThanOrEqual(last);
      last = mendedOf(node);
      step(world, { load: 2, autoscale: true, limit: false });
    }
    expect(last).toBeGreaterThan(0.95);
  });

  it("stays until the shape has filled it again", () => {
    const up = { down: 0, standby: 0, overrun: 0 };
    const down = { ...up, down: 5 };
    expect(seenOf(up, 0, 1, 0)).toBe(0);
    expect(seenOf(down, 0.1, 1, 0)).toBe(0);
    expect(seenOf(down, 1, 1, 0)).toBe(1);
    expect(seenOf(up, 1, 0, 0)).toBe(1);
    expect(seenOf(up, 0.3, 0.5, 0)).toBe(1);
    expect(seenOf(up, 0.01, 1, 0)).toBe(0);
    // Everything on the page that does not exist lies there for good.
    expect(seenOf({ ...down, down: Infinity }, 1, 1, 0)).toBe(0);
  });

  it("makes room for a standby", () => {
    const world = createWorld(def);
    toggleOutage(world, "pg");
    failOver(world, "pg");
    const node = world.nodes.pg!;
    expect(seenOf(node, 1, 1, 0)).toBe(1);
    expect(seenOf(node, 1, 1, 0.6)).toBe(0);
  });

  it("shows as many storeys as will come back", () => {
    const node = { down: 9, standby: 0, overrun: 0, instances: 4 };
    expect(storeysOf(node, 1)).toBe(4);
    expect(storeysOf({ ...node, down: 4 }, 1)).toBe(1);
  });
});
