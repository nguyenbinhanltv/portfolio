import { expect, test } from "vitest";
import { sampleFigure } from "./figure";
import { seededRandom } from "./shapes";

const COUNT = 6000;
const rest = new Float32Array(COUNT * 3);
const facing = new Int8Array(COUNT * 4);
sampleFigure(seededRandom(3), rest, facing);
const column = (k: number) => Array.from({ length: COUNT }, (_, i) => rest[i * 3 + k]!);

test("stands on the ground, as tall and wide as a person", () => {
  expect(Math.min(...column(1))).toBeGreaterThan(-0.02);
  expect(Math.max(...column(1))).toBeGreaterThan(1.7);
  expect(Math.max(...column(1))).toBeLessThan(1.85);
  expect(Math.max(...column(0).map(Math.abs))).toBeLessThan(0.35);
});

test("covers every bone, and keeps limbs on their own side", () => {
  const bones = new Set<number>();
  for (let i = 0; i < COUNT; i++) {
    const bone = facing[i * 4 + 3]!;
    bones.add(bone);
    // Left limbs have odd numbers. The shader tells sides apart by the sign of x.
    if (bone > 0) expect(rest[i * 3]! > 0).toBe(bone % 2 === 1);
  }
  expect([...bones].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
});

test("faces outward with unit length", () => {
  // What is left is rounding to bytes. Longer directions would overflow and flip.
  for (let i = 0; i < COUNT; i++) {
    const n = Math.hypot(facing[i * 4]!, facing[i * 4 + 1]!, facing[i * 4 + 2]!) / 127;
    expect(Math.abs(n - 1)).toBeLessThan(0.01);
  }
});
