import { SPRITE } from "./motion";
import { fill, type Piece, type Point, rod } from "./pieces";
import type { Form } from "./types";

/**
 * A character in three stages: the pose card, the picture of an image model, and true pixels. For the
 * sprite skill. The picture is the CC0 sample of nb3-pixel-character-craft that the skill is tested with,
 * read back by the skill itself, at half its size. Digits are how bright a pixel is, r is the red bag.
 */
const ROWS = `
          3
         3323333
        2434444443
       34444444445543
       244444454r443
      34r44344444444
      344454443433443
     2333438867353433
      23333633784332
       353585688662
       5r4586588473
       367888888783
        35888887884
         368877786
          3678888
         34657774
        33686533
      333548776343
     44445567764443
    3455453488874235
   35455344469983r453
   455455554499844544
  24554455544996r4534
  24554344443864r4435
  355543355444r4344343
  35554343444rrr344443
 24545444443rrrr444443
 2454434544rrrrr444343
 354533453rrrrr4744334
 34434333444rr488343453
 3455434433334798443443
 3444333344437997444365
25666634455448997445465
35566533455448888545453
 43444444554599875453r3
  587333454458899544473
  687333544436663255473
  677422354423333242775
  688833222233333332766
  6887523333333333336r5
  5774633333332233334r3
  36643333333223333346
   44723333332233333
     323333322233333
     223333322233333
     223333322233332
     2333333 2233332
     2333332 2233332
     2233332 2233332
    2323332  233332
    2233222  223332
    2333322  223332
    2333332  222332
    222332   223333
    233332   222322
    222322    2222
    22332     2232
     2332     3676
     47r3    345r86
    47773    3678r87
    46865    367897886
   377775     576789995
   589986      33568883
   478885          333
    5666
`
  .slice(1, -1)
  .split("\n");

const { cell: CELL, foot: FOOT } = SPRITE;
const WIDE = 22;
const PARTS = ["figure", "bag", "card", "grid"] as const;
const [FIGURE, BAG, CARD, GRID] = [0, 1, 2, 3];
/** What the shader pulls into the shape of the pose card, each by itself. */
export const LIMBS = { head: 0, trunk: 1, near: 2, far: 3, left: 4, right: 5 } as const;

/** The limb that a pixel belongs to, seen from its row and column. */
export function limbOf(row: number, column: number): number {
  if (row < 17) return LIMBS.head;
  if (row > 39) {
    if (row < 44 && column < 6) return LIMBS.near;
    if (row < 44 && column > 18) return LIMBS.far;
    return column < 11 ? LIMBS.left : LIMBS.right;
  }
  if (row > 18 && column < 6) return LIMBS.near;
  if (row > 20 && column > 17) return LIMBS.far;
  return LIMBS.trunk;
}

const figure = ROWS.flatMap((line, row): Piece[] =>
  [...line].flatMap((tone, column) => {
    if (tone === " ") return [];
    const bag = tone === "r";
    // A bright pixel looks up into the light and has many dots, a dark one looks ahead and has few.
    const light = bag ? 0.8 : Math.max(0, Number(tone) - 1) / 8;
    const up = -0.1 + 1.1 * light;
    const facing: Point = [0, up, Math.sqrt(1 - up * up)];
    const x = (column - WIDE / 2 + 0.5) * CELL;
    const y = FOOT + (ROWS.length - 1 - row + 0.5) * CELL;
    return {
      weight: 0.22 + 0.9 * light,
      part: bag ? BAG : FIGURE,
      bone: limbOf(row, column),
      put(random, dot) {
        dot.at[0] = x + (random() - 0.5) * CELL * 0.8;
        dot.at[1] = y + (random() - 0.5) * CELL * 0.8;
        dot.at[2] = (random() - 0.5) * 0.05;
        for (let k = 0; k < 3; k++) dot.facing[k] = facing[k]!;
      },
    };
  }),
);

const high = ROWS.length * CELL;
/** Wires count metres, pixels count one each. */
const WIRE = 8;
const line = (from: Point, to: Point, part: number, bright = 1) =>
  rod(from, to, part, 0, WIRE * bright);
const frame = (side: number, low: number, top: number, part: number) =>
  (
    [
      [-side, low, side, low],
      [side, low, side, top],
      [side, top, -side, top],
      [-side, top, -side, low],
    ] as const
  ).map(([x0, y0, x1, y1]) => line([x0, y0, 0], [x1, y1, 0], part, 1.5));
const SIDE = 1.12;
const card = [
  ...frame(SIDE, 0.12, FOOT + high + 0.22, CARD),
  // Where the feet stand, and the middle.
  line([-SIDE, FOOT, 0], [SIDE, FOOT, 0], CARD, 0.9),
  ...Array.from({ length: 12 }, (_, i) =>
    line([0, FOOT + (i * high) / 12, -0.05], [0, FOOT + ((i + 0.5) * high) / 12, -0.05], CARD, 0.6),
  ),
];
/** A ruler on two sides, one mark a pixel. */
const grid = [
  ...Array.from({ length: 37 }, (_, i) => {
    const x = (i - 18) * CELL;
    return line([x, 0.12, 0], [x, i % 4 === 2 ? 0.24 : 0.18, 0], GRID, 1.6);
  }),
  ...Array.from({ length: ROWS.length + 1 }, (_, i) => {
    const y = FOOT + i * CELL;
    return line([-SIDE, y, 0], [-SIDE + (i % 4 ? 0.06 : 0.12), y, 0], GRID, 1.6);
  }),
  ...frame(SIDE, 0.12, FOOT + high + 0.22, GRID).slice(0, 1),
  line([-SIDE, 0.12, 0], [-SIDE, FOOT + high, 0], GRID, 1.5),
];

const pieces = [...figure, ...card, ...grid];

export const sprite: Form = {
  size: { tall: 4.7, wide: 3 },
  parts: PARTS,
  motion: "refine",
  warm: "bag",
  knob: { label: "Stage", stops: ["Pose card", "Drawing", "Pixels"] },
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
