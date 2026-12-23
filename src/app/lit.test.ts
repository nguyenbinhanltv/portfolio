import { describe, expect, it } from "vitest";
import type { Shine } from "../hall/shine";
import { litBy } from "./lit";

const title = { left: 58, top: 620, right: 490, bottom: 740 };
const red: Shine = { x: 900, y: 650, reach: 900, color: [255, 92, 60], power: 0.9 };

describe("a title in the lights of the hall", () => {
  it("is plain text while nothing happens", () => {
    expect(litBy(title, { left: 1, lights: [] })).toBe("");
  });

  it("is plain text when no light reaches it", () => {
    expect(litBy(title, { left: 1, lights: [{ ...red, reach: 300 }] })).toBe("");
  });

  it("has the light where it stands on the page, over its own ink", () => {
    const picture = litBy(title, { left: 1, lights: [red] });
    expect(picture).toContain("circle 900px at 842px 30px, rgb(255 92 60 / 0.90)");
    expect(picture).toMatch(/, linear-gradient\(rgb\(234 240 243\), rgb\(234 240 243\)\)$/);
  });

  it("gets darker with the hall", () => {
    expect(litBy(title, { left: 0.5, lights: [] })).toBe(
      "linear-gradient(rgb(117 120 122), rgb(117 120 122))",
    );
  });
});
