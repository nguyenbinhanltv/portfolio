import { ball, box, fill, lamp, type Piece, type Point, ring, rod, sheet } from "./pieces";
import { BELT, BOX, CHECKS, END, FALLS, HALF, LIES, START, TALL, THEIRS } from "./stops";
import type { Form } from "./types";

/**
 * How a game gets from a script to its players: a belt through four checks. The bones are known to the
 * shader, see SHIP_GLSL in motion.ts.
 */
const PARTS = ["script", "seed", "bots", "models", "run", "players", "bug"] as const;
const [SCRIPT, SEED, , , , PLAYERS, BUG] = [0, 1, 2, 3, 4, 5, 6];
export const BONES = { box: 1, gate: 2, lamp: 6, theirs: 10, people: 11, bug: 12 } as const;

const wire = (points: Point[], part: number, bone = 0, bright = 1): Piece[] =>
  points.slice(1).map((to, i) => rod(points[i]!, to, part, bone, bright));

/** Pages of code at the left end, where everything begins. */
const script: Piece[] = [0, 1, 2].flatMap((i) => {
  const [x, y, z] = [START - 0.16 + i * 0.1, 1.42 + i * 0.09, -0.34 - i * 0.12];
  const page: Point[] = [
    [x - 0.24, y - 0.32, z],
    [x + 0.24, y - 0.32, z],
    [x + 0.24, y + 0.32, z],
    [x - 0.24, y + 0.32, z],
    [x - 0.24, y - 0.32, z],
  ];
  const lines = i
    ? []
    : [0.36, 0.26, 0.32, 0.16, 0.3].map((long, k) =>
        rod(
          [x - 0.18 + (k % 2) * 0.05, y + 0.2 - k * 0.1, z],
          [x - 0.18 + (k % 2) * 0.05 + long * 0.9, y + 0.2 - k * 0.1, z],
          SCRIPT,
          0,
          2.4,
        ),
      );
  return [...wire(page, SCRIPT, 0, 2), ...lines];
});

const [LEFT, DEEP] = [START - 0.28, 0.3];
const belt: Piece[] = [
  sheet(
    [(LEFT + END) / 2, BELT, 0],
    [(END - LEFT) / 2, 0, 0],
    [0, 0, DEEP],
    [0, 1, 0],
    SCRIPT,
    0,
    0.5,
  ),
  ...[-DEEP, DEEP].map((z) => rod([LEFT, BELT, z], [END, BELT, z], SCRIPT, 0, 2.6)),
  ...[LEFT, END].map((x) => ring([x, BELT - 0.07, DEEP], 0.07, [1, 0, 0], [0, 1, 0], SCRIPT, 0, 2)),
  rod([LEFT, BELT - 0.14, DEEP], [END, BELT - 0.14, DEEP], SCRIPT, 0, 1.6),
  ...[LEFT + 0.1, -0.94, -0.22, 0.5, END - 0.1].map((x) =>
    rod([x, BELT - 0.14, DEEP], [x, 0.06, DEEP], SCRIPT, 0, 1.6),
  ),
];

/** A frame around the belt, a lamp on top, and a gate that hangs at its far end. */
const check = (x: number, i: number): Piece[] => {
  const part = SEED + i;
  const [a, b, top] = [x - HALF, x + HALF, BELT + TALL];
  const front = (z: number): Point[] => [
    [a, BELT, z],
    [a, top, z],
    [b, top, z],
    [b, BELT, z],
  ];
  return [
    ...[-DEEP, DEEP].flatMap((z) => wire(front(z), part, 0, 2.6)),
    ...[a, b].map((k) => rod([k, top, -DEEP], [k, top, DEEP], part, 0, 2.6)),
    lamp([x, top + 0.13, 0], 0.075, part, BONES.lamp + i, 5),
    // Hangs under the roof until it falls.
    box([b, BELT + 0.17 + FALLS, 0], [0.05, 0.3, DEEP * 1.9], part, BONES.gate + i, 0.6, 3),
  ];
};

/** One metre over the middle of the room. The shader carries it along the belt. */
const UP = 1;
const parcel: Piece[] = [
  box([0, UP, 0], [2 * BOX, 2 * BOX, 2 * BOX], SCRIPT, BONES.box, 0.55, 5),
  ...wire(
    [
      [-0.05, UP + BOX, 0.151],
      [-0.05, UP - BOX, 0.151],
    ],
    SCRIPT,
    BONES.box,
    4,
  ),
];

/** A beetle that rides on a box with a fault. */
const beetle: Piece[] = [
  ball([0, UP + BOX + 0.075, 0.03], 0.085, BUG, BONES.bug, 9),
  ball([0.1, UP + BOX + 0.06, 0.03], 0.048, BUG, BONES.bug, 9),
  ...[-0.06, 0.01, 0.08].flatMap((x) =>
    [-1, 1].flatMap((side) =>
      wire(
        [
          [x, UP + BOX + 0.07, 0.03 + side * 0.06],
          [x - 0.01, UP + BOX + 0.13, 0.03 + side * 0.13],
          [x - 0.03, UP + BOX, 0.03 + side * 0.19],
        ],
        BUG,
        BONES.bug,
        5,
      ),
    ),
  ),
  rod([0.13, UP + BOX + 0.09, 0.05], [0.21, UP + BOX + 0.17, 0.09], BUG, BONES.bug, 5),
  rod([0.13, UP + BOX + 0.09, 0.01], [0.21, UP + BOX + 0.17, -0.03], BUG, BONES.bug, 5),
];

/** Three people, and over their heads the version that they play. */
const [TX, TY] = THEIRS;
const person = (x: number, z: number): Piece[] => [
  ball([x, 1.34, z], 0.125, PLAYERS, BONES.people, 2.4),
  box([x, 0.92, z], [0.26, 0.5, 0.17], PLAYERS, BONES.people, 0.45, 2),
  ...[-0.07, 0.07].map((d) =>
    box([x + d, 0.36, z], [0.1, 0.58, 0.12], PLAYERS, BONES.people, 0.4, 2),
  ),
  // What they hold it in.
  box([x - 0.05, 0.98, z + 0.2], [0.24, 0.14, 0.03], PLAYERS, BONES.people, 0.8, 5),
];
const players: Piece[] = [
  ...person(1.54, 0.2),
  ...person(1.85, -0.2),
  ...person(2.15, 0.22),
  box([TX, TY, 0], [2 * BOX, 2 * BOX, 2 * BOX], PLAYERS, BONES.theirs, 0.55, 5),
  ring([TX, TY, 0], 0.34, [1, 0, 0], [0, 0.3, 0.95], PLAYERS, 0, 2.4),
];

const pieces = [...script, ...belt, ...CHECKS.flatMap(check), ...parcel, ...beetle, ...players];

/** Where the box stands until the page moves it. */
export const WAITS = [START, LIES] as const;

export const gates: Form = {
  size: { tall: 2.7, wide: 4.95 },
  parts: PARTS,
  motion: "ship",
  warm: "bug",
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
