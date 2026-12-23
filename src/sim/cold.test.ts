import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import {
  advance,
  COLD_SECONDS,
  createWorld,
  HEDGE_AFTER,
  loseOne,
  power,
  REPLACE_SECONDS,
  running,
  toggleOutage,
  WARM,
  type World,
} from "./engine";
import { SETTLED, Tape } from "./tape";
import { Twin } from "./twin";

const warranty = systems.find((s) => s.slug === "warranty")!;
const FRAME = 1 / 60;

function run(world: World, load: number, seconds: number, autoscale = true): World {
  for (let t = 0; t < seconds - 1e-9; t += FRAME) advance(world, { load, autoscale }, FRAME);
  return world;
}

describe("a new instance", () => {
  it("starts cold, and works faster and faster until it is warm", () => {
    const world = run(createWorld(warranty), 1, 5);
    const api = world.nodes.api!;
    expect(power(api)).toBe(2);
    while (api.instances === 2) run(world, 6, FRAME);
    expect(api.cold[2]).toBeCloseTo(COLD_SECONDS);
    let before = power({ ...api, instances: 3 });
    expect(before).toBeCloseTo(2.5);
    for (let t = 0; t < COLD_SECONDS; t += 0.5) {
      run(world, 6, 0.5);
      const now = 3 - (1 - (0.5 + 0.5 * (1 - api.cold[2]! / COLD_SECONDS)));
      expect(now).toBeGreaterThan(before);
      before = now;
    }
    expect(api.cold[2]).toBeCloseTo(0);
    run(world, 6, 20);
    expect(power(api)).toBe(running(api));
  });

  it("holds nobody up for longer than it takes to ask another one", () => {
    for (const def of systems) {
      const [warm, cold] = [run(createWorld(def), 1, 10), run(createWorld(def), 1, 10)];
      const service = def.nodes.find((n) => n.kind === "service" && n.min > 1);
      if (!service) continue;
      cold.nodes[service.id]!.cold[1] = COLD_SECONDS;
      run(warm, 1, 0.5);
      run(cold, 1, 0.5);
      const more = cold.latency - warm.latency;
      expect(more, def.slug).toBeGreaterThan(0.001);
      expect(more, def.slug).toBeLessThan(HEDGE_AFTER);
      expect(cold.success, def.slug).toBeGreaterThan(0.999);
    }
  });

  it("is cold as well when it takes the place of a lost one", () => {
    const world = run(createWorld(warranty), 5, 40);
    const api = world.nodes.api!;
    api.cold[1] = 3;
    loseOne(world, "api", 1);
    // The one that fell takes its cold along.
    expect(api.cold[1]).toBe(0);
    run(world, 5, REPLACE_SECONDS - WARM - 0.1, false);
    expect(api.cold.every((c) => c === 0)).toBe(true);
    run(world, 5, 0.2, false);
    expect(api.cold[1]).toBeGreaterThan(COLD_SECONDS - 0.2);
    expect(running(api)).toBe(api.instances);
    expect(power(api)).toBeCloseTo(api.instances - 0.5, 1);
  });

  it("leaves nothing cold behind when the whole service starts anew", () => {
    const world = run(createWorld(warranty), 9, 6);
    const { api } = world.nodes;
    expect(api!.cold.some((c) => c > 0)).toBe(true);
    toggleOutage(world, "api");
    toggleOutage(world, "api");
    run(world, 1, FRAME);
    // Calls that waited may bring a third one at once, but what is back is warm.
    expect(api!.cold.slice(0, 2)).toEqual([0, 0]);
  });

  it("is part of the recording", () => {
    const world = run(createWorld(warranty), 2, 5);
    const tape = new Tape(world);
    const now = { load: 7, autoscale: true, limit: false };
    const seen: number[] = [];
    const record = (seconds: number) => {
      for (let t = 0; t < seconds; t += 1 / 30) {
        advance(world, now, 1 / 30);
        tape.record(1 / 30, now);
        seen.push(world.nodes.api!.cold[2]!);
      }
    };
    record(1);
    toggleOutage(world, "work");
    record(30 + SETTLED);
    const again = createWorld(warranty);
    const { incident } = tape;
    expect(incident).toBeDefined();
    let most = 0;
    for (let t = 0; t < incident!.seconds; t += 0.1) {
      incident!.show(t, again);
      const cold = again.nodes.api!.cold[2]!;
      most = Math.max(most, cold);
      if (cold > 0.2 && cold < COLD_SECONDS - 0.4)
        expect(seen.some((c) => Math.abs(c - cold) < 0.1)).toBe(true);
    }
    expect(most).toBeGreaterThan(COLD_SECONDS - 0.4);
  });

  it("is cold in the system it is compared with as well", () => {
    const world = run(createWorld(warranty), 5, 40);
    toggleOutage(world, "work");
    const twin = new Twin(world, "bull");
    loseOne(world, "api", 1);
    const own = twin.world.nodes.api!;
    for (let t = 0; t < REPLACE_SECONDS; t += FRAME) {
      advance(world, { load: 5, autoscale: true }, FRAME);
      twin.step({ load: 5, autoscale: true }, FRAME);
    }
    expect(own.cold[1]).toBeGreaterThan(COLD_SECONDS - WARM - 0.2);
    // Each of the two has numbers of its own.
    expect(own.cold).not.toBe(world.nodes.api!.cold);
  });
});
