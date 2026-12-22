import { expect, it } from "vitest";
import { findSystem } from "../content/systems";
import { createWorld, toggleBypass, toggleOutage, step as run } from "../sim/engine";
import { Knot, sizeOf } from "./knot";
import { createUniforms } from "./uniforms";

function storm(still = false) {
  const def = findSystem("warranty");
  const world = createWorld(def);
  const uniforms = createUniforms();
  const queue = def.nodes.findIndex((n) => n.id === "bull");
  uniforms.uC.value[queue]!.set(0, 3, 0);
  uniforms.uAfter.value[queue]!.set(2, 3, 0);
  uniforms.uCable.value[queue] = 1;
  const knot = new Knot(uniforms, 10, still);
  const play = (seconds: number) => {
    for (let t = 0; t < seconds; t += 1 / 60) {
      run(world, { load: 6, autoscale: true });
      knot.step(1 / 60, world);
    }
  };
  toggleBypass(world, "bull");
  play(2);
  return { world, knot, play };
}

it("grows at the door while callers try again, and goes in with them", () => {
  const { world, knot, play } = storm();
  expect(knot.mesh.visible).toBe(false);
  toggleOutage(world, "work");
  play(2);
  const early = knot.size;
  play(5);
  expect(early).toBeGreaterThan(0.1);
  expect(knot.size).toBeGreaterThan(early);
  expect(knot.place.x).toBeCloseTo(1.68, 1);
  while (world.nodes.work!.down > 0) play(1 / 60);
  play(0.5);
  expect(knot.place.x).toBeGreaterThan(1.9);
  play(30);
  expect(knot.mesh.visible).toBe(false);
});

it.each([false, true])("comes undone when a breaker is fitted (still: %s)", (still) => {
  const { world, knot, play } = storm(still);
  toggleOutage(world, "work");
  play(5);
  expect(knot.mesh.visible).toBe(true);
  world.nodes.bull!.breaker = true;
  play(2);
  expect(knot.mesh.visible).toBe(false);
});

it("is no bigger than its full size", () => {
  expect(sizeOf(0)).toBe(0);
  expect(sizeOf(1000)).toBeLessThanOrEqual(1);
});
