import { PIXEL, PIXEL_FOOT } from "./motion";
import { type Piece, box, fill, rod } from "./pieces";
import type { Form } from "./types";

/** A lantern of 16 by 16 pixels, whose loose pixels keep finding their place. For Pixel Kiln. */
const ART = [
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
];
const PARTS = ["grid", "outline", "fill", "flame"] as const;
const PART_OF: Record<string, number> = { "#": 1, o: 2, "*": 3 };
const side = ART.length;
const x = (column: number) => (column - side / 2) * PIXEL;
const y = (row: number) => PIXEL_FOOT + (side - row) * PIXEL;

const pieces: Piece[] = ART.flatMap((line, row) =>
  [...line].flatMap((mark, column) => {
    const part = PART_OF[mark];
    if (!part) return [];
    const size = PIXEL * 0.88;
    // Flat colour inside the outline is quieter than the outline itself.
    return box(
      [x(column + 0.5), y(row + 0.5), 0],
      [size, size, size],
      part,
      0,
      0.45,
      mark === "o" ? 0.5 : 1,
    );
  }),
);
for (let i = 0; i <= side; i++) {
  const back = -PIXEL * 0.75;
  // The shader knows by the bone which way a line runs.
  pieces.push(rod([x(i), y(side), back], [x(i), y(0), back], 0, 1, 0.32));
  pieces.push(rod([x(0), y(i), back], [x(side), y(i), back], 0, 2, 0.32));
}

export const pixels: Form = {
  size: { tall: 5.1, wide: 4.9 },
  parts: PARTS,
  motion: "assemble",
  warm: "flame",
  knob: { label: "Resolution", stops: ["4 px", "8 px", "16 px"] },
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
