import * as THREE from "three";
import { list, type Uniforms } from "./uniforms";
import { MAX_NODES } from "./shaders";

/** The two rings of the rig over the basin: how far out their dots shine, and how high they hang. */
const RINGS = [
  { out: 1.87, y: 7.68 },
  { out: 3.6, y: 7.58 },
] as const;
/** From here outward a shape hangs closer to the outer ring. */
const BETWEEN = (RINGS[0].out + RINGS[1].out) / 2;
/** Each shape is lit from three places on its ring, this many metres apart. */
const APART = 0.62;

/** Metres from the middle of a hand to its edge. The closer to the lamp, the more it hides. */
export const HAND = 0.24;
/** Seconds for a hand to take the light away, and for the light to be back. */
const COVERS = 0.07;
const CLEARS = 0.3;
/** How fast it follows the pointer: nearly at once. */
const FOLLOWS = 26;
/** Beyond this share of the way it would be in front of the shape, which has other plans for a hand. */
const SHAPE = [0.84, 0.94] as const;

/** Where a lamp stands, straight above a shape that hangs here, or to its side: -1, 0 or 1. */
export function lampOver(aim: { x: number; z: number }, side: number, to: THREE.Vector3) {
  const ring = RINGS[Math.hypot(aim.x, aim.z) < BETWEEN ? 0 : 1];
  const a = Math.atan2(aim.x, aim.z) + (side * APART) / ring.out;
  return to.set(Math.sin(a) * ring.out, ring.y, Math.cos(a) * ring.out);
}

/** The same for shaders. */
export const LAMP_GLSL = /* glsl */ `
vec3 lampOver(vec3 aim, float side) {
  float outer = step(${BETWEEN.toFixed(3)}, length(aim.xz));
  float r = mix(${RINGS[0].out.toFixed(2)}, ${RINGS[1].out.toFixed(2)}, outer);
  float a = atan(aim.x, aim.z) + side * ${APART.toFixed(2)} / r;
  return vec3(sin(a) * r, mix(${RINGS[0].y.toFixed(2)}, ${RINGS[1].y.toFixed(2)}, outer), cos(a) * r);
}`;

/**
 * `passes`: the share of the way from a to b at which the line of sight is closest, and how far to the
 * side it is there. `shaded`: the share of its light that a hand takes from place p on shape k, which
 * hangs at c.
 */
export const SHADE_GLSL = /* glsl */ `
${LAMP_GLSL}
const float HAND = ${HAND.toFixed(2)};
uniform float uShade[${MAX_NODES}];
uniform vec3 uHandAt, uHandWay;
float passes(vec3 a, vec3 b, out vec3 beside) {
  vec3 way = b - a, r = a - uHandAt, over = normalize(cross(way, uHandWay));
  beside = -over * dot(r, over);
  float q = dot(way, uHandWay);
  return (q * dot(uHandWay, r) - dot(way, r)) / max(dot(way, way) - q * q, 1e-5);
}
float shaded(int k, vec3 c, vec3 p) {
  if (uShade[k] <= 0.) return 0.;
  float dark = 0.;
  for (int j = -1; j <= 1; j++) {
    vec3 beside;
    float t = passes(lampOver(c, float(j)), p, beside);
    dark += smoothstep(HAND * 1.3, HAND * .7, length(beside)) * smoothstep(0., .02, t) * smoothstep(1., .97, t);
  }
  return dark / 3. * uShade[k];
}`;

/** How a line of sight passes the light between a lamp and what it shines on. */
export interface Crossing {
  /** The share of the way from the lamp, 0 to 1. */
  along: number;
  /** Metres between the two where they are closest. */
  gap: number;
}

const way = new THREE.Vector3();
const apart = new THREE.Vector3();

/** Puts the place on the line of sight into `at`. */
export function crossing(
  sight: THREE.Ray,
  lamp: THREE.Vector3,
  end: THREE.Vector3,
  at: THREE.Vector3,
): Crossing {
  way.subVectors(end, lamp);
  apart.subVectors(lamp, sight.origin);
  const long = way.lengthSq();
  const b = way.dot(sight.direction);
  const c = way.dot(apart);
  const f = sight.direction.dot(apart);
  // Nobody can look exactly along a beam for long. Then every place is as good as another.
  const along = THREE.MathUtils.clamp((b * f - c) / Math.max(long - b * b, 1e-6), 0, 1);
  sight.at(Math.max(0, b * along + f), at);
  return { along, gap: at.distanceTo(apart.copy(lamp).addScaledVector(way, along)) };
}

/**
 * The shapes are only light. Where the visitor holds a hand into a beam, there is a shadow in it, and
 * the part of the shape behind it loses its hold. The hand is a line of sight: whatever lies under the
 * pointer is hidden, near or far.
 */
export class Shade {
  private readonly lamp = new THREE.Vector3();
  private readonly end = new THREE.Vector3();
  private readonly at = new THREE.Vector3();

  constructor(private readonly uniforms: Pick<Uniforms, "uShade" | "uHandAt" | "uHandWay">) {}

  /** `aims`: where each beam ends, and how much of its light is on. No `sight`, no hand. */
  step(dt: number, aims: readonly THREE.Vector4[], sight: THREE.Ray | undefined): void {
    const { uShade, uHandAt, uHandWay } = this.uniforms;
    const { lamp, end, at } = this;
    if (sight) {
      const follow = uShade.value.some((w) => w > 0) ? 1 - Math.exp(-dt * FOLLOWS) : 1;
      uHandAt.value.copy(sight.origin);
      uHandWay.value.lerp(sight.direction, follow).normalize();
    }
    uShade.value.forEach((now, i, all) => {
      const aim = aims[i]!;
      let goal = 0;
      if (sight && aim.w > 0) {
        lampOver(aim, 0, lamp);
        const { along, gap } = crossing(sight, lamp, end.set(aim.x, aim.y, aim.z), at);
        // The lamps on both sides are up to this far from the middle one, and the shape is wide.
        if (gap < APART + 2 * HAND) goal = 1 - THREE.MathUtils.smoothstep(along, ...SHAPE);
      }
      const step = goal > now ? dt / COVERS : dt / CLEARS;
      all[i] = now + THREE.MathUtils.clamp(goal - now, -step, step);
    });
  }
}
