import { describe, expect, it } from "vitest";
import { hourOf, skyAt } from "./sky";

const list = (hour: number) => {
  const { shade, beam, lamps } = skyAt(hour);
  return [...shade, ...beam, lamps];
};

describe("skyAt", () => {
  it("is one and the same moon all night", () => {
    for (const hour of [19, 21.5, 23.99, 0, 3, 4.9]) expect(list(hour)).toEqual(list(24));
    const { shade, beam } = skyAt(1);
    expect(beam).toEqual(shade);
  });

  it("never jumps, not even at midnight", () => {
    for (let hour = 0; hour < 24; hour += 0.05) {
      const [now, soon] = [list(hour), list(hour + 0.05)];
      now.forEach((v, i) => expect(Math.abs(v - soon[i]!)).toBeLessThan(0.2));
    }
  });

  it("has a silver sun at noon, golden on both sides, and the warmest at the end", () => {
    const warmth = (hour: number) => skyAt(hour).beam[0] / skyAt(hour).beam[2];
    expect(warmth(12)).toBeCloseTo(0.9, 1);
    for (const hour of [8.5, 16]) expect(warmth(hour)).toBeGreaterThan(warmth(12) * 2);
    expect(warmth(17.75)).toBeGreaterThan(warmth(16) * 2);
  });

  it("keeps the shade blue, and darker than the beam", () => {
    for (let hour = 7; hour < 17; hour += 0.5) {
      const { shade, beam } = skyAt(hour);
      expect(shade[2]).toBeGreaterThan(shade[0]);
      expect(beam[0] + beam[1] + beam[2]).toBeGreaterThan((shade[0] + shade[1] + shade[2]) * 1.4);
    }
  });

  it("turns the lamps down by day", () => {
    expect(skyAt(12).lamps).toBeLessThan(skyAt(22).lamps);
  });
});

it("reads the hour from the clock of the visitor", () => {
  expect(hourOf(new Date(2026, 5, 1, 17, 30))).toBe(17.5);
});
