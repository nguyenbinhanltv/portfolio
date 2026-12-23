import { type Piece, type Point, rod } from "./pieces";

/** One cut across a blade: how far from its root, and where its two edges are to the side. */
export type Cross = [along: number, from: number, to: number];
/** Where a blade starts and which way it goes. Both directions are one metre long. */
export interface Grip {
  root: Point;
  along: Point;
  across: Point;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** A flat blade with a ridge down its middle and bright edges, given by cuts from root to tip. */
export function steel(cuts: Cross[], grip: Grip, part = 0, bone = 0, bright = 1): Piece[] {
  const { root, along, across } = grip;
  const at = (s: number, t: number): Point => [
    root[0] + along[0] * s + across[0] * t,
    root[1] + along[1] * s + across[1] * t,
    root[2] + along[2] * s + across[2] * t,
  ];
  const flat: Point = [
    along[1] * across[2] - along[2] * across[1],
    along[2] * across[0] - along[0] * across[2],
    along[0] * across[1] - along[1] * across[0],
  ];
  return cuts.slice(1).flatMap((end, i): Piece[] => {
    const start = cuts[i]!;
    const wide = [start[2] - start[1], end[2] - end[1]] as const;
    const middle = (c: Cross) => (c[1] + c[2]) / 2;
    return [
      {
        weight: (wide[0] + wide[1]) * (end[0] - start[0]) * 9 * bright,
        part,
        bone,
        put(random, dot) {
          let s = random();
          // As many dots on each metre of width, so a point is no brighter than the rest.
          while (random() * Math.max(...wide) > mix(wide[0], wide[1], s)) s = random();
          const t = random();
          const p = at(
            mix(start[0], end[0], s),
            mix(mix(start[1], end[1], s), mix(start[2], end[2], s), t),
          );
          const side = random() < 0.5 ? -1 : 1;
          const slope = t < 0.5 ? -0.42 : 0.42;
          const size = Math.hypot(1, slope);
          for (let k = 0; k < 3; k++) {
            dot.at[k] = p[k]!;
            dot.facing[k] = (flat[k]! * side + across[k]! * slope) / size;
          }
        },
      },
      rod(at(start[0], start[1]), at(end[0], end[1]), part, bone, 1.6 * bright),
      rod(at(start[0], start[2]), at(end[0], end[2]), part, bone, 1.6 * bright),
      rod(at(start[0], middle(start)), at(end[0], middle(end)), part, bone, 0.5 * bright),
    ];
  });
}

/** A round tube that gets wider or narrower: sleeves, robes, hats and shafts. */
export function cone(
  from: Point,
  to: Point,
  radii: [number, number],
  part = 0,
  bone = 0,
  bright = 1,
): Piece {
  const way: Point = [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
  const long = Math.hypot(...way);
  const [x, y, z] = way.map((v) => v / long) as Point;
  // Any direction across will do. This one never runs along the tube.
  const flat = Math.hypot(x, y) || 1;
  const u: Point = Math.hypot(x, y) > 0.1 ? [y / flat, -x / flat, 0] : [1, 0, 0];
  const v: Point = [y * u[2] - z * u[1], z * u[0] - x * u[2], x * u[1] - y * u[0]];
  const lean = (radii[0] - radii[1]) / long;
  const size = Math.hypot(1, lean);
  return {
    weight: Math.PI * (radii[0] + radii[1]) * long * size * 9 * bright,
    part,
    bone,
    put(random, dot) {
      let s = random();
      while (random() * Math.max(...radii) > mix(radii[0], radii[1], s)) s = random();
      const a = random() * Math.PI * 2;
      const [c, d] = [Math.cos(a), Math.sin(a)];
      const r = mix(radii[0], radii[1], s);
      const axis = [x, y, z];
      for (let k = 0; k < 3; k++) {
        const out = u[k]! * c + v[k]! * d;
        dot.at[k] = from[k]! + way[k]! * s + out * r;
        dot.facing[k] = (out + axis[k]! * lean) / size;
      }
    },
  };
}
