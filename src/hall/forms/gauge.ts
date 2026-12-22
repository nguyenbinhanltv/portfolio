import { type Piece, type Point, dial, fill, lamp, ring, rod } from "./pieces";
import type { Form } from "./types";

/** Three axes inside a round cage, over a turntable. For tools. */
const X: Point = [1, 0, 0];
const Y: Point = [0, 1, 0];
const Z: Point = [0, 0, 1];
const MIDDLE = 3;
const RADIUS = 1.95;
const PARTS = ["cage", "axes", "table"] as const;
const [CAGE, AXES, TABLE] = [0, 1, 2];

const centre: Point = [0, MIDDLE, 0];
const pieces: Piece[] = [
  ring(centre, RADIUS, X, Y, CAGE),
  ring(centre, RADIUS, Z, Y, CAGE),
  ring(centre, RADIUS, X, Z, CAGE),
  // The table turns against the cage, so the two read as separate things.
  ring([0, 0.3, 0], 2, X, Z, TABLE, 2, 1.6),
  ring([0, 0.3, 0], 1.55, X, Z, TABLE, 2),
  ...dial(0.3, 1.98, 72, TABLE, 2),
  lamp(centre, 0.09, AXES, 0, 4),
];
for (const axis of [X, Y, Z]) {
  const at = (s: number, up = 0): Point => [axis[0] * s, MIDDLE + axis[1] * s + up, axis[2] * s];
  pieces.push(rod(at(-RADIUS), at(RADIUS), AXES, 0, 1.3));
  // Marks stand across each axis, long ones every half metre.
  for (let i = -7; i <= 7; i++) {
    if (i === 0) continue;
    const reach = i % 2 ? 0.05 : 0.11;
    const s = i * 0.25;
    if (axis === Y) pieces.push(rod([-reach, MIDDLE + s, 0], [reach, MIDDLE + s, 0], AXES, 0, 1.4));
    else pieces.push(rod(at(s, -reach), at(s, reach), AXES, 0, 1.4));
  }
  for (const end of [-RADIUS, RADIUS]) pieces.push(lamp(at(end), 0.06, AXES, 0, 4));
}

export const gauge: Form = {
  size: { tall: 5.1, wide: 4.2 },
  parts: PARTS,
  motion: "turn",
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
