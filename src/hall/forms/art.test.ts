import { describe, expect, it } from "vitest";
import { unpack } from "../places";
import { between, EMPTY, LANTERN, MARKS, paint, readArt, SIDE, writeArt } from "./art";
import { PIXEL, PIXEL_FOOT } from "./motion";
import { pixels } from "./pixels";
import { BONES_PER_PART } from "./types";
import { cut } from "./worker";

const cell = (column: number, row: number) => row * SIDE + column;

describe("a drawing in an address", () => {
  it("comes back as it was", () => {
    const every = Array.from({ length: SIDE * SIDE }, (_, i) => MARKS[(i * 7) % 4]).join("");
    for (const art of [LANTERN, EMPTY, every]) {
      const hash = writeArt(art);
      expect(hash.length).toBeLessThan(95);
      expect(encodeURI(hash)).toBe(hash);
      expect(readArt(hash)).toBe(art);
    }
  });

  it("takes nothing else for a drawing", () => {
    for (const hash of ["", "#draw", "#art", "#art=<b>", `#art=${"B".repeat(87)}`, "#skills=redis"])
      expect(readArt(hash)).toBeUndefined();
  });
});

describe("the hand", () => {
  it("leaves no gaps, however fast it moves", () => {
    const line = between(cell(1, 2), cell(12, 6));
    expect(line[0]).toBe(cell(1, 2));
    expect(line.at(-1)).toBe(cell(12, 6));
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1]!, line[i]!];
      expect(Math.abs((a % SIDE) - (b % SIDE))).toBeLessThanOrEqual(1);
      expect(Math.abs(Math.floor(a / SIDE) - Math.floor(b / SIDE))).toBeLessThanOrEqual(1);
    }
    expect(between(5, 5)).toEqual([5, 5]);
  });

  it("paints only what it touched", () => {
    const art = paint(LANTERN, [cell(0, 0), cell(1, 0)], "*");
    expect(art).toHaveLength(LANTERN.length);
    expect(art.slice(0, 3)).toBe("**.");
    expect(art.slice(2)).toBe(LANTERN.slice(2));
  });
});

describe("the dust of a drawing", () => {
  const COUNT = 20_000;
  const dust = (art: string) => {
    const { rest, facing } = cut(pixels, { name: "pixels", count: COUNT, art });
    return Array.from({ length: COUNT }, (_, i) => {
      const [x, y] = [unpack(rest[i * 4]!), unpack(rest[i * 4 + 1]!)];
      const part = Math.floor(facing[i * 4 + 3]! / BONES_PER_PART);
      const at =
        part &&
        cell(Math.floor(x / PIXEL + SIDE / 2), SIDE - 1 - Math.floor((y - PIXEL_FOOT) / PIXEL));
      return { x, y, part, at };
    });
  };

  it("stands only where somebody drew, in the colour of the pixel", () => {
    const art = paint(paint(EMPTY, [cell(3, 4)], "*"), [cell(9, 15)], "#");
    const seen = new Set(dust(art).flatMap(({ part, at }) => (part ? [`${at} ${part}`] : [])));
    expect([...seen].sort()).toEqual([`${cell(3, 4)} 3`, `${cell(9, 15)} 1`].sort());
  });

  it("leaves only the grid, and a ring on the water, when nothing is drawn", () => {
    const dots = dust(EMPTY);
    expect(dots.every(({ part }) => part === 0)).toBe(true);
    const spare = dots.filter(({ y }) => y < PIXEL_FOOT - 0.1).length;
    expect(spare / COUNT).toBeGreaterThan(0.4);
  });

  it("lets most dots stay where they are when one pixel is added", () => {
    const [before, after] = [dust(LANTERN), dust(paint(LANTERN, [cell(0, 0)], "#"))];
    const moved = before.filter(({ x, y }, i) => x !== after[i]!.x || y !== after[i]!.y).length;
    expect(moved).toBeGreaterThan(0);
    expect(moved / COUNT).toBeLessThan(0.05);
  });

  it("makes few pixels stand out, but never piles up in one", () => {
    const one = dust(paint(EMPTY, [cell(8, 8)], "#")).filter(({ part }) => part).length;
    const lantern = dust(LANTERN).filter(({ part }) => part === 1).length;
    const outline = [...LANTERN].filter((mark) => mark === "#").length;
    expect(one).toBeGreaterThan((lantern / outline) * 1.5);
    expect(one).toBeLessThan((lantern / outline) * 3);
  });
});
