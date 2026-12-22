import { describe, expect, it } from "vitest";
import { count, instanceOf, SPLIT, stackHeight, storey } from "./stack";

describe("storey", () => {
  it("leaves one instance alone as it is", () => {
    const [middle, height] = storey(0, 1);
    expect(middle).toBeCloseTo(0);
    expect(height).toBeCloseTo(1);
  });

  it("puts equal layers on top of each other, inside the stack", () => {
    const layers = [0, 1, 2, 3].map((i) => storey(i, 4));
    for (const [, height] of layers) expect(height).toBeCloseTo(layers[0]![1]);
    for (let i = 1; i < 4; i++)
      expect(layers[i]![0] - layers[i - 1]![0]).toBeGreaterThan(layers[0]![1]);
    expect(layers[3]![0] + layers[3]![1] / 2).toBeLessThan(stackHeight(4) - 0.5);
    expect(layers[0]![0] - layers[0]![1] / 2).toBeGreaterThan(-0.5);
  });

  it("does not jump when an instance has settled", () => {
    for (const i of [0, 1, 2]) {
      const [before, after] = [storey(i, 2.9999), storey(i, 3)];
      expect(before[0]).toBeCloseTo(after[0], 3);
      expect(before[1]).toBeCloseTo(after[1], 3);
    }
  });
});

describe("instanceOf", () => {
  const seeds = Array.from({ length: 20000 }, (_, i) => (i * 0.61803398875) % 1);

  it("shares the dots out evenly", () => {
    const dots = [0, 0, 0, 0, 0];
    for (const s of seeds) dots[instanceOf(s, 5)]!++;
    for (const n of dots) expect(n / seeds.length).toBeCloseTo(0.2, 1);
  });

  it("only moves dots to the new instance", () => {
    for (const s of seeds) {
      const next = instanceOf(s, 4);
      if (next !== 3) expect(next).toBe(instanceOf(s, 3));
    }
  });
});

describe("count", () => {
  it("takes one split per instance, and arrives exactly", () => {
    let shown = 2;
    let seconds = 0;
    for (; shown !== 3; seconds += 1 / 60) shown = count(shown, 3, 1 / 60);
    expect(seconds).toBeCloseTo(SPLIT, 1);
  });

  it("goes back down as well", () => {
    expect(count(3, 2, 0.1)).toBeLessThan(3);
    expect(count(2.01, 2, 0.1)).toBe(2);
  });
});
