// @ts-expect-error The site runs in browsers, so it has no types for Node.
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import type { Manifest } from "./assets";
import { roomOf } from "./buildings";
import { busyShops, CITY } from "./city";
import { Filing, inOrder, readBoxes } from "./filing";

const manifest = JSON.parse(readFileSync("public/hall/dispatch/dispatch.json", "utf8")) as Manifest;
const bytes = readFileSync("public/hall/dispatch/dispatch-rest.bin");
const file = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length) as ArrayBuffer;
const boxes = readBoxes(file, manifest.boxes!);
const { count, place, turn, size, depth, colour } = boxes;
const model = readFileSync("art/dispatch.py", "utf8") as string;

/** The middle of a house, seen from above: metres to the right and to the back. */
function middle(i: number): readonly [number, number] {
  const way = (turn[i]! * Math.PI) / 180;
  const half = depth![i]! / 2;
  return [place[i * 3]! + Math.sin(way) * half, -place[i * 3 + 2]! + Math.cos(way) * half];
}

it("has the same streets as the model", () => {
  const numbers = (names: string) =>
    new RegExp(`^${names} = ([\\d., ]+)`, "m").exec(model)![1]!.split(",").map(Number);
  expect(numbers("TURN, LONG, WIDE")).toEqual([CITY.turn, CITY.long, CITY.wide]);
  expect(numbers("STREET, MAIN")).toEqual([CITY.street, CITY.main]);
  expect(numbers("RIVER")).toEqual([CITY.river]);
  expect(numbers("SHOPS")).toEqual([CITY.shops]);
});

it("stands every house on the table, and none of them on a street", () => {
  expect(count).toBeGreaterThan(700);
  const a = (CITY.turn * Math.PI) / 180;
  /** Metres from the middle of the nearest street, less half its width. */
  const clear = (at: number, step: number) => {
    const line = Math.round(at / step);
    return Math.abs(at - line * step) - (line % 4 === 0 ? CITY.main : CITY.street);
  };
  for (let i = 0; i < count; i++) {
    const [x, y] = middle(i);
    expect(Math.hypot(x, y)).toBeGreaterThan(7.6);
    expect(Math.hypot(x, y)).toBeLessThan(12.45);
    expect(place[i * 3 + 1]).toBeGreaterThan(0.25);
    // Trees may lean over the kerb.
    if (colour[i] === 2) continue;
    // Houses stand along the streets, so their sides are either along or across.
    const quarter = Math.round((turn[i]! + CITY.turn) / 90) % 2 === 0;
    const [w, d] = quarter ? [size[i * 2]!, depth![i]!] : [depth![i]!, size[i * 2]!];
    const u = x * Math.cos(a) + y * Math.sin(a);
    const v = -x * Math.sin(a) + y * Math.cos(a);
    expect(clear(u, CITY.long) - w / 2).toBeGreaterThan(-0.015);
    expect(clear(v, CITY.wide) - d / 2).toBeGreaterThan(-0.015);
  }
});

it("names the shops first, and takes their time away in a rush", () => {
  const shops = [...colour].map((kind, i) => (kind === 1 ? i : -1)).filter((i) => i >= 0);
  expect(shops).toEqual(Array.from({ length: CITY.shops }, (_, i) => i));
  const rush = [0, 0.25, 0.5, 1].map(busyShops);
  expect(rush).toEqual([...rush].sort((a, b) => a - b));
  // Some are always busy, and a few always have time.
  expect(rush[0]).toBeGreaterThan(4);
  expect(rush[3]).toBeLessThan(CITY.shops - 1);
});

it("copies one box with a back for each of them", () => {
  const filing = new Filing(true);
  filing.fill(boxes, inOrder);
  expect(filing.geometry.instanceCount).toBe(count);
  expect(filing.geometry.getIndex()!.count).toBe(36);
  expect([...filing.geometry.getAttribute("aRank").array.slice(0, 3)]).toEqual([0, 1, 2]);
});

it("stands still only while the services it runs on are down", () => {
  expect(roomOf("dispatch").runsOn).toEqual(["api", "slot"]);
  expect(roomOf("hall").runsOn).toEqual([]);
  expect(roomOf("hall").lamps).toEqual([1, 1, 1]);
});
