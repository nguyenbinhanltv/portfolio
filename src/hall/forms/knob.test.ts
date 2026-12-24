import { expect, test } from "vitest";
import { type Knob, restOf, stopAt, turn } from "./knob";
import { FORMS } from "./registry";

const frames: Knob = {
  label: "Frame",
  stops: Array.from({ length: 24 }, (_, i) => `${i}`),
  plays: 3,
};
const sizes: Knob = { label: "Resolution", stops: ["4", "8", "16"] };
const run = (now: number, knob: Knob, held: number | undefined, seconds: number) => {
  for (let t = 0; t < seconds; t += 0.02) now = turn(now, knob, held, 0.02);
  return now;
};

test("a loop plays by itself, and stands still once someone holds it", () => {
  expect(run(0, frames, undefined, 1.5)).toBeCloseTo(0.5, 1);
  const held = run(0.2, frames, 12, 1);
  expect(stopAt(held, frames)).toBe(12);
  expect(run(held, frames, 12, 1)).toBeCloseTo(held, 5);
});

test("a loop takes the short way over its seam", () => {
  let now = 23 / 24;
  for (let i = 0; i < 100; i++) {
    now = turn(now, frames, 1, 0.02);
    expect(now > 0.9 || now < 0.1).toBe(true);
  }
  expect(stopAt(now, frames)).toBe(1);
});

test("a knob with ends rests at its last stop, and reaches every other", () => {
  expect(restOf(sizes)).toBe(1);
  for (const stop of [0, 1, 2]) expect(stopAt(run(1, sizes, stop, 2), sizes)).toBe(stop);
  expect(run(0, sizes, undefined, 3)).toBeCloseTo(1, 3);
});

test("a balance rests level, and its two ends say the same", () => {
  const { knob } = FORMS.scales;
  expect(restOf(knob)).toBe(0.5);
  expect(knob!.stops[stopAt(restOf(knob), knob!)]).toBe("Level");
  expect(knob!.stops.at(0)).toBe(knob!.stops.at(-1));
  expect(run(0.5, knob!, 4, 3)).toBeCloseTo(1, 2);
  expect(run(1, knob!, undefined, 3)).toBeCloseTo(0.5, 2);
});
