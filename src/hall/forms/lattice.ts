import { type Piece, type Point, fill, lamp, rod } from "./pieces";
import type { Form } from "./types";

/** A crystal standing on one corner. For experiments. */
const SIDE = 4;
const GAP = 0.92;
const CORNER = 0.32;

/** Turns the cube so that its long diagonal points up. */
function stand(x: number, y: number, z: number): Point {
  const [a, b, c] = [x, y, z].map((v) => v * GAP) as Point;
  return [
    (a - c) / Math.SQRT2,
    CORNER + (a + b + c) / Math.sqrt(3),
    (2 * b - a - c) / Math.sqrt(6),
  ];
}

const pieces: Piece[] = [];
for (let x = 0; x < SIDE; x++)
  for (let y = 0; y < SIDE; y++)
    for (let z = 0; z < SIDE; z++) {
      const here = stand(x, y, z);
      pieces.push(lamp(here, 0.055, 1, 0, 5));
      if (x) pieces.push(rod(stand(x - 1, y, z), here, 0, 0, 0.8));
      if (y) pieces.push(rod(stand(x, y - 1, z), here, 0, 0, 0.8));
      if (z) pieces.push(rod(stand(x, y, z - 1), here, 0, 0, 0.8));
    }

export const lattice: Form = {
  size: { tall: 5.2, wide: 4.6 },
  parts: ["links", "nodes"],
  motion: "turn",
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
