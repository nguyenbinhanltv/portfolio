import { describe, expect, it } from "vitest";
import { Pace } from "./pace";

/** Pictures drawn during the second second on a screen of this rate. */
function drawn(rate: number, moving: (ms: number) => boolean): number {
  const pace = new Pace();
  let count = 0;
  for (let i = 0; i < rate * 2; i++) {
    const now = (i * 1000) / rate;
    if (pace.due(now, moving(now)) && now >= 1000) count++;
  }
  return count;
}
const still = () => false;

describe("Pace", () => {
  it("draws every tick of common screens", () => {
    for (const rate of [30, 60, 75, 90, 100]) expect(drawn(rate, still)).toBe(rate);
  });

  it("draws every tick of a fast screen while the camera moves", () => {
    expect(drawn(120, () => true)).toBe(120);
  });

  it("leaves ticks out at rest, but never falls under 60 pictures", () => {
    expect(drawn(120, still)).toBe(60);
    expect(drawn(144, still)).toBe(72);
    expect(drawn(240, still)).toBe(60);
  });

  it("goes on at full rate for a moment after a movement", () => {
    expect(drawn(120, (ms) => ms < 1000)).toBeGreaterThan(90);
    expect(drawn(120, (ms) => ms < 300)).toBeLessThan(65);
  });
});
