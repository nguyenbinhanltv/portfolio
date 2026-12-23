import { expect, it } from "vitest";
import { landing, STOREY, STOREYS, TOP, WALL } from "./shaft";
import { dissolved, poseFor, type Frame, type View } from "./shots";

const names = Array.from({ length: STOREYS }, (_, i) => `storey-${i + 1}`);
const frames: Frame[] = [
  { width: 1440, height: 860, layout: "wide" },
  { width: 390, height: 844, layout: "tall" },
  { width: 844, height: 390, layout: "side" },
];
const at = (from: string, to = from, blend = 0): View => ({ from, to, blend, textBeside: true });
/** The edge of a landing, with its railing. */
const RAILING = 3.8;

it("has its lowest landing over the water, and its first one under the glass", () => {
  expect(landing(STOREYS - 1)).toBeCloseTo(1);
  expect(landing(0)).toBeLessThan(TOP - 3);
  expect(landing(0) - landing(1)).toBeCloseTo(STOREY);
});

it.each(frames)("keeps the camera in the open middle all the way down: $layout", (frame) => {
  for (let k = 0; k + 1 < names.length; k++)
    for (let blend = 0; blend <= 1; blend += 0.05) {
      const pose = poseFor(at(names[k]!, names[k + 1], blend), frame);
      expect(pose.back).toBeLessThan(RAILING - 0.2);
      expect(pose.back).toBeLessThan(WALL);
    }
});

it.each(frames)(
  "stands over the landing of each storey, and below the next one: $layout",
  (frame) => {
    names.forEach((name, k) => {
      const { height, look } = poseFor(at(name), frame);
      expect(height).toBeGreaterThan(landing(k) + 1.4);
      expect(height).toBeLessThan(landing(k) + STOREY - 0.6);
      expect(look).toBeLessThan(height);
    });
  },
);

it("looks up from the bottom, just over the water", () => {
  const { height, look } = poseFor(at("bottom"), frames[0]!);
  expect(height).toBeGreaterThan(0.8);
  expect(look).toBeGreaterThan(height + 2);
});

it("has no standing system anywhere", () => {
  for (const name of [...names, "bottom"]) expect(dissolved(at(name))).toBe(1);
  expect(dissolved(at("contact"))).toBe(0);
});
