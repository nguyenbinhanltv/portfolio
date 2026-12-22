/** Simple solids and wires, and a way to spread dots over a pile of them. */
import type { Random } from "../random";
import { BONES_PER_PART } from "./types";

export type Point = [x: number, y: number, z: number];
interface Dot {
  at: Point;
  /** Unit length for skin. All zero for wires, which shine by themselves. */
  facing: Point;
}
export interface Piece {
  /** Its share of the dots. Wires count metres, so equal wires look equally bright. */
  weight: number;
  part: number;
  bone?: number;
  put(random: Random, dot: Dot): void;
}

const add = (a: Point, b: Point, k = 1): Point => [
  a[0] + b[0] * k,
  a[1] + b[1] * k,
  a[2] + b[2] * k,
];
const length = (a: Point) => Math.hypot(...a);

/** How many metres of wire one square metre of skin is worth. */
const SKIN = 9;
/** Half the thickness of a wire in metres. A dot is about 2 cm. */
const WIRE = 0.009;

function glow(random: Random, dot: Dot, x: number, y: number, z: number): void {
  dot.at[0] = x + (random() - 0.5) * 2 * WIRE;
  dot.at[1] = y + (random() - 0.5) * 2 * WIRE;
  dot.at[2] = z + (random() - 0.5) * 2 * WIRE;
  dot.facing.fill(0);
}

export function rod(from: Point, to: Point, part = 0, bone = 0, bright = 1): Piece {
  const way = add(to, from, -1);
  return {
    weight: length(way) * bright,
    part,
    bone,
    put(random, dot) {
      const s = random();
      glow(random, dot, from[0] + way[0] * s, from[1] + way[1] * s, from[2] + way[2] * s);
    },
  };
}

/** A circle in the plane of `u` and `v`, which are one metre long. */
export function ring(
  centre: Point,
  radius: number,
  u: Point,
  v: Point,
  part = 0,
  bone = 0,
  bright = 1,
): Piece {
  return {
    weight: 2 * Math.PI * radius * bright,
    part,
    bone,
    put(random, dot) {
      const a = random() * Math.PI * 2;
      const c = Math.cos(a) * radius;
      const s = Math.sin(a) * radius;
      glow(
        random,
        dot,
        centre[0] + u[0] * c + v[0] * s,
        centre[1] + u[1] * c + v[1] * s,
        centre[2] + u[2] * c + v[2] * s,
      );
    },
  };
}

/** A lamp shines by itself, a ball catches the light of the hall. */
export const lamp = (centre: Point, radius: number, part = 0, bone = 0, bright = 1): Piece => {
  const solid = ball(centre, radius, part, bone, bright);
  return {
    ...solid,
    put(random, dot) {
      solid.put(random, dot);
      dot.facing.fill(0);
    },
  };
};

/** A flat sheet around `centre`. `u` and `v` reach from there to its edges. */
export function sheet(
  centre: Point,
  u: Point,
  v: Point,
  facing: Point,
  part = 0,
  bone = 0,
  bright = 1,
): Piece {
  return {
    weight: 4 * length(u) * length(v) * SKIN * bright,
    part,
    bone,
    put(random, dot) {
      const a = random() * 2 - 1;
      const b = random() * 2 - 1;
      for (let k = 0; k < 3; k++) {
        dot.at[k] = centre[k]! + u[k]! * a + v[k]! * b;
        dot.facing[k] = facing[k]!;
      }
    },
  };
}

export function ball(centre: Point, radius: number, part = 0, bone = 0, bright = 1): Piece {
  return {
    weight: 4 * Math.PI * radius * radius * SKIN * bright,
    part,
    bone,
    put(random, dot) {
      const up = random() * 2 - 1;
      const a = random() * Math.PI * 2;
      const flat = Math.sqrt(1 - up * up);
      dot.facing[0] = Math.cos(a) * flat;
      dot.facing[1] = up;
      dot.facing[2] = Math.sin(a) * flat;
      for (let k = 0; k < 3; k++) dot.at[k] = centre[k]! + dot.facing[k]! * radius;
    },
  };
}

/** A box with bright edges. `edges` is the share of its dots that draw them. */
export function box(
  centre: Point,
  size: Point,
  part = 0,
  bone = 0,
  edges = 0.4,
  bright = 1,
): Piece {
  const [w, h, d] = size;
  const areas = [h * d, w * d, w * h];
  const area = areas[0]! + areas[1]! + areas[2]!;
  return {
    weight: 2 * area * SKIN * bright,
    part,
    bone,
    put(random, dot) {
      if (random() < edges) {
        // One axis runs along the edge, the other two sit at their ends.
        let left = random() * (w + h + d);
        const along = (left -= w) < 0 ? 0 : (left -= h) < 0 ? 1 : 2;
        const end = [0, 0, 0].map((): number => (random() < 0.5 ? -0.5 : 0.5));
        end[along] = random() - 0.5;
        glow(
          random,
          dot,
          centre[0] + end[0]! * w,
          centre[1] + end[1]! * h,
          centre[2] + end[2]! * d,
        );
        return;
      }
      let left = random() * area;
      const across = (left -= areas[0]!) < 0 ? 0 : (left -= areas[1]!) < 0 ? 1 : 2;
      const side = random() < 0.5 ? -1 : 1;
      for (let k = 0; k < 3; k++) {
        dot.facing[k] = k === across ? side : 0;
        dot.at[k] = centre[k]! + (k === across ? side * 0.5 : random() - 0.5) * size[k]!;
      }
    },
  };
}

/** Spreads the dots over the pieces by weight, in random order. */
export function fill(pieces: Piece[], random: Random, rest: Float32Array, facing: Int8Array): void {
  const ends: number[] = [];
  let total = 0;
  for (const piece of pieces) ends.push((total += piece.weight));
  const dot: Dot = { at: [0, 0, 0], facing: [0, 0, 0] };
  for (let i = 0; i < rest.length / 3; i++) {
    const goal = random() * total;
    let low = 0;
    let high = pieces.length - 1;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (ends[middle]! <= goal) low = middle + 1;
      else high = middle;
    }
    const piece = pieces[low]!;
    piece.put(random, dot);
    rest.set(dot.at, i * 3);
    for (let k = 0; k < 3; k++) facing[i * 4 + k] = Math.round(dot.facing[k]! * 127);
    facing[i * 4 + 3] = (piece.bone ?? 0) + piece.part * BONES_PER_PART;
  }
}

/** Marks around a circle, long ones every sixth. Lies flat at height `y`. */
export function dial(y: number, radius: number, marks: number, part = 0, bone = 0): Piece[] {
  return Array.from({ length: marks }, (_, i) => {
    const a = (i / marks) * Math.PI * 2;
    const at = (r: number): Point => [Math.cos(a) * r, y, Math.sin(a) * r];
    return rod(at(radius), at(radius - (i % 6 ? 0.1 : 0.24)), part, bone, 1.4);
  });
}
