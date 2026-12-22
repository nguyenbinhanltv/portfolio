import { expect, test } from "vitest";
import { systems } from "../content/systems";
import { sampleSystem, seededRandom } from "./shapes";

test("the random numbers do not loop", () => {
  const random = seededRandom(7);
  const seen = new Set(Array.from({ length: 200_000 }, random));
  expect(seen.size).toBeGreaterThan(199_000);
});

test.each(systems)("$slug spreads its dots instead of stacking them", (def) => {
  const count = 20_000;
  const position = new Float32Array(count * 3);
  sampleSystem(def, false, seededRandom(7), position, new Float32Array(count));
  const places = new Set<string>();
  for (let i = 0; i < count; i++) places.add(position.slice(i * 3, i * 3 + 3).join());
  expect(places.size).toBeGreaterThan(count * 0.95);
});
