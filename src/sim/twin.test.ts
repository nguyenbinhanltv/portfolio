import { describe, expect, it } from "vitest";
import { findSystem } from "../content/systems";
import { advance, createWorld, hasten, toggleBypass, toggleOutage } from "./engine";
import { keeperOf, Twin } from "./twin";

const controls = { load: 6, autoscale: true };
const run = (id = "work", seconds = 6) => {
  const world = createWorld(findSystem("warranty"));
  for (let t = 0; t < seconds; t += 0.05) advance(world, controls, 0.05);
  toggleOutage(world, id);
  return world;
};
const both = (world: ReturnType<typeof run>, twin: Twin, seconds: number) => {
  for (let t = 0; t < seconds; t += 0.05) {
    advance(world, controls, 0.05);
    twin.step(controls, 0.05);
  }
};

describe("the same system without its queue", () => {
  it("only exists where a queue keeps the work of a service", () => {
    const world = createWorld(findSystem("warranty"));
    expect(keeperOf(world, "work")).toBe("bull");
    expect(keeperOf(world, "api")).toBeUndefined();
    toggleBypass(world, "bull");
    expect(keeperOf(world, "work")).toBeUndefined();
  });

  it("loses calls that the real one keeps, and falls again", () => {
    const world = run();
    const twin = new Twin(world, "bull");
    both(world, twin, 8);
    expect(world.success).toBeGreaterThan(0.99);
    expect(twin.world.success).toBeLessThan(0.7);
    both(world, twin, 3);
    expect(world.nodes.work!.down).toBe(0);
    expect(twin.world.nodes.work!.down).toBeGreaterThan(0);
    expect(twin.over).toBe(false);
  });

  it("does nothing to the real one", () => {
    const [alone, watched] = [run(), run()];
    const twin = new Twin(watched, "bull");
    both(watched, twin, 12);
    for (let t = 0; t < 12; t += 0.05) advance(alone, controls, 0.05);
    expect(watched).toEqual(alone);
  });

  it("ends once both are alike again", () => {
    const world = run();
    const twin = new Twin(world, "bull");
    let seconds = 0;
    while (!twin.over && seconds < 60) {
      both(world, twin, 0.05);
      seconds += 0.05;
    }
    expect(seconds).toBeGreaterThan(17);
    expect(seconds).toBeLessThan(31);
  });

  it("ends when the real queue is left out too", () => {
    const world = run();
    const twin = new Twin(world, "bull");
    both(world, twin, 1);
    expect(twin.over).toBe(false);
    toggleBypass(world, "bull");
    expect(twin.over).toBe(true);
  });

  it("is repaired by the same hand", () => {
    const world = run();
    const twin = new Twin(world, "bull");
    both(world, twin, 1);
    hasten(world, "work", 9);
    both(world, twin, 0.1);
    expect(world.nodes.work!.down).toBe(0);
    expect(twin.world.nodes.work!.down).toBe(0);
  });
});
