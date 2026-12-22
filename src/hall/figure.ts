import type { Random } from "./shapes";

/** A walking person made of tapered tubes, for the Lab. Rest pose, 1.8 m tall, facing +z. */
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

/**
 * Fills `rest` with points on the skin (xyz) and `facing` with their direction and bone, as signed
 * bytes: xyz are 127ths, w is the plain bone number.
 */
export function sampleFigure(random: Random, rest: Float32Array, facing: Int8Array): void {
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
      rest[i * 3 + k] = p[k]!;
      facing[i * 4 + k] = Math.round((n[k]! / size) * 127);
    }
    facing[i * 4 + 3] = bone;
    i++;
  }
}

/** Puts one point of the rest pose into the walk, then stands the figure on the water. */
export const FIGURE_GLSL = /* glsl */ `
// 1.8 m of person as a 4.9 m statue of light, slowly turning like a model on a stand.
const float TALL = 2.7;
void swing(inout vec3 p, inout vec3 n, vec3 joint, float angle) {
  float s = sin(angle), c = cos(angle);
  p -= joint;
  p = vec3(p.x, p.y * c + p.z * s, p.z * c - p.y * s) + joint;
  n = vec3(n.x, n.y * c + n.z * s, n.z * c - n.y * s);
}
void walk(inout vec3 p, inout vec3 n, float bone, float time) {
  float side = p.x < 0. ? -1. : 1.;
  // Left and right are half a stride apart, arms swing against the legs.
  float at = time * 2.1 + (side > 0. ? 0. : 3.14159);
  float hip = .44 * sin(at), lift = max(cos(at), 0.);
  if (bone > 2.5 && bone < 4.5) swing(p, n, vec3(0., .5, 0.), -.12 - .95 * lift * lift);
  if (bone > .5 && bone < 4.5) swing(p, n, vec3(0., .92, 0.), hip + .04);
  if (bone > 6.5) swing(p, n, vec3(0., 1.13, 0.), .42 - .22 * sin(at));
  if (bone > 4.5) swing(p, n, vec3(0., 1.41, 0.), -.40 * sin(at));
  // Highest as the legs pass each other.
  p.y += .018 * cos(2. * at);
  float yaw = .7 + time * .16, s = sin(yaw), c = cos(yaw);
  p = vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s) * TALL;
  n = vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s);
  p.y += .12;
}`;
