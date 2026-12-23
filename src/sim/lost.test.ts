import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import {
  advance,
  canLose,
  createWorld,
  loseOne,
  NOTICE,
  REPLACE_SECONDS,
  running,
  toggleOutage,
  WARM,
  type World,
} from "./engine";
import { SETTLED, Tape } from "./tape";
import { Twin } from "./twin";

const warranty = systems.find((s) => s.slug === "warranty")!;

function at(load: number, seconds: number, autoscale = true): World {
  const world = createWorld(warranty);
  for (let t = 0; t < seconds; t += 0.5) advance(world, { load, autoscale }, 0.5);
  return world;
}

/** Runs on, and says how low the share of answers got. */
function lowest(world: World, load: number, seconds: number, autoscale = true): number {
  let low = 1;
  for (let t = 0; t < seconds; t += 0.05) {
    advance(world, { load, autoscale }, 0.05);
    low = Math.min(low, world.success);
  }
  return low;
}

describe("one instance is lost", () => {
  it("takes only a service that has another one", () => {
    const world = at(1, 5);
    expect(canLose(world, "api")).toBe(true);
    for (const id of ["portal", "bull", "work", "pg"]) expect(canLose(world, id)).toBe(false);
    loseOne(world, "pg");
    expect(world.nodes.pg!.hurt).toBe(0);
  });

  it("goes on with the others, and loses only what was on its way", () => {
    for (const load of [1, 2, 5, 8]) {
      const world = at(load, 40);
      const before = world.success;
      loseOne(world, "api");
      const low = lowest(world, load, REPLACE_SECONDS + 4);
      expect(low).toBeGreaterThan(0.8);
      expect(low).toBeLessThan(before);
      expect(world.success).toBeGreaterThan(0.99);
      expect(running(world.nodes.api!)).toBe(world.nodes.api!.instances);
    }
  });

  it("loses no job that a queue hands out again", () => {
    const world = at(5, 40);
    expect(world.nodes.work!.instances).toBeGreaterThan(1);
    loseOne(world, "work");
    expect(lowest(world, 5, 1)).toBeGreaterThan(0.999);
  });

  it("does with one less until the new one works", () => {
    const world = at(2, 5, false);
    const all = world.instances;
    loseOne(world, "api", 0);
    lowest(world, 2, 1, false);
    expect(world.instances).toBe(all - 1);
    lowest(world, 2, REPLACE_SECONDS - WARM - 1.2, false);
    expect(running(world.nodes.api!)).toBe(1);
    lowest(world, 2, 0.4, false);
    expect(running(world.nodes.api!)).toBe(2);
    lowest(world, 2, WARM, false);
    expect(world.nodes.api!.hurt).toBe(0);
    expect(NOTICE).toBeLessThan(WARM);
  });

  it("takes the one that was meant, or one from the middle", () => {
    const world = at(5, 40);
    const { instances } = world.nodes.api!;
    loseOne(world, "api");
    expect(world.nodes.api!.which).toBe(Math.floor((instances - 1) / 2));
    const other = at(5, 40);
    loseOne(other, "api", 99);
    expect(other.nodes.api!.which).toBe(instances - 1);
  });

  it("does not outlive an outage of the whole service", () => {
    const world = at(5, 40);
    loseOne(world, "work", 1);
    advance(world, { load: 5, autoscale: true }, 0.5);
    toggleOutage(world, "work");
    toggleOutage(world, "work");
    advance(world, { load: 5, autoscale: true }, 0.1);
    expect(world.nodes.work!.down).toBe(0);
    expect(running(world.nodes.work!)).toBe(1);
  });

  it("is part of the recording", () => {
    const world = at(2, 5);
    const tape = new Tape(world);
    const now = { load: 2, autoscale: true, limit: false };
    const run = (seconds: number) => {
      for (let t = 0; t < seconds; t += 1 / 30) {
        advance(world, now, 1 / 30);
        tape.record(1 / 30, now);
      }
    };
    run(1);
    toggleOutage(world, "work");
    run(1);
    loseOne(world, "api", 1);
    run(REPLACE_SECONDS + 9 + SETTLED);
    const again = createWorld(warranty);
    const { incident } = tape;
    expect(incident).toBeDefined();
    let most = 0;
    for (let t = 0; t < incident!.seconds; t += 0.1) {
      incident!.show(t, again);
      if (again.nodes.api!.hurt > 0) expect(again.nodes.api!.which).toBe(1);
      most = Math.max(most, again.nodes.api!.hurt);
    }
    expect(most).toBeGreaterThan(REPLACE_SECONDS - 0.3);
  });

  it("happens in the system it is compared with as well", () => {
    const world = at(5, 40);
    toggleOutage(world, "work");
    const twin = new Twin(world, "bull");
    loseOne(world, "api", 1);
    twin.step({ load: 5, autoscale: true }, 0.2);
    expect(twin.world.nodes.api!.hurt).toBeGreaterThan(0);
  });
});
