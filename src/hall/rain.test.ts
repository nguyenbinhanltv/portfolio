import { expect, it } from "vitest";
import { rainAt, soak } from "./rain";

it("stays dry at the load every system starts with, and pours at the highest", () => {
  for (const load of [1, 2, 3]) expect(rainAt(load)).toBe(0);
  expect(rainAt(10)).toBe(1);
});

it("rains harder with every step of the slider", () => {
  for (let load = 3.5; load <= 10; load += 0.5)
    expect(rainAt(load)).toBeGreaterThan(rainAt(load - 0.5));
});

it("soaks the shapes within seconds, and lets them drip long after the rain", () => {
  let wet = 0;
  const pass = (seconds: number, rain: number) => {
    for (let t = 0; t < seconds; t += 1 / 60) wet = soak(wet, rain, 1 / 60);
    return wet;
  };
  expect(pass(4, rainAt(8))).toBeGreaterThan(0.85);
  expect(pass(5, 0.0001)).toBeGreaterThan(0.4);
  // Then they are dry, and nothing has to be drawn for them.
  expect(pass(40, 0.0001)).toBe(0);
  expect(soak(0.5, 0, -1)).toBe(0.5);
});
