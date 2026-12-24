import type { Random } from "../random";
import { STATUE } from "./motion";
import { dial, fill, lamp, ring, rod, type Piece } from "./pieces";
import { BONES_PER_PART, type Form } from "./types";

/**
 * A walking person on a turntable, with the frames before this one fading out behind. For AAA Studio.
 * The body is made of tapered tubes. Rest pose, 1.8 m tall, facing +z.
 */
type Point = [x: number, y: number, z: number];
interface Limb {
  bone: number;
  from: Point;
  to: Point;
  /** Radius at both ends. */
  r: [number, number];
  /** Depth against width, for the flat trunk. */
  flat?: number;
}

/** Order is shared with the shader, which swings each bone around its joint. */
const BONES = { trunk: 0, thigh: 1, shin: 3, arm: 5, forearm: 7 };

const pair = (make: (side: 1 | -1, i: 0 | 1) => Limb[]) => [...make(1, 0), ...make(-1, 1)];

const LIMBS: Limb[] = [
  // Head, neck, shoulder line, chest, waist, hips.
  { bone: BONES.trunk, from: [0, 1.63, 0.012], to: [0, 1.71, 0.004], r: [0.078, 0.09], flat: 1.16 },
  { bone: BONES.trunk, from: [0, 1.44, 0], to: [0, 1.6, 0.004], r: [0.066, 0.05] },
  { bone: BONES.trunk, from: [-0.155, 1.405, 0], to: [0.155, 1.405, 0], r: [0.064, 0.064] },
  { bone: BONES.trunk, from: [0, 1.17, 0], to: [0, 1.36, 0], r: [0.126, 0.168], flat: 0.62 },
  { bone: BONES.trunk, from: [0, 0.98, 0], to: [0, 1.17, 0], r: [0.146, 0.126], flat: 0.68 },
  { bone: BONES.trunk, from: [-0.07, 0.93, 0], to: [0.07, 0.93, 0], r: [0.092, 0.092] },
  ...pair((side, i) => [
    {
      bone: BONES.thigh + i,
      from: [side * 0.092, 0.92, 0],
      to: [side * 0.098, 0.5, 0],
      r: [0.088, 0.058],
    },
    {
      bone: BONES.shin + i,
      from: [side * 0.098, 0.5, 0],
      to: [side * 0.098, 0.08, 0],
      r: [0.06, 0.036],
    },
    {
      bone: BONES.shin + i,
      from: [side * 0.098, 0.045, -0.05],
      to: [side * 0.108, 0.035, 0.17],
      r: [0.042, 0.034],
    },
    {
      bone: BONES.arm + i,
      from: [side * 0.19, 1.4, 0],
      to: [side * 0.225, 1.13, 0],
      r: [0.056, 0.04],
    },
    {
      bone: BONES.forearm + i,
      from: [side * 0.225, 1.13, 0],
      to: [side * 0.235, 0.8, 0.02],
      r: [0.042, 0.024],
    },
  ]),
];

const length = ({ from, to }: Limb) =>
  Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
const area = (l: Limb) => (length(l) + l.r[0] + l.r[1]) * (l.r[0] + l.r[1]);

/** Unit directions of a limb: along it, and the two across. `depth` is the one that `flat` squashes. */
const FRAMES = LIMBS.map((limb) => {
  const long = length(limb);
  const along = [0, 1, 2].map((k) => (limb.to[k]! - limb.from[k]!) / long);
  if (Math.abs(along[0]!) > 0.7) return { long, along, side: [0, 1, 0], depth: [0, 0, 1] };
  if (Math.abs(along[2]!) > 0.7) return { long, along, side: [1, 0, 0], depth: [0, 1, 0] };
  return { long, along, side: [1, 0, 0], depth: [0, 0, 1] };
});

/**
 * Skin buried in another limb would shine through as a seam. Plain numbers and no arrays: this runs
 * a million times while the page opens.
 */
function buried(x: number, y: number, z: number, own: number): boolean {
  for (let j = 0; j < LIMBS.length; j++) {
    if (j === own) continue;
    const { from, r, flat = 1 } = LIMBS[j]!;
    const { along, depth, long } = FRAMES[j]!;
    const dx = x - from[0];
    const dy = y - from[1];
    const dz = z - from[2];
    const s = Math.min(long, Math.max(0, dx * along[0]! + dy * along[1]! + dz * along[2]!));
    const ox = dx - along[0]! * s;
    const oy = (dy - along[1]! * s) / (depth[1] ? flat : 1);
    const oz = (dz - along[2]! * s) / (depth[2] ? flat : 1);
    const reach = (r[0] + ((r[1] - r[0]) * s) / long) * 0.97;
    if (ox * ox + oy * oy + oz * oz < reach * reach) return true;
  }
  return false;
}

function skin(random: Random, rest: Float32Array, facing: Int8Array, part: number): void {
  const areas = LIMBS.map(area);
  const total = areas.reduce((sum, v) => sum + v, 0);
  const p = [0, 0, 0];
  const n = [0, 0, 0];
  for (let i = 0; i < rest.length / 3;) {
    let left = random() * total;
    let j = 0;
    while (j < LIMBS.length - 1 && (left -= areas[j]!) > 0) j++;
    const { from, r, flat = 1, bone } = LIMBS[j]!;
    const { long, along, side, depth } = FRAMES[j]!;

    // Past either end the tube closes with a round cap.
    const s = random() * (long + r[0] + r[1]) - r[0];
    const on = Math.min(long, Math.max(0, s));
    const radius = r[0] + ((r[1] - r[0]) * on) / long;
    const over = (s - on) / radius;
    const wide = Math.sqrt(Math.max(0, 1 - over * over));
    const a = random() * Math.PI * 2;
    const c = Math.cos(a) * wide;
    const d = Math.sin(a) * wide;
    for (let k = 0; k < 3; k++) {
      n[k] = side[k]! * c + depth[k]! * d + along[k]! * over;
      p[k] = from[k]! + along[k]! * on + n[k]! * radius * (depth[k] ? flat : 1);
    }
    if (buried(p[0]!, p[1]!, p[2]!, j)) continue;
    // Leaning limbs make directions a little too long, and a byte above 127 would flip its sign.
    const size = Math.sqrt(n[0]! * n[0]! + n[1]! * n[1]! + n[2]! * n[2]!);
    for (let k = 0; k < 3; k++) {
      rest[i * 3 + k] = p[k]! * STATUE;
      facing[i * 4 + k] = Math.round((n[k]! / size) * 127);
    }
    facing[i * 4 + 3] = bone + part * BONES_PER_PART;
    i++;
  }
}

const PARTS = ["body", "bones", "trail", "table"] as const;
const [BODY, SKELETON, TRAIL, TABLE] = [0, 1, 2, 3];

/** The lines an animator sees: bones from joint to joint, and a round mark on every joint. */
function skeleton(part: number): Piece[] {
  const at = ([x, y, z]: Point): Point => [x * STATUE, y * STATUE, z * STATUE];
  const line = (bone: number, from: Point, to: Point) => rod(at(from), at(to), part, bone, 1.5);
  const joint = (bone: number, p: Point, size = 0.021) =>
    lamp(at(p), size * STATUE, part, bone, 1.6);
  const { trunk, thigh, shin, arm, forearm } = BONES;
  return [
    line(trunk, [0, 0.94, 0], [0, 1.66, 0]),
    line(trunk, [-0.19, 1.4, 0], [0.19, 1.4, 0]),
    line(trunk, [-0.095, 0.92, 0], [0.095, 0.92, 0]),
    joint(trunk, [0, 0.94, 0]),
    joint(trunk, [0, 1.17, 0], 0.016),
    joint(trunk, [0, 1.4, 0]),
    joint(trunk, [0, 1.66, 0]),
    ...[1, -1].flatMap((side, i) => {
      const [hip, knee, ankle, toe]: Point[] = [
        [side * 0.095, 0.92, 0],
        [side * 0.098, 0.5, 0],
        [side * 0.098, 0.08, 0],
        [side * 0.106, 0.035, 0.15],
      ];
      const [shoulder, elbow, wrist]: Point[] = [
        [side * 0.19, 1.4, 0],
        [side * 0.225, 1.13, 0],
        [side * 0.235, 0.82, 0.018],
      ];
      return [
        line(thigh + i, hip!, knee!),
        line(shin + i, knee!, ankle!),
        line(shin + i, ankle!, toe!),
        line(arm + i, shoulder!, elbow!),
        line(forearm + i, elbow!, wrist!),
        joint(thigh + i, hip!),
        joint(shin + i, knee!),
        joint(shin + i, ankle!, 0.016),
        joint(arm + i, shoulder!),
        joint(forearm + i, elbow!),
        joint(forearm + i, wrist!, 0.016),
      ];
    }),
  ];
}

const FLAT: [Point, Point] = [
  [1, 0, 0],
  [0, 0, 1],
];
const table: Piece[] = [
  ring([0, 0.05, 0], 2.2, ...FLAT, TABLE, 0, 1.8),
  ring([0, 0.05, 0], 2.08, ...FLAT, TABLE),
  ring([0, 0.05, 0], 1.7, ...FLAT, TABLE, 0, 0.6),
  ...dial(0.05, 2.08, 96, TABLE),
];

/** Shares of the dots, in the order they are laid out. The trail is five people, so it gets many. */
const SHARES: [number, (random: Random, rest: Float32Array, facing: Int8Array) => void][] = [
  [0.45, (...to) => skin(...to, BODY)],
  [0.09, (...to) => fill(skeleton(SKELETON), ...to)],
  [0.13, (...to) => skin(...to, TRAIL)],
  [0.22, (...to) => fill(skeleton(TRAIL), ...to)],
  [0.11, (...to) => fill(table, ...to)],
];

function sample(random: Random, rest: Float32Array, facing: Int8Array): void {
  const count = rest.length / 3;
  let from = 0;
  let share = 0;
  for (const [part, put] of SHARES) {
    const to = Math.round((share += part) * count);
    put(random, rest.subarray(from * 3, to * 3), facing.subarray(from * 4, to * 4));
    from = to;
  }
}

export const walker: Form = {
  size: { tall: 5.2, wide: 4.7 },
  parts: PARTS,
  motion: "walk",
  knob: { label: "Frame", stops: Array.from({ length: 24 }, (_, i) => String(i + 1)), plays: 3 },
  moves: true,
  sample,
};
