import { expect, it } from "vitest";
import { crackle, echoOf, hiss } from "./noise";
import { ROOMS } from "./rooms";

const RATE = 8000;
const energy = (x: Float32Array, from = 0, to = x.length) =>
  x.subarray(from, to).reduce((sum, v) => sum + v * v, 0);

it("gives every room an echo of the same loudness that dies away", () => {
  for (const room of Object.values(ROOMS)) {
    const echo = echoOf(room, RATE, 21);
    expect(echo.length).toBe(Math.ceil(room.echo * RATE));
    expect(energy(echo)).toBeCloseTo(1, 3);
    const half = echo.length >> 1;
    expect(energy(echo, half)).toBeLessThan(energy(echo, 0, half) / 20);
    // A last sample that is not silent would click.
    expect(Math.abs(echo.at(-1)!)).toBeLessThan(1e-4);
  }
});

it("is different in each ear, and the same on every visit", () => {
  const { hall } = ROOMS;
  expect(echoOf(hall, RATE, 21)).toEqual(echoOf(hall, RATE, 21));
  expect(echoOf(hall, RATE, 21)).not.toEqual(echoOf(hall, RATE, 22));
});

it("stays within what a loudspeaker can play", () => {
  for (const x of [hiss(RATE), crackle(3, RATE)]) {
    expect(x.every(Number.isFinite)).toBe(true);
    expect(x.reduce((most, v) => Math.max(most, Math.abs(v)), 0)).toBeLessThan(1.6);
  }
});
