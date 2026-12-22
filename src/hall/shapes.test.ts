import { expect, test } from "vitest";
import { systems } from "../content/systems";
import { layoutFor, sampleSystem } from "./shapes";
import { seededRandom } from "./random";

test("the random numbers do not loop", () => {
  const random = seededRandom(7);
  const seen = new Set(Array.from({ length: 200_000 }, random));
  expect(seen.size).toBeGreaterThan(199_000);
});

test.each(systems)("$slug spreads its dots instead of stacking them", (def) => {
  const count = 20_000;
  const position = new Float32Array(count * 3);
  sampleSystem(def, "wide", seededRandom(7), position, new Float32Array(count));
  const places = new Set<string>();
  for (let i = 0; i < count; i++) places.add(position.slice(i * 3, i * 3 + 3).join());
  expect(places.size).toBeGreaterThan(count * 0.95);
});

test("the layout tells desktops from phones, upright and on their side", () => {
  expect(layoutFor(1280, 720)).toBe("wide");
  expect(layoutFor(390, 844)).toBe("tall");
  expect(layoutFor(360, 440)).toBe("tall");
  expect(layoutFor(844, 390)).toBe("side");
});
