import { expect, it } from "vitest";
import { createUniforms } from "./uniforms";
import { Workshop } from "./workshop";

function shop(reducedMotion = false) {
  const uniforms = createUniforms();
  const workshop = new Workshop(uniforms, reducedMotion);
  const run = (seconds: number) => {
    let most = 0;
    for (let i = 0; i < seconds * 60; i++) {
      workshop.step(1 / 60);
      most = Math.max(most, uniforms.uPull.value.x);
    }
    return most;
  };
  return { workshop, run, pull: uniforms.uPull.value, uniforms };
}

it("keeps its drawers shut until something is made", () => {
  const { run, pull, workshop } = shop();
  expect(run(2)).toBe(0);
  workshop.make(true);
  expect(run(2)).toBeCloseTo(1, 1);
  run(3);
  expect(pull.x).toBe(0);
});

it("opens others the next time, and fewer for a small change", () => {
  const { run, pull, workshop } = shop();
  workshop.make(true);
  run(5);
  const [which, share] = [pull.y, pull.z];
  workshop.make(false);
  run(1);
  expect(pull.y).not.toBe(which);
  expect(pull.z).toBeLessThan(share / 2);
});

it("does not change drawers that are open", () => {
  const { run, pull, workshop } = shop();
  workshop.make(false);
  run(1.5);
  const which = pull.y;
  workshop.make(true);
  expect(pull.y).toBe(which);
  expect(run(1)).toBeGreaterThan(0.9);
});

it("burns hotter while it works", () => {
  const { run, workshop, uniforms } = shop();
  run(4);
  const idle = uniforms.uKiln.value;
  workshop.make(true);
  run(2);
  expect(uniforms.uKiln.value).toBeGreaterThan(idle + 0.2);
  run(8);
  expect(uniforms.uKiln.value).toBeCloseTo(idle, 1);
});

it("moves nothing for visitors who asked for less motion", () => {
  const { run, workshop } = shop(true);
  workshop.make(true);
  expect(run(2)).toBe(0);
});
