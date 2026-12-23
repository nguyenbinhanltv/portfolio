import { describe, expect, it } from "vitest";
import { findSystem, systems } from "../content/systems";
import {
  advance,
  createWorld,
  HEDGE_AFTER,
  TIMEOUT,
  toggleBypass,
  toggleOutage,
  nextConnection,
} from "../sim/engine";
import { Ride, rideAlong, routeFrom } from "./ride";
import { placeNode, type Layout } from "./shapes";

const CONTROLS = { load: 2, autoscale: true };
const FRAME = 1 / 60;

const setOff = (slug: string, from: string, without: string[] = []) => {
  const world = createWorld(findSystem(slug));
  for (const queue of without) toggleBypass(world, queue);
  advance(world, CONTROLS, 1);
  const ride = new Ride(world, from);
  const run = (seconds: number) => {
    for (let t = 0; t < seconds && !ride.over; t += FRAME) {
      advance(world, CONTROLS, FRAME);
      ride.step(FRAME, world);
    }
  };
  return { world, ride, run };
};

describe("a ride along a request", () => {
  it("has somewhere to go from every screen and device", () => {
    for (const def of systems)
      for (const n of def.nodes.filter((n) => n.kind === "client" || n.kind === "device")) {
        const route = routeFrom(def, n.id);
        expect(route.length, `${def.slug} ${n.id}`).toBeGreaterThanOrEqual(3);
        route.slice(1).forEach((id, i) => {
          expect(def.links.some((l) => l.from === route[i] && l.to === id)).toBe(true);
        });
      }
  });

  it("takes the longest way, through the queue", () => {
    expect(routeFrom(findSystem("warranty"), "portal")).toEqual([
      "portal",
      "api",
      "bull",
      "work",
      "s3",
    ]);
  });

  it("arrives, notes the time of every service, and ends", () => {
    const { ride, run } = setOff("warranty", "portal");
    run(30);
    expect(ride.over).toBe(true);
    expect([...ride.spent.keys()]).toEqual(["api", "bull", "work", "s3"]);
  });

  it("waits in the queue while the workers are down, then goes on", () => {
    const { world, ride, run } = setOff("warranty", "portal");
    toggleOutage(world, "work");
    run(7);
    expect(ride.here).toBe("bull");
    expect(ride.spent.has("bull")).toBe(false);
    run(20);
    expect(ride.spent.get("bull")).toBeGreaterThan(1);
    expect(ride.passed("s3")).toBe(true);
  });

  it("goes on in another instance if the first one is too cold to answer in time", () => {
    const { world, ride } = setOff("warranty", "portal");
    const plain = setOff("warranty", "portal");
    const asked: string[] = [];
    let [before, stays] = [0, 0];
    for (let t = 0; t < 30 && !ride.over; t += FRAME) {
      advance(world, CONTROLS, FRAME);
      ride.step(FRAME, world, (id) => (asked.push(id), id === "api" ? 0 : -1));
      const second = ride.second("api");
      if (ride.stays === "api") stays += FRAME;
      if (!second) continue;
      expect(second.to).toBe(0);
      expect(second.way).toBeGreaterThanOrEqual(before);
      expect(second.way - before).toBeLessThan(0.1);
      before = second.way;
    }
    plain.run(30);
    // Each service is asked once, and only one of them needed help.
    expect(asked).toEqual([...new Set(asked)]);
    expect(before).toBe(1);
    expect(ride.second("work")).toBeUndefined();
    expect(stays).toBeGreaterThan(1.4);
    expect(ride.spent.get("api")! - plain.ride.spent.get("api")!).toBeCloseTo(HEDGE_AFTER, 2);
    expect(plain.ride.second("api")).toBeUndefined();
  });

  it("answers before the work behind the queue is done", () => {
    const { world, ride, run } = setOff("warranty", "portal");
    toggleOutage(world, "work");
    run(5);
    // The workers are down, and the visitor has the answer all the same.
    expect(ride.answered).toBeLessThan(0.1);
    expect(ride.done).toBeUndefined();
    run(25);
    expect(ride.done).toBeGreaterThan(1);
    expect(ride.over).toBe(true);
  });

  it("answers at the end where nothing is left for later", () => {
    const { ride, run } = setOff("dashcam", "book");
    run(30);
    expect(ride.answers).toBe(ride.route.length - 1);
    expect(ride.answered).toBeGreaterThan(0);
    expect(ride.over).toBe(true);
  });

  it("has no answer to wait for when the first step is a message", () => {
    const { ride, run } = setOff("pinbus", "cab");
    run(30);
    expect(ride.answered).toBeUndefined();
    expect(ride.done).toBeGreaterThan(0);
    expect(ride.over).toBe(true);
  });

  it("waits for everything without the queue, and fails when the workers are down", () => {
    const fine = setOff("warranty", "portal", ["bull"]);
    fine.run(40);
    expect(fine.ride.answers).toBe(fine.ride.route.length - 1);
    expect(fine.ride.spent.has("bull")).toBe(false);
    expect(fine.ride.failed).toBeUndefined();
    expect(fine.ride.over).toBe(true);

    const { world, ride, run } = setOff("warranty", "portal", ["bull"]);
    toggleOutage(world, "work");
    run(30);
    expect(ride.failed).toBeGreaterThan(TIMEOUT);
    expect([ride.answered, ride.done]).toEqual([undefined, undefined]);
    // Only the part it got through lights up.
    expect([ride.shines("api"), ride.shines("work"), ride.takes("api", "bull")]).toEqual([
      true,
      false,
      false,
    ]);
    expect(ride.over).toBe(true);
  });

  it("never hangs in a system that stays down", () => {
    const { world, ride, run } = setOff("warranty", "portal");
    for (const s of Object.values(world.nodes)) s.down = Infinity;
    run(20);
    expect(ride.over).toBe(true);
  });

  it("keeps the eye in front of every shape and out of the water", () => {
    for (const layout of ["wide", "tall", "side"] satisfies Layout[])
      for (const def of systems)
        for (const n of def.nodes) {
          const { turn, back, height } = rideAlong(placeNode(n, layout), layout);
          expect(Math.cos((turn * Math.PI) / 180) * back).toBeGreaterThan(3);
          expect(height).toBeGreaterThan(0.8);
        }
  });

  it("hears at once from an open breaker that nobody is there", () => {
    const { world, ride, run } = setOff("warranty", "portal", ["bull"]);
    for (let i = 0; i < 2; i++) nextConnection(world, "bull");
    toggleOutage(world, "work");
    // Long enough for the breaker to open, before the request gets to the API.
    advance(world, { load: 2, autoscale: true }, 1);
    advance(world, { load: 2, autoscale: true }, 0.5);
    run(4);
    expect(ride.failed).toBeLessThan(0.3);
    expect(ride.takes("bull", "work")).toBe(false);
  });

  it("gets the last answer from a store, once there is one to fall back on", () => {
    const { world, ride, run } = setOff("warranty", "portal", ["bull"]);
    for (let i = 0; i < 3; i++) nextConnection(world, "bull");
    toggleOutage(world, "work");
    advance(world, { load: 2, autoscale: true }, 1);
    advance(world, { load: 2, autoscale: true }, 0.5);
    run(8);
    expect(ride.route).toEqual(["portal", "api", "pg"]);
    expect(ride.failed).toBeUndefined();
    expect(ride.answered).toBeLessThan(0.5);
  });
});
