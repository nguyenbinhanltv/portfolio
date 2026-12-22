import { expect, it } from "vitest";
import { systems } from "../content/systems";
import { placeNode } from "./shapes";
import { BASIN, overWater, PACE } from "./water";

it("moves waves slowly enough to stay stable", () => {
  expect(PACE).toBeGreaterThan(0);
  expect(PACE).toBeLessThan(0.5);
});

it("lets every shape of every system fall into the water, close to where it hangs", () => {
  for (const system of systems)
    for (const node of system.nodes)
      for (const layout of ["wide", "tall", "side"] as const) {
        const { x, z } = placeNode(node, layout);
        const [inX, inZ] = overWater(x, z);
        expect(Math.hypot(inX, inZ)).toBeLessThan(BASIN);
        expect(Math.hypot(inX - x, inZ - z)).toBeLessThan(1);
      }
});
