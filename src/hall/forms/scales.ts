import { ball, box, fill, lamp, type Piece, type Point, ring, rod, sheet } from "./pieces";
import { cone } from "./steel";
import type { Form } from "./types";
import { BONES, SCALES } from "./weights";

/** A balance with a war on it, over the stall that sells to both sides. For Pawn Forge. */
const PARTS = ["stall", "beam", "sides", "tethers"] as const;
const [STALL, BEAM, SIDES, TETHERS] = [0, 1, 2, 3];
const { high, arm, pan } = SCALES;

const FLAT: [Point, Point] = [
  [1, 0, 0],
  [0, 0, 1],
];
const wire = (points: Point[], part: number, bone: number, bright = 1): Piece[] =>
  points.slice(1).map((to, i) => rod(points[i]!, to, part, bone, bright));

/** A counter under two slopes of roof, with its furnace, and the post of the balance on top. */
const [EAVES, RIDGE, HALF, DEEP] = [1.02, 1.34, 0.86, 0.46];
const slope = (z: number): Piece[] => [
  sheet(
    [0, (EAVES + RIDGE) / 2, z / 2],
    [HALF, 0, 0],
    [0, (RIDGE - EAVES) / 2, -z / 2],
    [
      0,
      DEEP / Math.hypot(DEEP, RIDGE - EAVES),
      ((RIDGE - EAVES) * Math.sign(z)) / Math.hypot(DEEP, RIDGE - EAVES),
    ],
    STALL,
    0,
    0.9,
  ),
  rod([-HALF, EAVES, z], [HALF, EAVES, z], STALL, 0, 3),
  // The stripes of the cloth.
  ...[-1, -0.5, 0, 0.5, 1].map((x) =>
    rod([x * HALF, EAVES, z], [x * HALF, RIDGE, 0], STALL, 0, Math.abs(x) === 1 ? 3 : 1.4),
  ),
];
const stall: Piece[] = [
  box([0, 0.3, 0.18], [1.4, 0.44, 0.4], STALL, 0, 0.45, 1.5),
  ...[-0.7, 0.7].flatMap((x) =>
    [-0.36, 0.36].map((z) => rod([x, 0.06, z], [x, EAVES, z], STALL, 0, 2.2)),
  ),
  ...slope(DEEP),
  ...slope(-DEEP),
  rod([-HALF, RIDGE, 0], [HALF, RIDGE, 0], STALL, 0, 3),
  // The furnace, and the fire that every tether comes from.
  cone([0.42, 0.52, 0.12], [0.42, 0.8, 0.12], [0.2, 0.1], STALL, 0, 1.4),
  lamp([0.42, 0.62, 0.3], 0.075, TETHERS, 0, 3),
  // Weapons on the counter.
  rod([-0.5, 0.52, 0.3], [-0.1, 0.78, 0.2], STALL, 0, 3),
  rod([-0.24, 0.52, 0.3], [0.12, 0.8, 0.2], STALL, 0, 3),
  ring([0, 0.05, 0], 1.1, ...FLAT, STALL, 0, 0.7),
];
const post: Piece[] = [
  cone([0, RIDGE, 0], [0, high - 0.1, 0], [0.075, 0.045], BEAM, 0, 2.4),
  ...[0.4, 0.8, 1.2, 1.6].map((y) => ring([0, RIDGE + y, 0], 0.08, ...FLAT, BEAM, 0, 2)),
  ball([0, high, 0], 0.1, BEAM, 0, 3),
  // The scale behind the needle: inside of it a merchant makes a living.
  ...[-2, -1, 0, 1, 2].map((i) => {
    const a = (i * SCALES.tilt) / 2;
    const at = (r: number): Point => [Math.sin(a) * r, high + Math.cos(a) * r, 0];
    return rod(at(0.62), at(i % 2 ? 0.7 : 0.76), BEAM, 0, 4);
  }),
];
const beam: Piece[] = [
  ...[-1, 1].map((side) =>
    cone([0, high, 0], [side * arm, high, 0], [0.065, 0.025], BEAM, BONES.beam, 3),
  ),
  ...[-1, 1].map((side) =>
    ring([side * arm, high, 0], 0.06, [1, 0, 0], [0, 1, 0], BEAM, BONES.beam, 3),
  ),
  // The needle.
  rod([0, high, 0.02], [0, high + 0.56, 0.02], BEAM, BONES.beam, 5),
];

/** One fighter. The two sides differ in outline, as light has only one colour here. */
const fighter = (
  [x, z]: readonly [number, number],
  tall: number,
  side: -1 | 1,
  bone: number,
): Piece[] => {
  const y = SCALES.floor + 0.02;
  const at = (dx: number, dy: number, dz = 0): Point => [
    x + dx * tall,
    y + dy * tall,
    z + dz * tall,
  ];
  const body = [
    cone(at(0, 0), at(0, 0.62), [0.2 * tall, 0.1 * tall], SIDES, bone, 1.6),
    ring(at(0, 0), 0.2 * tall, ...FLAT, SIDES, bone, 2),
    ball(at(0, 0.74), 0.1 * tall, SIDES, bone, 2.4),
  ];
  const head =
    side > 0
      ? // Wide hats on one side.
        [
          cone(at(0, 0.8), at(0, 0.97), [0.26 * tall, 0.01], SIDES, bone, 2),
          ring(at(0, 0.8), 0.26 * tall, ...FLAT, SIDES, bone, 3),
        ]
      : // Horns on the other.
        [-1, 1].flatMap((s) =>
          wire([at(s * 0.07, 0.8), at(s * 0.17, 0.9), at(s * 0.15, 1.06)], SIDES, bone, 4),
        );
  return [...body, ...head];
};

const camp = (side: -1 | 1): Piece[] => {
  const first = side < 0 ? BONES.left : BONES.right;
  const [plate, people, arms, chain] = [first, first + 1, first + 2, first + 3] as const;
  const x = side * arm;
  const at = (dx: number, y: number, z = 0): Point => [x + dx, y, z];
  const y = SCALES.floor;
  // They face each other. The captain stands in front.
  const spots = [
    { at: [x - side * 0.16, 0.22], tall: 1.16 },
    { at: [x + side * 0.3, 0.1], tall: 0.92 },
    { at: [x + side * 0.06, -0.34], tall: 0.92 },
  ] as const;
  const grips = spots.map(({ at: [px, pz], tall }): [grip: Point, tip: Point] => {
    const grip: Point = [px - side * 0.2 * tall, y + 0.42 * tall, pz + 0.1];
    return [grip, [grip[0] - side * 0.2 * tall, grip[1] + 0.62 * tall, pz + 0.12]];
  });
  const from: Point = [0.42, 0.72, 0.2];
  return [
    ring(at(0, y), pan, ...FLAT, SIDES, plate, 3.4),
    ring(at(0, y - 0.07), pan * 0.86, ...FLAT, SIDES, plate, 1.6),
    sheet(at(0, y - 0.02), [pan * 0.68, 0, 0], [0, 0, pan * 0.68], [0, 1, 0], SIDES, plate, 0.7),
    ...[0.5, 2.6, 4.7].map((a) =>
      rod(at(0, high), at(Math.cos(a) * pan, y, Math.sin(a) * pan), SIDES, plate, 1),
    ),
    ...spots.flatMap((spot) => fighter(spot.at, spot.tall, side, people)),
    ...grips.flatMap(([grip, tip]) => [
      rod(grip, tip, SIDES, arms, 6),
      rod(
        [grip[0] - 0.05, grip[1] + 0.07, grip[2]],
        [grip[0] + 0.05, grip[1] + 0.1, grip[2]],
        SIDES,
        arms,
        5,
      ),
    ]),
    // A leased weapon stays on a chain. It hangs a little on its way to the stall.
    ...grips.slice(0, 2).flatMap(([grip]) => {
      const link = (i: number): Point => {
        const s = i / 18;
        const sag = -0.32 * 4 * s * (1 - s);
        return [0, 1, 2].map(
          (k) => from[k]! + (grip[k]! - from[k]!) * s + (k === 1 ? sag : 0),
        ) as Point;
      };
      return Array.from({ length: 18 }, (_, i) =>
        rod(link(i), link(i + (i % 2 ? 0.95 : 0.7)), TETHERS, chain, i % 2 ? 1.6 : 2.6),
      );
    }),
  ];
};

const pieces = [...stall, ...post, ...beam, ...camp(-1), ...camp(1)];

export const scales: Form = {
  size: { tall: 4.6, wide: 4.8 },
  parts: PARTS,
  motion: "weigh",
  warm: "tethers",
  knob: {
    label: "War balance",
    stops: ["Market collapse", "Crimson leads", "Level", "Jade leads", "Market collapse"],
    rest: 2,
  },
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
