import { expect, it } from "vitest";
import { Air } from "./air";

const cells = (air: Air) => air.texture.image.data as unknown as Float32Array;
const pushed = (air: Air) => cells(air).some((v) => v !== 0);
const run = (air: Air, seconds: number) => {
  for (let t = 0; t < seconds; t += 1 / 60) air.step(1 / 60);
};

it("moves with the pointer, comes to rest, and then costs nothing", () => {
  const air = new Air();
  air.point(0, 3);
  air.step(1 / 60);
  air.point(0.4, 3);
  air.step(1 / 60);
  expect(pushed(air)).toBe(true);

  run(air, 12);
  expect(pushed(air)).toBe(false);
  const uploads = air.texture.version;
  run(air, 1);
  expect(air.texture.version).toBe(uploads);
});

it("wakes up when the pointer moves again", () => {
  const air = new Air();
  air.point(0, 3);
  run(air, 12);
  air.point(1, 3);
  air.step(1 / 60);
  expect(pushed(air)).toBe(true);
});
