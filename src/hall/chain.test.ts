// @ts-expect-error The site runs in browsers, so it has no types for Node.
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import type { Manifest } from "./assets";
import { CHAINS } from "./chain";
import { readBoxes } from "./filing";

const manifest = JSON.parse(readFileSync("public/hall/vault/vault.json", "utf8")) as Manifest;
const bytes = readFileSync("public/hall/vault/vault-rest.bin");
const file = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length) as ArrayBuffer;
const { count, place, size, colour } = readBoxes(file, manifest.boxes!);
const model = readFileSync("art/vault.py", "utf8") as string;

it("has the same places as the model", () => {
  const numbers = (names: string) =>
    new RegExp(`^${names} = ([\\d., ]+)`, "m").exec(model)![1]!.split(",").map(Number);
  expect(numbers("SPACING, BLOCK, BLOCKS").slice(0, 2)).toEqual([CHAINS.spacing, CHAINS.block]);
  expect(numbers("READER")).toEqual([CHAINS.reader]);
  const stands = /^COLUMNS = \((.+)\)$/m
    .exec(model)![1]!
    .matchAll(/\(([-\d.]+), ([\d.]+), [\d.]+\)/g);
  expect([...stands].map(([, deg, r]) => [Number(deg), Number(r)])).toEqual(CHAINS.stands);
});

it("stacks three chains without a gap, from the floor into the roof", () => {
  for (const chain of [0, 1, 2]) {
    const blocks = [...colour.keys()].filter((i) => colour[i] === chain * 2);
    const heights = blocks.map((i) => place[i * 3 + 1]!).sort((a, b) => a - b);
    heights.forEach((y, n) => expect(y).toBeCloseTo(CHAINS.foot + n * CHAINS.spacing, 1));
    // The first one is in the floor after a step, and the last one starts over the roof, unseen.
    expect(heights[0]! + CHAINS.block - CHAINS.spacing).toBeLessThan(0);
    expect(heights.at(-1)).toBeGreaterThan(12);
    // Two links fill the space over each of them.
    const links = [...colour.keys()].filter((i) => colour[i] === chain * 2 + 1);
    expect(links).toHaveLength(blocks.length * 2);
    for (const i of links) expect(size[i * 2 + 1]).toBeCloseTo(CHAINS.spacing - CHAINS.block, 2);
  }
  expect(count).toBe(108);
});

it("gives every chain a rhythm of its own", () => {
  expect(new Set(CHAINS.pace).size).toBe(3);
  // None is so quick that a block would never rest.
  for (const pace of CHAINS.pace) expect(pace * 2.4).toBeLessThan(1.4);
});
