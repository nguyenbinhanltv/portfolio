import { describe, expect, it } from "vitest";
import { Governor, LOWEST_RUNG, pickTier, qualityFor, samplesFor } from "./quality";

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

  it("gives up when lowering quality does not help", () => {
    const g = new Governor(0, () => {});
    feed(g, 40, 60);
    expect(g.rung).toBe(2);
  });
});

it("takes fewer samples where pixels are small", () => {
  const high = qualityFor("high");
  expect(samplesFor(high, 1)).toBe(4);
  expect(samplesFor(high, 1.5)).toBe(2);
  // Phones have none to begin with.
  expect(samplesFor(qualityFor("phone"), 1.4)).toBe(0);
});
