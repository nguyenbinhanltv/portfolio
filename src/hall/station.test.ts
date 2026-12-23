// @ts-expect-error The site runs in browsers, so it has no types for Node.
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import type { Manifest } from "./assets";
import { readBoxes } from "./filing";
import { DOORS_EACH } from "./station";

const manifest = JSON.parse(readFileSync("public/hall/station/station.json", "utf8")) as Manifest;
const bytes = readFileSync("public/hall/station/station-rest.bin");
const file = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length) as ArrayBuffer;
const { count, place, turn, size, colour } = readBoxes(file, manifest.boxes!);
const cabinets = Math.floor(count / DOORS_EACH);

it("has as many doors in a cabinet as the model", () => {
  const model = readFileSync("art/station.py", "utf8") as string;
  const [, columns, rows] = /^COLUMNS, ROWS = (\d+), (\d+)/m.exec(model)!;
  expect(Number(columns) * Number(rows)).toBe(DOORS_EACH);
});

it("hangs every door in the wall, and leaves a few places empty", () => {
  expect(count).toBeGreaterThan(2900);
  for (let i = 0; i < count; i++) {
    const [x, y, z] = [place[i * 3]!, place[i * 3 + 1]!, place[i * 3 + 2]!];
    expect(Math.hypot(x, z)).toBeGreaterThan(12.9);
    expect(Math.hypot(x, z)).toBeLessThan(13.6);
    expect(y).toBeGreaterThan(0.4);
    expect(y + size[i * 2 + 1]!).toBeLessThan(10.5);
    // No doors on the way out, and none behind the camera.
    expect(Math.abs(turn[i]!)).toBeLessThan(110);
    expect(Math.round(turn[i]!)).not.toBe(54);
  }
  const empty = colour.filter((kind) => kind === 1).length / count;
  expect(empty).toBeGreaterThan(0.08);
  expect(empty).toBeLessThan(0.2);
});

it("stops one whole cabinet after another, first where the camera looks", () => {
  for (let k = 0; k < cabinets; k++) {
    const doors = Array.from({ length: DOORS_EACH }, (_, i) => k * DOORS_EACH + i);
    const spread = (axis: number) => {
      const all = doors.map((i) => place[i * 3 + axis]!);
      return Math.max(...all) - Math.min(...all);
    };
    expect(spread(1)).toBeLessThan(2.1);
    expect(Math.hypot(spread(0), spread(2))).toBeLessThan(1.2);
  }
  for (let i = 0; i < 10 * DOORS_EACH; i++) expect(Math.abs(turn[i]! - 14)).toBeLessThan(75);
});
