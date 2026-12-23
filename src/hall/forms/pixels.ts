import type { Random } from "../random";
import { LANTERN, MARKS, type Mark, SIDE } from "./art";
import { PIXEL, PIXEL_FOOT } from "./motion";
import { box, fill, type Piece, rod } from "./pieces";
import { BONES_PER_PART, type Form } from "./types";

const PARTS = ["grid", "outline", "fill", "flame"] as const;
/** Flat colour inside the outline is quieter than the outline itself. */
const BRIGHT: Record<Mark, number> = { ".": 0, "#": 1, o: 0.5, "*": 1 };
/** The shader lets the pixels of the lantern come loose. This bone stays: nobody wants gaps in a drawing. */
const STILL = 3;
const SPARE = 4;
const x = (column: number) => (column - SIDE / 2) * PIXEL;
const y = (row: number) => PIXEL_FOOT + (SIDE - row) * PIXEL;

const size = PIXEL * 0.88;
/** One pixel around the middle. Where it stands is added to each dot. */
const pixel = box([0, 0, 0], [size, size, size], 0, 0, 0.45);
const grid: Piece[] = [];
for (let i = 0; i <= SIDE; i++) {
  const back = -PIXEL * 0.75;
  // The shader knows by the bone which way a line runs.
  grid.push(rod([x(i), y(SIDE), back], [x(i), y(0), back], 0, 1, 0.32));
  grid.push(rod([x(0), y(i), back], [x(SIDE), y(i), back], 0, 2, 0.32));
}
/** In a drawing two colours that touch have to look different. */
const DRAWN = { ...BRIGHT, o: 0.26 };
const lightOf = (art: string, bright = BRIGHT) =>
  [...art].reduce((sum, mark) => sum + bright[mark as Mark], 0);
const GRID = grid.reduce((sum, { weight }) => sum + weight, 0);
/** The parts of all dots that a pixel of the lantern gets, and its grid. */
const WHOLE = lightOf(LANTERN) * pixel.weight + GRID;
const SHARE = pixel.weight / WHOLE;
const LINES = GRID / WHOLE;
/** Few pixels have to stand out from the grid on their own, so a drawing gets more dots for each. */
const DENSER = 2.2;
/** A picture that is nearly full leaves some dots for the grid. */
const MOST = 0.9;
/** The dust that a drawing has no use for lies in a ring on the water, out to this many metres. */
const RING = [1.5, 2.4] as const;
/** After so many looks at pixels that are empty, a dot takes any that is not. */
const TRIES = 40;

/** Random numbers of its own for every dot, so it keeps its place while the picture around it changes. */
function dice(): { roll: Random; pick(dot: number): void } {
  let s = 0;
  return {
    pick: (dot) => void (s = Math.imul(dot + 1, 0x9e3779b1)),
    roll: () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
  };
}

/** A lantern whose loose pixels keep finding their place, or what a visitor drew. For Pixel Kiln. */
export const pixels: Form = {
  size: { tall: 5.1, wide: 4.9 },
  parts: PARTS,
  motion: "assemble",
  warm: "flame",
  knob: { label: "Resolution", stops: ["4 px", "8 px", "16 px"] },
  draws: true,
  sample(random, rest, facing, art) {
    fill(grid, random, rest, facing);
    const marks = [...(art ?? LANTERN)].map((mark) => MARKS.indexOf(mark as Mark));
    const drawn = marks.flatMap((mark, cell) => (mark > 0 ? [cell] : []));
    const bright = art ? DRAWN : BRIGHT;
    const share = Math.min(MOST, SHARE * lightOf(art ?? LANTERN, bright) * (art ? DENSER : 1));
    const { roll, pick } = dice();
    const dot = { at: [0, 0, 0], facing: [0, 0, 0] } as Parameters<Piece["put"]>[1];
    for (let i = 0; i < rest.length / 3; i++) {
      pick(i);
      const lot = roll();
      if (lot >= share) {
        if (art && lot < 1 - LINES) {
          const [near, far] = RING;
          const [way, turn] = [Math.sqrt(near ** 2 + roll() * (far ** 2 - near ** 2)), roll() * 7];
          rest.set([Math.cos(turn) * way, 0.03, Math.sin(turn) * way], i * 3);
          facing.set([0, 0, 0, SPARE], i * 4);
        }
        continue;
      }
      let cell = -1;
      for (let k = 0; k < TRIES && cell < 0; k++) {
        const seen = Math.floor(roll() * marks.length);
        if (roll() < bright[MARKS[marks[seen]!]!]) cell = seen;
      }
      if (cell < 0) cell = drawn[Math.floor(roll() * drawn.length)]!;
      // Not the numbers that led here: there are more of them with every pixel it did not find.
      pick(i + 0x10000000);
      pixel.put(roll, dot);
      rest[i * 3] = dot.at[0] + x((cell % SIDE) + 0.5);
      rest[i * 3 + 1] = dot.at[1] + y(Math.floor(cell / SIDE) + 0.5);
      rest[i * 3 + 2] = dot.at[2];
      for (let k = 0; k < 3; k++) facing[i * 4 + k] = Math.round(dot.facing[k]! * 127);
      facing[i * 4 + 3] = (art ? STILL : 0) + marks[cell]! * BONES_PER_PART;
    }
  },
};
