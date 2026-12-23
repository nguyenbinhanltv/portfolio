import { expect, it } from "vitest";
import { LANDS, reaches, Shock, SHOCKS } from "./shock";
import { createUniforms } from "./uniforms";
import { SPEED } from "./water";

function start() {
  const uniforms = createUniforms();
  return {
    shock: new Shock(uniforms),
    rings: uniforms.uShock.value,
    lying: uniforms.uLying.value,
  };
}

it("starts a ring when the shape hits the water, not when it begins to fall", () => {
  const { shock, rings } = start();
  shock.fall(1, 2, []);
  const ring = rings.find((r) => r.w > 0)!;
  expect(ring.toArray()).toEqual([1, 2, -LANDS, 1]);
  shock.step(LANDS);
  expect(ring.z).toBeCloseTo(0);
  expect(reaches(SPEED)).toBeCloseTo(LANDS + 1);
});

it("remembers which shapes lay there before", () => {
  const { shock, rings, lying } = start();
  shock.fall(0, 0, [1, 4]);
  expect(lying[rings.findIndex((r) => r.w > 0)]).toBe(0b10010);
});

it("keeps the latest rings and forgets the oldest", () => {
  const { shock, rings } = start();
  for (const x of [1, 2, 3]) {
    shock.fall(x, 0, []);
    shock.step(0.5);
  }
  expect(rings).toHaveLength(SHOCKS);
  expect(rings.map((r) => r.x).sort()).toEqual([2, 3]);
});

it("is over after some seconds", () => {
  const { shock, rings } = start();
  shock.fall(0, 0, [0]);
  shock.step(20);
  expect(rings.every((r) => r.w === 0)).toBe(true);
});

it("shows a moment of a replay as it was, in any order", () => {
  const { shock, rings } = start();
  const falls = [
    { x: 1, z: 0, since: 30, lying: [] },
    { x: 2, z: 0, since: 3, lying: [0] },
    { x: 3, z: 0, since: 1, lying: [0, 1] },
  ];
  shock.recall(falls);
  expect(rings.map((r) => r.x).sort()).toEqual([2, 3]);
  shock.recall(falls.slice(0, 1));
  expect(rings.every((r) => r.w === 0)).toBe(true);
});
