import { expect, test } from "vitest";
import { seededRandom } from "../random";
import { BONES_PER_PART } from "./types";
import { walker } from "./walker";

const COUNT = 6000;
const rest = new Float32Array(COUNT * 3);
const facing = new Int8Array(COUNT * 4);
walker.sample(seededRandom(3), rest, facing);
const partOf = (i: number) => Math.floor(facing[i * 4 + 3]! / BONES_PER_PART);
/** Everything but the turntable. */
const people = Array.from({ length: COUNT }, (_, i) => i).filter((i) => partOf(i) !== 3);
/** Back to the size of a person: the statue is 2.7 times as tall. */
const column = (k: number) => people.map((i) => rest[i * 3 + k]! / 2.7);

test("stands on the ground, as tall and wide as a person", () => {
  expect(Math.min(...column(1))).toBeGreaterThan(-0.02);
  expect(Math.max(...column(1))).toBeGreaterThan(1.7);
  expect(Math.max(...column(1))).toBeLessThan(1.85);
  expect(Math.max(...column(0).map(Math.abs))).toBeLessThan(0.35);
});

test("covers every bone, and keeps limbs on their own side", () => {
  const bones = [new Set<number>(), new Set<number>(), new Set<number>()];
  for (const i of people) {
    const bone = facing[i * 4 + 3]! % BONES_PER_PART;
    bones[partOf(i)]!.add(bone);
    // Left limbs have odd numbers. The shader tells sides apart by the sign of x.
    if (bone > 0) expect(rest[i * 3]! > 0).toBe(bone % 2 === 1);
  }
  for (const set of bones) expect([...set].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
});
