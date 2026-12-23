import { dial, fill, lamp, type Piece, type Point, ring, rod } from "./pieces";
import { cone, type Cross, steel } from "./steel";
import type { Form } from "./types";

/** A swordsman under a straw hat, with a fan of five blades at his back. For Soul Stealer. */
const PARTS = ["ronin", "blades", "souls", "pond"] as const;
const [RONIN, BLADES, SOULS, POND] = [0, 1, 2, 3];

const FLAT: [Point, Point] = [
  [1, 0, 0],
  [0, 0, 1],
];
const ronin: Piece[] = [
  cone([0, 0.12, 0], [0, 1.22, 0], [0.62, 0.27], RONIN),
  cone([0, 1.22, 0], [0, 1.78, 0], [0.27, 0.36], RONIN),
  cone([0, 1.78, 0], [0, 1.95, 0], [0.36, 0.13], RONIN),
  cone([0, 2.02, 0], [0, 2.38, 0], [0.66, 0.02], RONIN, 0, 1.3),
  ring([0, 2.02, 0], 0.66, ...FLAT, RONIN, 0, 2),
  ring([0, 1.2, 0], 0.285, ...FLAT, RONIN, 0, 2),
  ring([0, 1.3, 0], 0.29, ...FLAT, RONIN, 0, 1.4),
  ring([0, 0.12, 0], 0.62, ...FLAT, RONIN, 0, 1.4),
  ...[1, -1].map((side) =>
    cone([side * 0.3, 1.74, 0], [side * 0.6, 1.14, 0.16], [0.12, 0.2], RONIN),
  ),
  // The pleats of his robe.
  ...Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const at = (r: number, y: number): Point => [Math.cos(a) * r, y, Math.sin(a) * r];
    return rod(at(0.62, 0.12), at(0.27, 1.2), RONIN, 0, 0.5);
  }),
];

/** Cuts from the root of each blade to its tip. The outer ones bend up. */
const CLEAVER: Cross[] = [
  [0, -0.12, 0.12],
  [0.18, -0.3, 0.32],
  [1.75, -0.36, 0.44],
  [2.2, -0.08, 0.46],
];
const NEEDLE: Cross[] = [
  [0, -0.07, 0.07],
  [0.2, -0.15, 0.15],
  [1.6, -0.12, 0.12],
  [2.15, -0.01, 0.01],
];
const bend = (s: number) => 0.16 * s * s - 0.12 * s;
const SABRE: Cross[] = Array.from({ length: 8 }, (_, i) => {
  const s = (i / 7) * 1.85;
  const wide = i === 7 ? 0.01 : 0.12 + 0.1 * Math.sin((i / 7) * Math.PI * 0.9);
  return [s, bend(s) - wide, bend(s) + wide * 0.7];
});
const FAN: [degrees: number, cuts: Cross[]][] = [
  [0, CLEAVER],
  [36, NEEDLE],
  [-36, NEEDLE],
  [73, SABRE],
  [-73, SABRE],
];
const HUB: Point = [0, 1.75, -0.4];
const fan = FAN.flatMap(([degrees, cuts]) => {
  const a = (degrees * Math.PI) / 180;
  const along: Point = [Math.sin(a), Math.cos(a), 0];
  // Upward on both sides, so left and right mirror each other.
  const up = degrees < 0 ? -1 : 1;
  const across: Point = [-Math.cos(a) * up, Math.sin(a) * up, 0];
  const at = (r: number, t = 0): Point => [
    HUB[0] + along[0] * r + across[0] * t,
    HUB[1] + along[1] * r + across[1] * t,
    HUB[2],
  ];
  return [
    ...steel(cuts, { root: at(0.82), along, across }, BLADES, 0, 1.15),
    rod(at(0.5), at(0.82), BLADES, 0, 3),
    rod(at(0.8, -0.2), at(0.8, 0.2), BLADES, 0, 2.4),
  ];
});

/** Souls climb from the water to the blades in two turns around him. */
const SPAN = 22;
const souls = [0, Math.PI].flatMap((start) => {
  const at = (i: number): Point => {
    const s = i / SPAN;
    const a = start + s * Math.PI * 1.5;
    const r = 1.75 - 0.75 * s;
    return [Math.cos(a) * r, 0.2 + 2.9 * s * s, Math.sin(a) * r];
  };
  return Array.from({ length: SPAN }, (_, i) => [
    rod(at(i), at(i + 1), SOULS, 0, 0.25 + (0.7 * i) / SPAN),
    ...(i % 4 === 2 ? [lamp(at(i), 0.05 + 0.03 * (i / SPAN), SOULS, 0, 2)] : []),
  ]).flat();
});

const pond = [
  ring([0, 0.05, 0], 2.3, ...FLAT, POND, 0, 1.2),
  ring([0, 0.05, 0], 1.7, ...FLAT, POND, 0, 0.7),
  ring([0, 0.05, 0], 0.95, ...FLAT, POND, 0, 0.9),
  ...dial(0.05, 1.7, 48, POND),
];
const pieces = [...ronin, ...fan, ...souls, ...pond];

export const blades: Form = {
  size: { tall: 4.9, wide: 4.9 },
  parts: PARTS,
  motion: "sway",
  warm: "souls",
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
