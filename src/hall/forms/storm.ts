import { dial, fill, lamp, type Piece, type Point, ring, rod } from "./pieces";
import { cone, type Cross, type Grip, steel } from "./steel";
import type { Form } from "./types";

/** Three weapons planted around a seal, and the lightning that comes down on it. For Against Heaven. */
const PARTS = ["weapons", "seal", "bolt"] as const;
const [WEAPONS, SEAL, BOLT] = [0, 1, 2];

const FLAT: [Point, Point] = [
  [1, 0, 0],
  [0, 0, 1],
];
/** A weapon stands with its flat side to the visitor. `along` runs up it, from the point in the ground. */
const planted = (x: number, z: number, lean: number): Grip => ({
  root: [x, 0.08, z],
  along: [Math.sin(lean), Math.cos(lean), 0],
  across: [Math.cos(lean), -Math.sin(lean), 0],
});
const on = ({ root, along, across }: Grip, s: number, t = 0): Point => [
  root[0] + along[0] * s + across[0] * t,
  root[1] + along[1] * s + across[1] * t,
  root[2] + along[2] * s + across[2] * t,
];
/** Shaft, guard and pommel of a sword that ends at `top`. */
const hilt = (grip: Grip, from: number, top: number, guard: number): Piece[] => [
  cone(on(grip, from), on(grip, top), [0.05, 0.045], WEAPONS, 0, 1.6),
  rod(on(grip, from, -guard), on(grip, from, guard), WEAPONS, 0, 4),
  rod(on(grip, from + 0.05, -guard * 0.8), on(grip, from + 0.05, guard * 0.8), WEAPONS, 0, 2),
  lamp(on(grip, top), 0.08, WEAPONS, 0, 1.5),
];

const SWORD: Cross[] = [
  [0, -0.01, 0.01],
  [0.4, -0.15, 0.15],
  [2.35, -0.21, 0.21],
];
const GREAT: Cross[] = [
  [0, -0.32, -0.28],
  [0.6, -0.36, 0.3],
  [2.5, -0.3, 0.38],
  [2.75, -0.12, 0.16],
];
const HEAD: Cross[] = [
  [0, -0.06, 0.06],
  [0.35, -0.29, 0.29],
  [1.25, -0.01, 0.01],
];
const sword = planted(-1.45, 0.45, -0.17);
const great = planted(-0.62, -0.95, -0.05);
const spear = planted(1.35, -0.2, 0.15);
const weapons: Piece[] = [
  ...steel(SWORD, sword, WEAPONS, 0, 1.2),
  ...hilt(sword, 2.35, 3.05, 0.32),
  ...steel(GREAT, great, WEAPONS),
  ...hilt(great, 2.75, 3.75, 0.24),
  cone(on(spear, 0), on(spear, 3.35), [0.04, 0.045], WEAPONS, 0, 1.6),
  ...steel(HEAD, { ...spear, root: on(spear, 3.35) }, WEAPONS, 0, 1.3),
  // Thorns below the head, in pairs.
  ...[2.5, 2.8, 3.1].flatMap((s) =>
    [1, -1].map((side) => rod(on(spear, s), on(spear, s + 0.28, side * 0.3), WEAPONS, 0, 2.6)),
  ),
];

const seal: Piece[] = [
  ring([0, 0.05, 0], 2.25, ...FLAT, SEAL, 0, 2),
  ring([0, 0.05, 0], 2.12, ...FLAT, SEAL, 0, 1),
  ring([0, 0.05, 0], 0.95, ...FLAT, SEAL, 0, 1.6),
  ring([0, 0.05, 0], 0.5, ...FLAT, SEAL, 0, 1),
  ...dial(0.05, 2.12, 72, SEAL),
  // Two triangles inside the ring make a star of six.
  ...Array.from({ length: 6 }, (_, i) => {
    const at = (k: number): Point => {
      const a = (k / 6) * Math.PI * 2;
      return [Math.cos(a) * 2.12, 0.05, Math.sin(a) * 2.12];
    };
    return rod(at(i), at(i + 2), SEAL, 0, 0.8);
  }),
];

/** Corners of the lightning from the clouds to the ground, and of the arms that leave it. */
const TRUNK: Point[] = [
  [0.62, 5.15, -0.1],
  [0.36, 4.5, 0.08],
  [0.66, 3.95, 0],
  [0.2, 3.1, -0.06],
  [0.5, 2.6, 0.1],
  [0.1, 1.75, 0.02],
  [0.34, 1.2, -0.05],
  [0, 0.08, 0],
];
const ARMS: Point[][] = [
  [TRUNK[2]!, [1.0, 3.5, 0.2], [0.94, 3.1, 0.3], [1.22, 2.6, 0.42]],
  [TRUNK[1]!, [-0.1, 4.2, 0.1], [-0.06, 3.85, 0.2], [-0.45, 3.45, 0.25]],
  [TRUNK[5]!, [-0.16, 1.4, 0.4], [-0.12, 1.05, 0.55]],
];
/** Three strands that wander around one line look thicker the nearer they are. */
const strands = (line: Point[], bright: number): Piece[] =>
  [-1, 0, 1].flatMap((k) =>
    line.slice(1).map((to, i) => {
      const off = (p: Point): Point => [p[0] + k * 0.016, p[1], p[2] + k * 0.016];
      return rod(off(line[i]!), off(to), BOLT, 0, bright);
    }),
  );
const bolt: Piece[] = [
  ...strands(TRUNK, 4),
  ...ARMS.flatMap((arm) => strands(arm, 1.5)),
  lamp([0, 0.16, 0], 0.13, BOLT, 0, 3),
  ...Array.from({ length: 9 }, (_, i) => {
    const a = i * 2.4;
    const r = 0.45 + 0.3 * (i % 3);
    return rod([0, 0.12, 0], [Math.cos(a) * r, 0.12 + 0.22 * (i % 4), Math.sin(a) * r], BOLT);
  }),
];
const pieces = [...weapons, ...seal, ...bolt];

export const storm: Form = {
  size: { tall: 5.25, wide: 4.9 },
  parts: PARTS,
  motion: "sway",
  warm: "seal",
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
