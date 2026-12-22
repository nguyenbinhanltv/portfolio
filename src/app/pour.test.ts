import { expect, it } from "vitest";
import { Pour } from "./pour";

const run = (pour: Pour, seconds: number) => {
  let load: number | undefined;
  for (let t = 0; t < seconds; t += 1 / 60) load = pour.step(1 / 60) ?? load;
  return load;
};

it("does nothing until somebody holds a screen", () => {
  expect(new Pour().step(1)).toBeUndefined();
});

it("climbs in the steps of the slider, no higher than it goes, and falls back", () => {
  const pour = new Pour();
  pour.begin(2);
  const early = run(pour, 1)!;
  expect(early).toBeGreaterThan(3);
  expect(early % 0.5).toBe(0);
  expect(run(pour, 9)).toBe(10);
  pour.end();
  expect(run(pour, 8)).toBe(2);
  expect(pour.rest).toBeUndefined();
});

it("remembers the first load when it is held again on the way back", () => {
  const pour = new Pour();
  pour.begin(3);
  run(pour, 3);
  pour.end();
  const now = run(pour, 0.3)!;
  pour.begin(now);
  run(pour, 1);
  pour.end();
  expect(run(pour, 9)).toBe(3);
});

it("gives way to the slider", () => {
  const pour = new Pour();
  pour.begin(2);
  run(pour, 2);
  pour.cancel();
  expect(pour.step(1)).toBeUndefined();
});
