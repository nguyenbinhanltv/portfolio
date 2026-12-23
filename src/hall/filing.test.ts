// @ts-expect-error The site runs in browsers, so it has no types for Node.
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import type { Manifest } from "./assets";
import { Filing, ranks, readFiling } from "./filing";

const read = (file: string) => {
  const bytes = readFileSync(`public/hall/archive/${file}`);
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length) as ArrayBuffer;
};
const manifest = JSON.parse(readFileSync("public/hall/archive/archive.json", "utf8")) as Manifest;
const files = readFiling(read("archive-rest.bin"), manifest.files!);
const { count, place, turn, size, colour } = files;

it("stands every file on a shelf", () => {
  expect(count).toBeGreaterThan(2000);
  for (let i = 0; i < count; i++) {
    const [x, y, z] = place.subarray(i * 3, i * 3 + 3) as unknown as [number, number, number];
    expect(Math.hypot(x, z)).toBeGreaterThan(12.6);
    expect(Math.hypot(x, z)).toBeLessThan(14.4);
    expect(y).toBeGreaterThan(0.29);
    // Lower than the next shelf.
    expect(size[i * 2 + 1]).toBeLessThan(0.62);
    expect(size[i * 2]).toBeGreaterThan(0.02);
    expect(colour[i]).toBeLessThan(6);
  }
});

it("lets waiting work fill the wall from one place, and the entrance last", () => {
  const rank = ranks(files);
  expect([...rank].sort((a, b) => a - b)).toEqual(Array.from({ length: count }, (_, i) => i));
  const order = [...rank.keys()].sort((a, b) => rank[a]! - rank[b]!);
  for (const i of order.slice(0, 60)) expect(Math.abs(turn[i]! + 16)).toBeLessThan(35);
  const entrance = turn.filter((t) => t > 117).length;
  for (const i of order.slice(-entrance)) expect(turn[i]).toBeGreaterThan(117);
});

it("is one box, copied, and nothing before the files are there", () => {
  const filing = new Filing();
  expect(filing.geometry.instanceCount).toBe(0);
  filing.fill(files);
  expect(filing.geometry.instanceCount).toBe(count);
  expect(filing.geometry.getAttribute("aHigh").count).toBe(count);
  expect(filing.geometry.getIndex()!.count).toBe(30);
});
