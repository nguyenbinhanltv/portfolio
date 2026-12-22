import { describe, expect, it } from "vitest";
import { Attention, Pace } from "./pace";

/** Pictures drawn during the second second on a screen of this rate. */
function drawn(rate: number, moving: (ms: number) => boolean, watched = true): number {
  const pace = new Pace();
  let count = 0;
  for (let i = 0; i < rate * 2; i++) {
    const now = (i * 1000) / rate;
    if (pace.due(now, moving(now), watched) && now >= 1000) count++;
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

  it("draws half as often while nobody looks, but not in the middle of a movement", () => {
    for (const rate of [60, 120]) expect(drawn(rate, still, false)).toBe(30);
    expect(drawn(60, () => true, false)).toBe(60);
  });
});

describe("Attention", () => {
  it("ends soon behind another window, and late in front of this one", () => {
    const attention = new Attention();
    attention.notice(1000);
    expect(attention.on(3000, false)).toBe(true);
    expect(attention.on(5000, false)).toBe(false);
    expect(attention.on(60_000, true)).toBe(true);
    expect(attention.on(200_000, true)).toBe(false);
    attention.notice(200_000);
    expect(attention.on(200_001, false)).toBe(true);
  });
});
