import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { createWorld } from "../sim/engine";
import { berth, enters, leaves, lotOf } from "./balance";
import { Ride } from "./ride";
import { type Layout, placeNode } from "./shapes";
import { instanceOf, storey } from "./stack";

const calls = Array.from({ length: 600 }, (_, n) => lotOf(n));

describe("load balancing", () => {
  it("gives every instance its share of the calls", () => {
    for (const n of [2, 3, 4, 5]) {
      const got = Array.from({ length: n }, () => 0);
      for (const lot of calls) got[instanceOf(lot, n)]!++;
      for (const many of got) expect(many / calls.length).toBeCloseTo(1 / n, 1);
    }
  });

  it("sends a call to the middle of an instance, and one alone gets it in its own middle", () => {
    for (const lot of calls.slice(0, 40)) {
      expect(berth(lot, 1)).toBeCloseTo(0, 9);
      expect(berth(lot, 3)).toBe(storey(instanceOf(lot, 3), 3)[0]);
    }
  });

  it("lets nothing jump while an instance is added", () => {
    for (const lot of calls.slice(0, 60)) {
      let last = berth(lot, 2);
      for (let w = 2; w <= 4; w += 0.005) {
        const now = berth(lot, w);
        expect(Math.abs(now - last)).toBeLessThan(0.05);
        last = now;
      }
    }
  });

  it("keeps the calls of the others where they are", () => {
    for (const lot of calls.slice(0, 60)) {
      const [before, after] = [instanceOf(lot, 3), instanceOf(lot, 4)];
      if (after !== 3) expect(after).toBe(before);
    }
  });

  it("turns only between two services, and is level before the glass", () => {
    expect([enters(0), enters(0.4), enters(0.7), enters(1)]).toEqual([0, 0, 1, 1]);
    expect([leaves(0), leaves(0.3), leaves(0.6), leaves(1)]).toEqual([1, 1, 0, 0]);
  });
});

it("takes a followed request into its instance and out again without a jump", () => {
  const layouts: Layout[] = ["wide", "tall", "side"];
  for (const def of systems)
    for (const layout of layouts) {
      const world = createWorld(def);
      const from = def.nodes.find((n) => n.kind === "client")!.id;
      const ride = new Ride(world, from);
      const place = (id: string) =>
        placeNode(
          def.nodes.find((n) => n.id === id)!,
          layout,
        );
      const above = (id: string) => (def.nodes.find((n) => n.id === id)!.max > 1 ? 0.4 : 0);
      const at = { x: 0, y: 0, z: 0 };
      let last: number | undefined;
      const stood = new Map<string, number>();
      for (let i = 0; i < 60 * 40 && !ride.over; i++) {
        ride.step(1 / 60, world);
        const { y } = ride.at(at, place, above);
        if (last !== undefined) expect(Math.abs(y - last)).toBeLessThan(0.12);
        last = y;
        if (ride.stays) stood.set(ride.stays, y);
      }
      expect(stood.size).toBeGreaterThan(1);
      for (const [id, y] of stood) expect(y).toBeCloseTo(place(id).y + above(id), 5);
    }
});
