import { HAND, SHOULDER } from "./loop";
import { box, fill, lamp, type Piece, type Point, ring, rod, sheet } from "./pieces";
import type { Form } from "./types";

/**
 * A dev with a very long whip and a robot at its desk, at the two ends of a screen. For Whipcode. The
 * bones are known to the shader, see motion.ts.
 */
const PARTS = ["dev", "whip", "robot", "screen"] as const;
const [DEV, WHIP, ROBOT, SCREEN] = [0, 1, 2, 3];
export const BONES = { arm: 1, whip: 2, robot: 3, left: 4, right: 5, sparks: 6 } as const;

const X = -1.86;
const cube = (at: Point, size: Point, part: number, bone = 0, bright = 1) =>
  box(at, size, part, bone, 0.5, bright);

const dev: Piece[] = [
  // The head is as large as the rest of him, like in the app.
  cube([X, 1.86, 0], [0.92, 0.74, 0.74], DEV),
  // A headband with loose ends.
  cube([X, 2, 0], [0.98, 0.17, 0.8], DEV, 0, 2.2),
  rod([X - 0.49, 2, 0], [X - 0.74, 1.86, 0], DEV, 0, 3),
  rod([X - 0.49, 1.96, 0], [X - 0.68, 1.72, 0], DEV, 0, 3),
  ...[-0.36, -0.22, -0.06, 0.1, 0.26, 0.38].map((dx, i) =>
    rod([X + dx, 2.23, 0.1], [X + dx + 0.05, 2.36 + (i % 2) * 0.09, 0.05], DEV, 0, 3),
  ),
  lamp([X + 0.12, 1.78, 0.38], 0.045, DEV, 0, 4),
  lamp([X + 0.36, 1.78, 0.38], 0.045, DEV, 0, 4),
  rod([X + 0.14, 1.6, 0.38], [X + 0.34, 1.64, 0.38], DEV, 0, 3),
  cube([X, 1.14, 0], [0.62, 0.66, 0.46], DEV),
  // His coffee.
  cube([X - 0.5, 1.16, 0.12], [0.2, 0.22, 0.2], DEV, 0, 1.4),
  rod([X - 0.3, 1.34, 0.1], [X - 0.44, 1.12, 0.12], DEV, 0, 3),
  ...[-0.17, 0.17].flatMap((dx) => [
    cube([X + dx, 0.5, 0], [0.24, 0.62, 0.3], DEV),
    cube([X + dx + 0.04, 0.13, 0.05], [0.32, 0.14, 0.42], DEV, 0, 1.6),
  ]),
];

const [SX, SY] = SHOULDER;
const [HX, HY] = HAND;
const arm: Piece[] = [
  ...[-0.05, 0, 0.05].map((d) => rod([SX, SY + d, 0.24], [HX, HY + d, 0.26], DEV, BONES.arm, 3)),
  lamp([HX, HY, 0.26], 0.075, DEV, BONES.arm, 2.4),
];

/** Lies in a line from 0 to 1. The shader lays it along the rope. */
const lash: Piece = {
  weight: 24,
  part: WHIP,
  bone: BONES.whip,
  put(random, dot) {
    // More of it near the hand, where it is thick.
    const s = random() ** 1.25;
    const thick = 0.034 * (1 - s) + 0.01;
    dot.at[0] = s;
    dot.at[1] = 0.1 + (random() - 0.5) * 2 * thick;
    dot.at[2] = (random() - 0.5) * 2 * thick;
    dot.facing.fill(0);
  },
};

/** The middle of the robot, in metres from the middle of the room. */
export const ROBOT_X = 1.68;
const R = ROBOT_X;
const robot: Piece[] = [
  cube([R, 1.62, -0.05], [1.02, 0.86, 0.66], ROBOT, BONES.robot),
  // Its face is a screen.
  sheet([R, 1.7, 0.3], [0.37, 0, 0], [0, 0.23, 0], [0, 0, 1], ROBOT, BONES.robot, 0.8),
  ...[-1, 1].flatMap((side) => [
    rod([R + side * 0.37, 1.47, 0.31], [R + side * 0.37, 1.93, 0.31], ROBOT, BONES.robot, 2),
    rod([R - 0.37, 1.7 + side * 0.23, 0.31], [R + 0.37, 1.7 + side * 0.23, 0.31], ROBOT, 3, 2),
    lamp([R + side * 0.17, 1.74, 0.34], 0.062, ROBOT, BONES.robot, 4),
    cube([R + side * 0.57, 1.66, -0.05], [0.12, 0.3, 0.3], ROBOT, BONES.robot),
  ]),
  rod([R - 0.08, 1.57, 0.33], [R + 0.08, 1.57, 0.33], ROBOT, BONES.robot, 5),
  rod([R, 2.05, 0], [R, 2.3, 0], ROBOT, BONES.robot, 4),
  lamp([R, 2.38, 0], 0.085, ROBOT, BONES.robot, 3),
  cube([R - 0.28, 1.03, 0.4], [0.2, 0.18, 0.2], ROBOT, BONES.left, 2),
  cube([R + 0.28, 1.03, 0.4], [0.2, 0.18, 0.2], ROBOT, BONES.right, 2),
  // The desk, a keyboard with keys, and a plate with room for a name.
  cube([R, 0.8, 0.3], [1.44, 0.12, 0.74], ROBOT),
  ...[-0.58, 0.58].map((dx) => cube([R + dx, 0.4, 0.3], [0.14, 0.7, 0.6], ROBOT)),
  sheet([R, 0.6, 0.68], [0.4, 0, 0], [0, 0.12, 0], [0, 0, 1], ROBOT, 0, 1.4),
  ...[0.24, 0.34, 0.44, 0.54].map((z) =>
    rod([R - 0.4, 0.89, z], [R + 0.4, 0.89, z], ROBOT, 0, 2.4),
  ),
];

/** Around the middle of the room at rest. The shader puts them where the tip cracks. */
const sparks = Array.from({ length: 12 }, (_, i) => {
  const a = ((i + 0.5) / 12) * Math.PI * 2;
  const at = (r: number): Point => [Math.cos(a) * r, 2 + Math.sin(a) * r, 0];
  return rod(at(0.2), at(i % 2 ? 0.62 : 0.4), WHIP, BONES.sparks, 1.6);
});

/** They live at the lower edge of a screen, over whatever else is on it. */
const [WIDE, HIGH] = [2.42, 3.3];
const BACK = -0.55;
const frame = (x0: number, y0: number, x1: number, y1: number, bright: number): Piece[] => {
  const corners: Point[] = [
    [x0, y0, BACK],
    [x1, y0, BACK],
    [x1, y1, BACK],
    [x0, y1, BACK],
  ];
  return corners.map((c, i) => rod(c, corners[(i + 1) % 4]!, SCREEN, 0, bright));
};
const line = (x: number, y: number, long: number, bright = 0.8) =>
  rod([x, y, BACK], [x + long, y, BACK], SCREEN, 0, bright);
const screen: Piece[] = [
  ...frame(-WIDE, 0.06, WIDE, HIGH, 1.6),
  line(-WIDE, HIGH - 0.17, 2 * WIDE, 0.9),
  // A terminal, with an agent at work in it.
  ...frame(-0.86, 1.05, 0.72, 2.8, 0.8),
  line(-0.86, 2.62, 1.58, 0.6),
  ...[-0.78, -0.68, -0.58].map((x) =>
    ring([x, 2.71, BACK], 0.03, [1, 0, 0], [0, 1, 0], SCREEN, 0, 1.2),
  ),
  ...[0.62, 1.05, 0.44, 0.8, 1.2, 0.36, 0.7].map((long, i) =>
    line(-0.74 + (i % 3 ? 0.12 : 0), 2.44 - i * 0.18, long, 1.1),
  ),
];

const pieces = [...dev, ...arm, lash, ...robot, ...sparks, ...screen];

export const whip: Form = {
  size: { tall: 3.5, wide: 4.95 },
  parts: PARTS,
  motion: "whip",
  warm: "whip",
  cracks: true,
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
