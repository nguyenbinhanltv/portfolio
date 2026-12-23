import { describe, expect, it } from "vitest";
import { Governor, LOWEST_RUNG, pickTier, qualityFor, ratioFor, samplesFor } from "./quality";

const feed = (g: Governor, ms: number, seconds: number) => {
  for (let t = 0; t < seconds * 1000; t += ms) g.frame(ms);
};

describe("quality", () => {
  it("picks a tier from the GPU and pointer", () => {
    expect(pickTier("ANGLE (Google, Vulkan (SwiftShader))", false)).toBe("low");
    expect(pickTier("Mali-G78", true)).toBe("phone");
    expect(pickTier("ANGLE (Apple, Apple M4)", false)).toBe("high");
    expect(pickTier("", false)).toBe("high");
  });

  it("never drops particles on the way down", () => {
    expect(qualityFor("high", LOWEST_RUNG).particles).toBe(qualityFor("high").particles);
    expect(qualityFor("low", LOWEST_RUNG).dpr).toBe(0.6);
  });

  it("draws no more pixels on a 4K or 5K screen than on a Full HD one at 1.5", () => {
    const high = qualityFor("high");
    const pixels = (w: number, h: number, screen: number, q = high) =>
      w * h * ratioFor(q, w, h, screen) ** 2;
    // Laptops and Full HD screens keep what they had.
    for (const [w, h] of [
      [1280, 720],
      [1440, 860],
      [1728, 1000],
      [1920, 1080],
    ] as const) {
      expect(ratioFor(high, w, h, 2)).toBe(1.5);
      expect(ratioFor(high, w, h, 1)).toBe(1);
    }
    expect(pixels(2560, 1440, 2)).toBeCloseTo(high.pixels);
    expect(pixels(3840, 2160, 1)).toBeCloseTo(high.pixels);
    expect(ratioFor(qualityFor("phone"), 390, 844, 3)).toBe(1.4);
  });

  it("still gets cheaper with each of the last steps on a large screen", () => {
    const at = (rung: number) => ratioFor(qualityFor("high", rung), 3840, 2160, 1);
    expect(at(LOWEST_RUNG - 1)).toBeLessThan(at(LOWEST_RUNG - 2));
    expect(at(LOWEST_RUNG)).toBeLessThan(at(LOWEST_RUNG - 1));
  });
});

describe("governor", () => {
  it("leaves a smooth page alone", () => {
    const g = new Governor(0, () => {});
    feed(g, 16.7, 30);
    expect(g.rung).toBe(0);
  });

  it("ignores hidden-tab gaps", () => {
    const g = new Governor(0, () => {});
    feed(g, 1000, 60);
    expect(g.rung).toBe(0);
  });

  it("steps down until frames are fast enough", () => {
    let ms = 40;
    const g = new Governor(0, () => (ms *= 0.7));
    for (let i = 0; i < 60; i++) feed(g, ms, 1);
    expect(g.rung).toBe(2);
  });

  it("gives everything back when lowering quality does not help", () => {
    const rungs: number[] = [];
    const g = new Governor(0, (rung) => rungs.push(rung));
    feed(g, 33.3, 120);
    expect(rungs).toEqual([1, 2, 0]);
  });

  it("gives a rung back after the computer was busy with something else", () => {
    const g = new Governor(0, () => {});
    feed(g, 40, 5);
    expect(g.rung).toBe(1);
    feed(g, 16.7, 8);
    expect(g.rung).toBe(1);
    feed(g, 16.7, 8);
    expect(g.rung).toBe(0);
  });

  it("gives back what the last visit had lost", () => {
    const g = new Governor(3, () => {});
    feed(g, 16.7, 60);
    expect(g.rung).toBe(0);
  });

  it("never climbs above the best, however restless the computer is", () => {
    const rungs: number[] = [];
    const g = new Governor(0, (rung) => rungs.push(rung));
    for (let i = 0; i < 400; i++) feed(g, i % 5 < 2 ? 40 : 16.7, 4);
    expect(Math.min(...rungs)).toBeGreaterThanOrEqual(0);
    expect(rungs.length).toBeLessThan(20);
  });

  it("tries a rung that is too slow only twice", () => {
    const rungs: number[] = [];
    // This graphics card can do everything but the best picture.
    let ms = 25;
    const g = new Governor(0, (rung) => {
      rungs.push(rung);
      ms = rung === 0 ? 25 : 16.7;
    });
    for (let i = 0; i < 300; i++) feed(g, ms, 1);
    expect(rungs).toEqual([1, 0, 1]);
  });
});

it("takes fewer samples where pixels are small", () => {
  const high = qualityFor("high");
  expect(samplesFor(high, 1)).toBe(4);
  expect(samplesFor(high, 1.5)).toBe(2);
  // Phones have none to begin with.
  expect(samplesFor(qualityFor("phone"), 1.4)).toBe(0);
});
