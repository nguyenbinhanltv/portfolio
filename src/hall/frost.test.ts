import { describe, expect, it } from "vitest";
import { COLD_SECONDS, isBeaten } from "../sim/engine";
import { BEATEN, packed, rescues } from "./frost";

/** What the shader makes of the two numbers, in the precision of the GPU. */
function coldOf(pack: { x: number; y: number }, i: number): number {
  const f = Math.fround;
  const [from, at] = i < 2.5 ? [pack.x, i] : [pack.y, i - 3];
  const shifted = Math.floor(f(f(from) * f(128 ** -at)));
  return f(shifted - f(128 * Math.floor(f(shifted / 128)))) / 127;
}

describe("frost", () => {
  it("tells the GPU about five instances in two numbers", () => {
    const pack = { x: 0, y: 0 };
    const lists = [
      [0, 0, 0, 0, 0],
      [5, 5, 5, 5, 5],
      [0, 0, 5, 0, 0],
      [0.01, 4.99, 2.5, 0, 1],
      [0, 0, 0, 3.3, 4.1],
      [1.7],
    ].map((l) => l.map((c) => (c / 5) * COLD_SECONDS));
    for (const list of lists) {
      packed(list, pack);
      for (let i = 0; i < 5; i++) {
        const cold = (list[i] ?? 0) / COLD_SECONDS;
        expect(Math.abs(coldOf(pack, i) - cold)).toBeLessThan(1.01 / 127);
        // What is warm has no frost at all, and the last bit of it does not get lost.
        expect(coldOf(pack, i) > 0).toBe(cold > 0);
      }
      expect(pack.x + pack.y > 0).toBe(list.some((c) => c > 0));
    }
  });

  it("asks the nearest warm instance in place of a cold one", () => {
    const [C, W] = [COLD_SECONDS, 0];
    expect(rescues([W, W, C], 2, 3)).toBe(1);
    expect(rescues([W, C, C], 2, 3)).toBe(0);
    expect(rescues([C, W, W], 0, 3)).toBe(1);
    // Nobody needs help from a warm one, and the cold ones cannot help each other.
    expect(rescues([W, W, C], 1, 3)).toBe(-1);
    expect(rescues([C, C, C], 1, 3)).toBe(-1);
    // Neither can one that is lost, or one that is not there.
    expect(rescues([W, W, C], 2, 3, 1)).toBe(0);
    expect(rescues([C, W], 0, 1)).toBe(-1);
  });

  it("stops asking as soon as the first one answers in time", () => {
    expect(BEATEN).toBeGreaterThan(0.05);
    expect(BEATEN).toBeLessThan(0.5);
    expect(isBeaten((BEATEN + 0.011) * COLD_SECONDS)).toBe(true);
    expect(isBeaten(BEATEN * COLD_SECONDS)).toBe(false);
  });
});
