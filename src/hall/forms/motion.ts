import { BONES_PER_PART, MAX_PARTS, MOTIONS } from "./types";

/** A 1.8 m person stands as a 4.9 m statue of light. */
export const STATUE = 2.7;
/** Size of a pixel in the pixel picture, and how high it hangs over the water. Metres. */
export const PIXEL = 0.3;
export const PIXEL_FOOT = 0.25;

const metres = (y: number) => (y * STATUE).toFixed(3);

/** Puts one point of the rest pose into the walk, then stands the figure on the water. */
const WALK_GLSL = /* glsl */ `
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
  if (bone > 2.5 && bone < 4.5) swing(p, n, vec3(0., ${metres(0.5)}, 0.), -.12 - .95 * lift * lift);
  if (bone > .5 && bone < 4.5) swing(p, n, vec3(0., ${metres(0.92)}, 0.), hip + .04);
  if (bone > 6.5) swing(p, n, vec3(0., ${metres(1.13)}, 0.), .42 - .22 * sin(at));
  if (bone > 4.5) swing(p, n, vec3(0., ${metres(1.41)}, 0.), -.40 * sin(at));
  // Highest as the legs pass each other.
  p.y += .12 + ${metres(0.018)} * cos(2. * at);
  // Slowly turning, like a model on a stand.
  yaw(p, n, .7 + time * .16);
}`;

const is = (motion: (typeof MOTIONS)[number]) => `abs(motion - ${MOTIONS.indexOf(motion)}.) < .5`;

/** Moves one dot of a form. Needs `uT` and `h1`. */
export const FORM_GLSL = /* glsl */ `
void yaw(inout vec3 p, inout vec3 n, float angle) {
  float s = sin(angle), c = cos(angle);
  p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s);
  n.xz = vec2(n.x * c + n.z * s, n.z * c - n.x * s);
}
${WALK_GLSL}
vec3 posed(vec3 p, vec4 facing, float motion, out vec3 n, out float part) {
  part = floor((facing.w + .5) / ${BONES_PER_PART}.);
  float bone = facing.w - part * ${BONES_PER_PART}.;
  n = facing.xyz / 127.;
  if (${is("turn")}) {
    // Bone 2 is a table that turns the other way, more slowly.
    yaw(p, n, bone > 1.5 ? uT * -.05 : .5 + uT * .16);
  } else if (${is("sway")}) {
    yaw(p, n, .42 + .2 * sin(uT * .35));
  } else if (${is("walk")}) {
    walk(p, n, bone, uT);
  } else if (${is("assemble")}) {
    if (part > .5) {
      // The picture fills in from the right. The front moves back and forth, so it is never idle.
      vec2 cell = floor(vec2(p.x, p.y - ${PIXEL_FOOT}) / ${PIXEL});
      float h = h1(cell + 3.5), g = h1(cell.yx + 9.5);
      float late = (8. - cell.x) / 16. * .75 + h * .35;
      float loose = smoothstep(0., .25, late - .84 - .34 * sin(uT * .32));
      p += loose * vec3(-.3 - 1.1 * h, (g - .5) * 1.9 + .12 * sin(uT * .9 + h * 20.), (h - .5) * 2.);
    }
    yaw(p, n, .24 + .12 * sin(uT * .3));
  } else {
    // Blocks bob one after another up the path. What stands on top floats on its own.
    p.y += part > .5 ? .13 * sin(uT * 1.7) : .09 * sin(uT * .9 - bone * .6);
    yaw(p, n, .6 + uT * .12);
  }
  return p;
}`;

/** For the uniforms: one number for each part a form can have. */
export const allParts = () => Array.from({ length: MAX_PARTS }, () => 1);
