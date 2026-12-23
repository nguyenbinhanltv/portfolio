import { expect, it } from "vitest";
import { findSystem } from "../content/systems";
import { createWorld, toggleBypass, toggleOutage, step as run } from "../sim/engine";
import { breathOf, Knot, ringOf, sizeOf } from "./knot";
import { createUniforms } from "./uniforms";

function storm(still = false, backoff = false) {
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
  world.nodes.bull!.backoff = backoff;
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

it.each([false, true])("shows how many the service can carry (still: %s)", (still) => {
  const { world, knot, play } = storm(still);
  expect(knot.ring.visible).toBe(false);
  toggleOutage(world, "work");
  play(5);
  const [small, large] = [2, 6].map(
    (size) => ((world.nodes.bull!.budget = size), play(1.5), knot.place.w),
  );
  expect(knot.ring.visible).toBe(true);
  expect(large).toBeGreaterThanOrEqual(small!);
  expect(knot.reachable).toBe(findSystem("warranty").nodes.findIndex((n) => n.id === "bull"));
  // Callers who back off come in a few at a time, however many they are.
  world.nodes.bull!.backoff = true;
  play(1);
  expect([knot.ring.visible, knot.reachable]).toEqual([false, undefined]);
});

it("is no bigger than its full size", () => {
  expect(sizeOf(0)).toBe(0);
  expect(sizeOf(1000)).toBeLessThanOrEqual(1);
});

it("breathes at the door if the callers back off, and never goes in as a whole", () => {
  const { world, knot, play } = storm(false, true);
  toggleOutage(world, "work");
  play(3.2);
  // Each of them has a moment of its own to be close together, then the knot is wide again.
  const radii: number[] = [];
  while (world.nodes.work!.down > 0) {
    play(1 / 60);
    radii.push(knot.place.w / Math.sqrt(knot.size));
  }
  expect(Math.min(...radii)).toBeLessThan(0.5);
  expect(Math.max(...radii)).toBeGreaterThan(0.85);
  play(1.5);
  expect(knot.place.x).toBeLessThan(1.9);
  play(20);
  expect(knot.mesh.visible).toBe(false);
});

it("hangs still with reduced motion", () => {
  const { world, knot, play } = storm(true, true);
  toggleOutage(world, "work");
  play(3);
  for (let i = 0; i < 120; i++) {
    play(1 / 60);
    expect(knot.place.w / Math.sqrt(knot.size)).toBeCloseTo(0.72, 5);
  }
});

it("lights one ring for each pause, from the nearest to the furthest", () => {
  expect(ringOf({ pause: 0, next: 0 })).toBe(-1);
  expect([1, 2, 4, 8].map((pause) => ringOf({ pause, next: pause }))).toEqual([0, 1, 2, 3]);
  expect(ringOf({ pause: 2, next: 1 })).toBe(1.5);
  expect(Math.floor(ringOf({ pause: 8, next: 0 }))).toBe(3);
});

it("gathers for a try and is thrown back by it", () => {
  const at = (since: number) => breathOf({ pause: 4, next: 4 - since });
  expect(at(4).close).toBe(1);
  expect(at(0).close).toBe(1);
  expect(at(0.5).thrown).toBeCloseTo(1);
  expect(at(2.5).close).toBeCloseTo(0);
  expect(breathOf({ pause: 0, next: 0 })).toEqual({ close: 0, thrown: 0 });
});
