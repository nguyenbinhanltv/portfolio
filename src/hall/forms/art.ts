/** A picture of 16 by 16 pixels: what Pixel Kiln stands as, and what visitors can draw in its place. */
export const SIDE = 16;
/** What a pixel can be. Their places in this list are the numbers in an address. */
export const MARKS = [".", "#", "o", "*"] as const;
export type Mark = (typeof MARKS)[number];

const CELLS = SIDE * SIDE;
export const EMPTY = MARKS[0].repeat(CELLS);
export const LANTERN = [
  "......####......",
  ".....#....#.....",
  ".....#....#.....",
  "....########....",
  "...#oooooooo#...",
  "..############..",
  "..#..........#..",
  "..#.....*....#..",
  "..#....**....#..",
  "..#...****...#..",
  "..#..******..#..",
  "..#..******..#..",
  "..#...****...#..",
  "..############..",
  "...#oooooooo#...",
  "..############..",
].join("");

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

/** `#art=...`: three pixels to a letter. What is empty at the end is left out. */
export function writeArt(art: string): string {
  let code = "";
  for (let i = 0; i < CELLS; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => Math.max(0, MARKS.indexOf(art[i + k] as Mark)));
    code += LETTERS[a! * 16 + b! * 4 + c!];
  }
  return `#art=${code.replace(/A+$/, "")}`;
}
export function readArt(hash: string): string | undefined {
  const code = /^#art=([\w-]{0,86})$/.exec(hash)?.[1];
  if (code === undefined) return undefined;
  const marks = [...code].map((letter) => {
    const n = LETTERS.indexOf(letter);
    return MARKS[n >> 4]! + MARKS[(n >> 2) & 3]! + MARKS[n & 3]!;
  });
  return marks.join("").padEnd(CELLS, MARKS[0]).slice(0, CELLS);
}

/** The pixels on the way from one to another, for a hand that moves faster than it is seen. */
export function between(from: number, to: number): number[] {
  const [x0, y0, x1, y1] = [from % SIDE, Math.floor(from / SIDE), to % SIDE, Math.floor(to / SIDE)];
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const at = (a: number, b: number) => Math.round(a + ((b - a) * i) / steps);
    return at(y0, y1) * SIDE + at(x0, x1);
  });
}
export function paint(art: string, cells: readonly number[], mark: Mark): string {
  const marks = [...art];
  for (const cell of cells) marks[cell] = mark;
  return marks.join("");
}
