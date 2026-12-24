import { BONES, BURNS, FAN, placeOf } from "./burns";
import { ball, fill, lamp, type Piece, type Point, ring, rod, sheet } from "./pieces";
import { cone, steel } from "./steel";
import type { Form } from "./types";

/**
 * A thief with seven memories over his head, and his old master with a lantern. For Memory Thief. A
 * visitor burns one after the other, see app/burn.ts, and each takes something along.
 */
const PARTS = ["thief", "memories", "blade", "master"] as const;
const [THIEF, MEMORIES, BLADE, MASTER] = [0, 1, 2, 3];

const FLAT: [Point, Point] = [
  [1, 0, 0],
  [0, 0, 1],
];
type Local = readonly [x: number, y: number];
const loop = (x: number, y: number, r: number, from = 0, to = 1, steps = 14): Local[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = (from + ((to - from) * i) / steps) * Math.PI * 2;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r];
  });
const wave = (y: number, wide: number): Local[] =>
  Array.from({ length: 9 }, (_, i) => [(i / 4 - 1) * wide, y + 0.035 * Math.sin(i * 1.6)]);

/** From left to right, each with its sign. Half a card is 1 wide, and 1 is also a fifth of a metre. */
const CARDS: readonly { name: string; lines: Local[][] }[] = [
  {
    name: "Moonlit Pond",
    lines: [loop(0, 0.45, 0.3), wave(-0.15, 0.6), wave(-0.42, 0.42), wave(-0.68, 0.24)],
  },
  {
    name: "Lantern Night",
    lines: [
      [
        [0, 0.9],
        [0, 0.5],
      ],
      [
        [-0.3, 0.5],
        [0.3, 0.5],
        [0.42, 0.1],
        [0.3, -0.35],
        [-0.3, -0.35],
        [-0.42, 0.1],
        [-0.3, 0.5],
      ],
      [
        [0, -0.35],
        [0, -0.8],
      ],
    ],
  },
  {
    name: "Flash Cut",
    lines: [
      [
        [-0.6, -0.75],
        [0.6, 0.8],
      ],
      [
        [-0.45, -0.85],
        [0.6, 0.8],
      ],
    ],
  },
  {
    name: "Mountain Dusk",
    lines: [
      [
        [-0.75, -0.5],
        [-0.15, 0.3],
        [0.12, -0.05],
        [0.32, 0.15],
        [0.75, -0.5],
        [-0.75, -0.5],
      ],
      loop(0.36, 0.6, 0.2),
    ],
  },
  {
    name: "Crescent Moon",
    lines: [loop(-0.05, 0, 0.58, 0.14, 0.86), loop(0.22, 0, 0.45, 0.2, 0.8)],
  },
  {
    name: "Sword Oath",
    lines: [
      loop(0, 0.2, 0.36),
      [
        [-0.2, -0.1],
        [0.38, -0.85],
      ],
      [
        [0.2, -0.1],
        [-0.38, -0.85],
      ],
    ],
  },
  {
    name: "Master's Name",
    lines: [
      [
        [-0.45, 0.75],
        [0.45, 0.75],
        [0.45, -0.75],
        [-0.45, -0.75],
        [-0.45, 0.75],
      ],
      [
        [-0.22, 0.4],
        [0.22, 0.4],
      ],
      [
        [0, 0.4],
        [0, -0.45],
      ],
      [
        [-0.22, -0.02],
        [0.22, -0.02],
      ],
    ],
  },
];
const [WIDE, TALL, SIGN] = [0.21, 0.31, 0.17];

const cards = CARDS.flatMap(({ name, lines }, i): Piece[] => {
  const a = (i - (CARDS.length - 1) / 2) * FAN.apart;
  const [x, y, z] = placeOf(i);
  const burns = (BURNS as readonly string[]).indexOf(name);
  const bone = burns < 0 ? BONES.kept : BONES.first + burns;
  const at = (u: number, v: number, near = 0): Point => [
    x + Math.cos(a) * u + Math.sin(a) * v,
    y - Math.sin(a) * u + Math.cos(a) * v,
    z + near,
  ];
  const edge: Local[] = [
    [-WIDE, -TALL],
    [WIDE, -TALL],
    [WIDE, TALL],
    [-WIDE, TALL],
    [-WIDE, -TALL],
  ];
  const draw = (line: readonly Local[], scale: number, bright: number) =>
    line
      .slice(1)
      .map((to, k) =>
        rod(
          at(line[k]![0] * scale, line[k]![1] * scale, 0.01),
          at(to[0] * scale, to[1] * scale, 0.01),
          MEMORIES,
          bone,
          bright,
        ),
      );
  return [
    ...draw(edge, 1, 5),
    ...lines.flatMap((line) => draw(line, SIGN, 5)),
    sheet(
      [x, y, z],
      [Math.cos(a) * WIDE, -Math.sin(a) * WIDE, 0],
      [Math.sin(a) * TALL, Math.cos(a) * TALL, 0],
      [0, 0, 1],
      MEMORIES,
      bone,
      0.5,
    ),
  ];
});

/** Seen from behind the shoulder of nobody: he waits, low, with the blade back. */
const [TX, TZ] = [-0.42, 0.25];
const t = (x: number, y: number, z = 0): Point => [TX + x, y, TZ + z];
const thief: Piece[] = [
  cone(t(0, 0.1), t(0.02, 1.05), [0.46, 0.22], THIEF),
  cone(t(0.02, 1.05), t(0.06, 1.55), [0.22, 0.3], THIEF),
  cone(t(0.06, 1.55), t(0.07, 1.68), [0.3, 0.1], THIEF),
  cone(t(0.08, 1.74), t(0.08, 2.02), [0.5, 0.02], THIEF, 0, 1.3),
  ring(t(0.08, 1.74), 0.5, ...FLAT, THIEF, 0, 2.4),
  ring(t(0.02, 1.04), 0.235, ...FLAT, THIEF, 0, 2.4),
  ring(t(0, 0.1), 0.46, ...FLAT, THIEF, 0, 1.6),
  cone(t(-0.2, 1.5), t(-0.5, 1.08, 0.18), [0.1, 0.13], THIEF),
  cone(t(0.3, 1.5), t(0.12, 1.12, 0.3), [0.1, 0.12], THIEF),
  // The end of his scarf in the wind.
  ...[0, 1, 2, 3, 4].map((i) =>
    rod(
      t(0.24 + i * 0.13, 1.52 - i * 0.05 + (i % 2) * 0.05, -0.1),
      t(0.37 + i * 0.13, 1.47 - i * 0.05 + ((i + 1) % 2) * 0.05, -0.1),
      THIEF,
      0,
      5,
    ),
  ),
  ...Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * Math.PI * 2;
    return rod(
      t(Math.cos(a) * 0.46, 0.1, Math.sin(a) * 0.46),
      t(0.02 + Math.cos(a) * 0.22, 1.04, Math.sin(a) * 0.22),
      THIEF,
      0,
      0.6,
    );
  }),
];

const angle = (164 * Math.PI) / 180;
const along: Point = [Math.cos(angle), Math.sin(angle), 0];
const across: Point = [-along[1], along[0], 0];
const blade: Piece[] = [
  ...steel(
    [
      [0, -0.05, 0.05],
      [0.9, -0.02, 0.07],
      [1.25, 0.05, 0.09],
      [1.42, 0.13, 0.14],
    ],
    { root: t(-0.5, 1.06, 0.24), along, across },
    BLADE,
    BONES.blade,
    2.6,
  ),
  rod(t(-0.5, 1.06, 0.24), t(-0.24, 0.985, 0.24), BLADE, BONES.blade, 7),
  rod(t(-0.52, 0.94, 0.24), t(-0.48, 1.18, 0.24), BLADE, BONES.blade, 7),
];

const [MX, MZ] = [1.32, -0.45];
const m = (x: number, y: number, z = 0): Point => [MX + x, y, MZ + z];
const master: Piece[] = [
  cone(m(0, 0.1), m(0, 1.5), [0.42, 0.24], MASTER, BONES.master),
  cone(m(0, 1.5), m(0, 1.72), [0.24, 0.12], MASTER, BONES.master),
  // A hood, and a long beard under it.
  cone(m(0, 1.66), m(-0.02, 2.06), [0.2, 0.05], MASTER, BONES.master, 1.4),
  ball(m(-0.05, 1.82, 0.08), 0.11, MASTER, BONES.master, 1.6),
  ...[-0.05, 0, 0.05].map((x) =>
    rod(m(x - 0.06, 1.72, 0.17), m(x * 0.4 - 0.06, 1.34, 0.25), MASTER, BONES.master, 3),
  ),
  cone(m(-0.2, 1.5), m(-0.44, 1.2, 0.14), [0.1, 0.16], MASTER, BONES.master),
  ring(m(0, 0.1), 0.42, ...FLAT, MASTER, BONES.master, 1.8),
  ...Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    return rod(
      m(Math.cos(a) * 0.42, 0.1, Math.sin(a) * 0.42),
      m(Math.cos(a) * 0.25, 1.46, Math.sin(a) * 0.25),
      MASTER,
      BONES.master,
      0.7,
    );
  }),
  // His staff, with the lantern that hangs from it.
  rod(m(-0.5, 0.06, 0.16), m(-0.5, 2.2, 0.16), MASTER, BONES.master, 4),
  rod(m(-0.5, 2.2, 0.16), m(-0.68, 2.26, 0.16), MASTER, BONES.master, 4),
  rod(m(-0.68, 2.26, 0.16), m(-0.68, 2.12, 0.16), MASTER, BONES.master, 3),
  lamp(m(-0.68, 2.02, 0.16), 0.085, MEMORIES, BONES.master, 4),
];

/** The round floor they stand on, one brush stroke that does not quite close. */
const ground: Piece[] = [
  ...Array.from({ length: 44 }, (_, i) => {
    const at = (k: number): Point => {
      const a = 0.5 + (k / 44) * Math.PI * 1.86;
      return [Math.cos(a) * 2.15, 0.05, Math.sin(a) * 2.15];
    };
    return rod(at(i), at(i + 1), THIEF, 0, 0.6 + 1.6 * Math.sin((i / 44) * Math.PI));
  }),
  ring([0, 0.05, 0], 1.72, ...FLAT, THIEF, 0, 0.5),
];
const pieces = [...cards, ...thief, ...blade, ...master, ...ground];

export const memories: Form = {
  size: { tall: 4.75, wide: 4.6 },
  parts: PARTS,
  motion: "forget",
  warm: "memories",
  burns: true,
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
