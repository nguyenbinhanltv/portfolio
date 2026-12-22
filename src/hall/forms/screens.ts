import { seededRandom } from "../random";
import { type Piece, type Point, box, fill, rod } from "./pieces";
import type { Form } from "./types";

/** Three screens one behind the other, with a layout on each. For apps. */
const WIDE = 2.3;
const TALL = 4.3;
const FOOT = 0.35;
const PARTS = ["front", "middle", "back"] as const;

const random = seededRandom(5);
const pieces: Piece[] = PARTS.flatMap((_, i) => {
  const left = -1.75 + i * 0.6;
  const z = 0.95 - i * 0.95;
  const at = (x: number, y: number): Point => [left + x, FOOT + y, z];
  // The further back, the fainter.
  const near = [1, 0.55, 0.3][i]!;
  const line = (x: number, y: number, to: number, bright = 1) =>
    rod(at(x, y), at(to, y), i, 0, bright * near);
  const frame = [
    [0, 0, WIDE, 0],
    [WIDE, 0, WIDE, TALL],
    [WIDE, TALL, 0, TALL],
    [0, TALL, 0, 0],
  ] as const;
  const rows: Piece[] = [];
  // A title, a picture, then lines of text with ragged ends.
  rows.push(line(0.2, TALL - 0.35, 1.1, 2.4));
  for (const y of [TALL - 0.65, TALL - 1.85]) rows.push(line(0.2, y, WIDE - 0.2, 1.2));
  for (const x of [0.2, WIDE - 0.2])
    rows.push(rod(at(x, TALL - 0.65), at(x, TALL - 1.85), i, 0, 1.2 * near));
  for (let y = TALL - 2.15; y > 0.65; y -= 0.2)
    rows.push(line(0.2, y, 0.9 + random() * (WIDE - 1.1), 0.9));
  rows.push(box(at(0.55, 0.36), [0.7, 0.24, 0.03], i, 0, 0.5, 2 * near));
  return [
    ...frame.map(([x, y, tx, ty]) => rod(at(x, y), at(tx, ty), i, 0, 2.2 * near)),
    // The glass itself is barely there.
    box(at(WIDE / 2, TALL / 2), [WIDE, TALL, 0.01], i, 0, 0, 0.045 * near),
    ...rows,
  ];
});

export const screens: Form = {
  size: { tall: 4.8, wide: 4.4 },
  parts: PARTS,
  motion: "sway",
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
