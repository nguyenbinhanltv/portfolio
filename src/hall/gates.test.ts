import { expect, it } from "vitest";
import { systems } from "../content/systems";
import { createWorld } from "../sim/engine";
import { hailOf, MOST } from "./gates";

it("has a gate for every way into every system", () => {
  for (const def of systems) {
    const doors = createWorld(def).doors.filter(Boolean).length;
    expect(doors).toBeGreaterThan(0);
    expect(doors).toBeLessThanOrEqual(MOST);
  }
});

it("throws no sparks when nobody is turned away, and never more than all of them", () => {
  expect(hailOf(0)).toBe(0);
  expect(hailOf(1)).toBeLessThan(hailOf(4));
  expect(hailOf(100)).toBeLessThanOrEqual(1);
});
