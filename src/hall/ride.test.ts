import { describe, expect, it } from "vitest";
import { findSystem, systems } from "../content/systems";
import { advance, createWorld, toggleOutage } from "../sim/engine";
import { Ride, rideAlong, routeFrom } from "./ride";
import { placeNode, type Layout } from "./shapes";

const CONTROLS = { load: 2, autoscale: true };
const FRAME = 1 / 60;

const setOff = (slug: string, from: string) => {
  const world = createWorld(findSystem(slug));
  advance(world, CONTROLS, 1);
  const ride = new Ride(world.def, from);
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
});
