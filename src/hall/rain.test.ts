import { expect, it } from "vitest";
import { rainAt } from "./rain";

it("stays dry at the load every system starts with, and pours at the highest", () => {
  for (const load of [1, 2, 3]) expect(rainAt(load)).toBe(0);
  expect(rainAt(10)).toBe(1);
});

it("rains harder with every step of the slider", () => {
  for (let load = 3.5; load <= 10; load += 0.5)
    expect(rainAt(load)).toBeGreaterThan(rainAt(load - 0.5));
});
