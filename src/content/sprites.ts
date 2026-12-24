/** Four sprites to review on the page of Pixel Kiln, and the check that has the last word. */
import { type Mark, SIDE } from "../hall/forms/art";

export interface Sprite {
  name: string;
  art: string;
}
const sprite = (name: string, ...rows: string[]): Sprite => ({ name, art: rows.join("") });

/** Two are ready and two have a fault, so nobody is right by always pressing the same button. */
export const SPRITES: Sprite[] = [
  sprite(
    "Potion",
    "......####......",
    "......#oo#......",
    "......####......",
    ".......##.......",
    "......#oo#......",
    ".....#oooo#.....",
    "....#oooooo#....",
    "...#oooooooo#...",
    "...#o******o#...",
    "...#********#...",
    "...#********....",
    "...#********#...",
    "...#********#...",
    "....#******#....",
    ".....######.....",
    "................",
  ),
  sprite(
    "Sword",
    ".............###",
    "............#oo#",
    "...........#oo#.",
    "..........#oo#..",
    ".........#oo#...",
    "........#oo#....",
    ".......#oo#.....",
    ".##...#oo#......",
    ".#*#.#oo#.......",
    "..#*##o#........",
    "...#*##.........",
    "..#*#*#.........",
    ".#*#.#*#........",
    "#*#...#*#.......",
    "##.....##.......",
    "................",
  ),
  sprite(
    "Mushroom",
    "................",
    ".....######.....",
    "...##**##**##...",
    "..#****##****#..",
    ".#**##****##**#.",
    ".#**##****##**#.",
    "#******.*******#",
    "#**##******##**#",
    "#**##******##**#",
    ".##############.",
    "....#oooooo#....",
    "....#oooooo#....",
    "....#oooooo#....",
    "....#oooooo#....",
    ".....######.....",
    "................",
  ),
  sprite(
    "Key",
    "................",
    ".....######.....",
    "....#******#....",
    "...#**####**#...",
    "...#**#..#**#...",
    "...#**#..#**#...",
    "...#**####**#...",
    "....#******#....",
    ".....##**##.....",
    "......#**#......",
    "......#**###....",
    "......#****#....",
    "......#**###....",
    "......#****#....",
    "......######....",
    "................",
  ),
];

export interface Fault {
  /** The pixel that is missing. */
  cell: number;
  says: string;
}
const WHAT = {
  gap: "the outline is open",
  hole: "a pixel is missing",
};
const EMPTY: Mark = ".";
const OUTLINE: Mark = "#";

/** Up, down, left and right of a pixel. Beyond the edge there is nothing. */
const around = (cell: number): (number | undefined)[] => {
  const [column, row] = [cell % SIDE, Math.floor(cell / SIDE)];
  return [
    row > 0 ? cell - SIDE : undefined,
    row < SIDE - 1 ? cell + SIDE : undefined,
    column > 0 ? cell - 1 : undefined,
    column < SIDE - 1 ? cell + 1 : undefined,
  ];
};
export const placeIn = (cell: number) =>
  `Row ${Math.floor(cell / SIDE) + 1}, column ${(cell % SIDE) + 1}`;

/** Finds a colour that touches the outside, and single empty pixels within the sprite. */
export function check(art: string): Fault[] {
  const outside = new Set<number>();
  const next = [...art].flatMap((mark, cell) =>
    mark === EMPTY && around(cell).includes(undefined) ? [cell] : [],
  );
  for (let cell = next.pop(); cell !== undefined; cell = next.pop()) {
    if (outside.has(cell)) continue;
    outside.add(cell);
    for (const near of around(cell)) if (near !== undefined && art[near] === EMPTY) next.push(near);
  }
  return [...art].flatMap((mark, cell) => {
    if (mark !== EMPTY) return [];
    const marks = around(cell).map((near) => (near === undefined ? EMPTY : art[near]));
    const what = outside.has(cell)
      ? marks.some((m) => m !== EMPTY && m !== OUTLINE) && WHAT.gap
      : !marks.includes(EMPTY) && WHAT.hole;
    return what ? [{ cell, says: `${placeIn(cell)}: ${what}.` }] : [];
  });
}
