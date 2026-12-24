import { HAND, LASH, SHOULDER } from "./loop";
import { FALLS, NUMBERS, THEIRS } from "./stops";
import { BONES as LOSSES, BURNS } from "./burns";
import { BONES as WEIGHTS, SCALES } from "./weights";
import { BONES_PER_PART, MAX_PARTS, MOTIONS } from "./types";

/** A 1.8 m person stands as a 4.9 m statue of light. */
export const STATUE = 2.7;
/** Size of a pixel in the pixel picture, and how high it hangs over the water. Metres. */
export const PIXEL = 0.3;
export const PIXEL_FOOT = 0.25;

const metres = (y: number) => (y * STATUE).toFixed(3);

/**
 * Puts one point of the rest pose into the walk, then stands the figure on the water. `uGait` is what
 * another way to move adds to each number, see gaits.ts. `uPose` are the two poses that a visitor made,
 * and how much they take the place of the walk, see pose.ts.
 */
const WALK_GLSL = /* glsl */ `
uniform float uGait[16];
uniform float uPose[21];
float bent(float walked, int bone, float key) {
  return mix(walked, mix(uPose[bone], uPose[bone + 9], key), uPose[20]);
}
void swing(inout vec3 p, inout vec3 n, float joint, float angle) {
  float s = sin(angle), c = cos(angle);
  p.y -= joint;
  p.yz = vec2(p.y * c + p.z * s + joint, p.z * c - p.y * s);
  n.yz = vec2(n.y * c + n.z * s, n.z * c - n.y * s);
}
void walk(inout vec3 p, inout vec3 n, float bone, float at) {
  float side = p.x < 0. ? -1. : 1., key = .5 - .5 * cos(at);
  int i = side > 0. ? 0 : 1;
  // Highest as the legs pass each other.
  float high = uGait[10] + .12 + (uGait[11] + ${metres(0.018)}) * cos(2. * at) + uGait[12] * sin(2. * at);
  // Left and right are half a stride apart, arms swing against the legs.
  at += side > 0. ? 0. : 3.14159;
  float go = sin(at), lift = max(cos(at), 0.);
  lift *= lift;
  if (bone > 2.5 && bone < 4.5) swing(p, n, ${metres(0.5)}, bent(uGait[0] - .12 + (uGait[1] - .95) * lift, 3 + i, key));
  if (bone > .5 && bone < 4.5) swing(p, n, ${metres(0.92)}, bent(uGait[2] + .04 + (uGait[3] + .44) * go + uGait[4] * lift, 1 + i, key));
  if (bone > 6.5) swing(p, n, ${metres(1.13)}, bent(uGait[5] + .42 + (uGait[6] - .22) * go, 7 + i, key));
  if (bone > 4.5) swing(p, n, ${metres(1.41)}, bent(uGait[7] + (uGait[8] - .40) * go, 5 + i, key));
  if (bone < .5 || bone > 4.5) swing(p, n, ${metres(0.92)}, bent(uGait[9], 0, key));
  p.y += mix(high, mix(uPose[18], uPose[19], key), uPose[20]);
}`;

/** How many frames stand behind the walker, how far apart in metres, and how far apart in the step. */
const TRAIL = { copies: 5, apart: 0.62, step: 0.7 };

/** Merges `size` by `size` pixels of the picture into one, then lets the loose ones find their place. */
const PIXEL_GLSL = /* glsl */ `
vec3 pixelled(vec3 p, float part, float bone, float size) {
  float edge = ${PIXEL} * size;
  vec2 q = vec2(p.x, p.y - ${PIXEL_FOOT});
  if (part < .5) {
    // Of the grid, only the lines between the bigger pixels are left.
    vec2 line = floor((q + .02) / ${PIXEL}) * ${PIXEL}, kept = floor((q + .02) / edge) * edge;
    if (bone < 1.5) p.x += kept.x - line.x;
    else if (bone < 3.) p.y += kept.y - line.y;
    return p;
  }
  vec2 cell = floor(q / edge);
  p.xy = (cell + .5) * edge + (q - (floor(q / ${PIXEL}) + .5) * ${PIXEL}) * size + vec2(0., ${PIXEL_FOOT});
  p.z *= sqrt(size);
  // The picture fills in from the right. The front moves back and forth, so it is never idle.
  float h = h1(cell + 3.5), g = h1(cell.yx + 9.5);
  float late = (8. - cell.x * size) / 16. * .75 + h * .35;
  float loose = bone > 2.5 ? 0. : smoothstep(0., .25, late - .84 - .34 * sin(uT * .32));
  return p + loose * vec3(-.3 - 1.1 * h, (g - .5 * smoothstep(0., 1.6, cell.y * edge)) * 1.9 + .12 * sin(uT * .9 + h * 20.), (h - .5) * 2.);
}`;

const vec2 = ([x, y]: readonly [number, number]) => `vec2(${x.toFixed(3)}, ${y.toFixed(3)})`;
/**
 * The rope of the whip, two points to a vector, see loop.ts. Then how high the robot has jumped, what
 * it has typed, seconds since the last crack, and how much of the shock is left. Then where that was.
 */
const WHIP_GLSL = /* glsl */ `
uniform vec4 uLash[${LASH / 2 + 2}];
vec2 lash(int i) {
  vec4 two = uLash[i / 2];
  return i % 2 == 0 ? two.xy : two.zw;
}
void whipped(inout vec3 p, float bone, out float faint) {
  vec4 it = uLash[${LASH / 2}];
  faint = 1.;
  if (bone > 5.5) {
    // Sparks fly from where it cracked.
    p = vec3(uLash[${LASH / 2 + 1}].xy, .3) + (p - vec3(0., 2., 0.)) * (.35 + 2.6 * it.z);
    faint = smoothstep(.42, .06, it.z);
  } else if (bone > 3.5) {
    // One hand after the other on the keys, or both in the air.
    float beat = sin(uT * 8. + it.y + (bone > 4.5 ? 3.14159 : 0.));
    p.y += it.x + .09 * max(beat, 0.) * (1. - it.w) + 1.05 * it.w;
    p.x += (bone > 4.5 ? .42 : -.42) * it.w;
  } else if (bone > 2.5) {
    p.y += it.x + .012 * sin(uT * 8. + it.y);
  } else if (bone > 1.5) {
    // A curve through the middles between the points, so it has no corners.
    float s = p.x * ${LASH - 2}., i = min(floor(s), ${LASH - 3}.), f = s - i;
    int k = int(i);
    vec2 at = .5 * (1. - f) * (1. - f) * lash(k) + (.5 + f - f * f) * lash(k + 1) + .5 * f * f * lash(k + 2);
    p = vec3(at, .26) + vec3(0., p.y - .1, p.z);
  } else if (bone > .5) {
    vec2 way = ${vec2(HAND)} - ${vec2(SHOULDER)};
    p.xy += (lash(0) - ${vec2(HAND)}) * clamp(dot(p.xy - ${vec2(SHOULDER)}, way) / dot(way, way), 0., 1.);
  }
}`;

/** Size of a pixel of the sprite, and how high its feet are. */
export const SPRITE = { cell: 0.062, foot: 0.32 };
/** The pose card, limb by limb: a line in pixels from the middle and the feet, and how thick it is. */
const CARD: readonly (readonly [x0: number, y0: number, x1: number, y1: number, thick: number])[] =
  [
    [0.5, 54, 0.5, 54.5, 8],
    [0, 43, 0, 30, 5.2],
    [-6.4, 42.5, -8.6, 25, 2.5],
    [6.6, 42, 8.4, 25, 2.2],
    [-3.2, 26, -5.4, 3, 2.9],
    [3.2, 26, 5.6, 5, 2.7],
  ];
const REFINE_GLSL = /* glsl */ `
void refined(inout vec3 p, inout vec3 n, inout float part, float bone, float knob, out float faint) {
  // Two steps: from the card to the picture, and from there to pixels.
  float drawn = smoothstep(0., 1., knob * 2.), exact = smoothstep(0., 1., knob * 2. - 1.);
  if (part > 1.5) {
    faint = part > 2.5 ? exact : 1. - drawn;
    return;
  }
  faint = 1.;
  vec2 q = vec2(p.x, p.y - ${SPRITE.foot}) / ${SPRITE.cell}, id = floor(q);
  // What a model draws only looks like pixels: no two are the same size, and none is where it should be.
  vec2 loose = id + .5 + (q - id - .5) * 1.5 + .5 * vec2(sin(id.y * .9 + id.x * .4), cos(id.x * 1.1 - id.y * .35));
  // The machine draws a body without clothes, and pulls the paint into it.
  vec4 line = vec4(0.);
  float thick = 1.;
  ${CARD.map(([x0, y0, x1, y1, r], i) => `if (abs(bone - ${i}.) < .5) { line = vec4(${[x0, y0, x1, y1].map((v) => v.toFixed(1)).join(", ")}); thick = ${r.toFixed(1)}; }`).join("\n  ")}
  vec2 way = line.zw - line.xy, on = line.xy + way * clamp(dot(q - line.xy, way) / dot(way, way), 0., 1.);
  vec2 off = q - on;
  vec2 posing = on + off * min(1., thick / max(length(off), .01));
  p.xy = mix(mix(posing, loose, drawn), q, exact) * ${SPRITE.cell} + vec2(0., ${SPRITE.foot});
  p.z = mix(p.z * 2., p.z, drawn);
  // Grey all over, and the arm and the leg in front are lighter.
  float up = bone > 1.5 && mod(bone, 2.) < .5 ? .75 : bone > 1.5 ? -.2 : .2;
  n = normalize(mix(vec3(0., up, sqrt(1. - up * up)), n, drawn));
  if (drawn < .5) part = 0.;
}`;

/**
 * A box on a belt through four checks. `uShip`: where the box is, its tilt, and whether a bug rides on it.
 * Then how far each gate is down, and how bright each lamp is: below zero it says no. Then how much is
 * there of the version that players have, how high they jump, whether they have a bug, and the box itself.
 */
const SHIP_GLSL = /* glsl */ `
uniform vec4 uShip[${NUMBERS / 4}];
void shipped(inout vec3 p, inout float part, float bone, out float faint) {
  vec4 it = uShip[0], end = uShip[3];
  bool bug = bone > 11.5;
  faint = 1.;
  if (bug || abs(bone - 1.) < .5) {
    float s = sin(it.z), c = cos(it.z);
    p.y -= 1.;
    p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * end.w + it.xy;
    faint = bug ? it.w : end.w;
  } else if (bone > 10.5) {
    p.y += end.y * (.6 + .4 * sin(p.x * 9.));
    if (end.z > .5) part = 6.;
  } else if (bone > 9.5) {
    p = mix(vec3(${vec2(THEIRS)}, 0.), p, end.x);
    p.y += .05 * sin(uT * 1.6);
    faint = end.x;
  } else if (bone > 5.5) {
    float lit = uShip[2][int(bone - 5.5)];
    faint = .14 + abs(lit);
    if (lit < 0.) part = 6.;
  } else if (bone > 1.5) {
    int i = int(bone - 1.5);
    p.y -= uShip[1][i] * ${FALLS.toFixed(2)};
    if (uShip[2][i] < 0.) part = 6.;
  }
}`;

/**
 * A balance. At both ends of the knob one side has won: the other one is dust, nobody is left to sell
 * to, and the beam glows like a warning.
 */
const WEIGH_GLSL = /* glsl */ `
void weighed(inout vec3 p, inout vec3 n, inout float part, float bone, float knob, float pick, out float faint) {
  float lean = knob * 2. - 1., over = smoothstep(.6, .96, abs(lean));
  float a = -lean * ${SCALES.tilt.toFixed(2)} + .022 * sin(uT * .9) * (1. - over);
  float s = sin(a), c = cos(a);
  faint = 1.;
  if (bone < .5) return;
  if (bone < ${WEIGHTS.beam + 0.5}) {
    vec2 q = p.xy - vec2(0., ${SCALES.high.toFixed(2)});
    p.xy = vec2(q.x * c - q.y * s, q.x * s + q.y * c + ${SCALES.high.toFixed(2)});
    n.xy = vec2(n.x * c - n.y * s, n.x * s + n.y * c);
    if (over > .5) part = 3.;
    return;
  }
  float side = bone < ${WEIGHTS.right - 0.5} ? -1. : 1., kind = mod(bone - ${WEIGHTS.left}., 4.);
  vec2 way = side * ${SCALES.arm.toFixed(2)} * vec2(c - 1., s);
  // A tether is fixed at the stall and follows the pan at its other end.
  if (kind > 2.5) way *= smoothstep(0., 1., abs(p.x) / ${SCALES.arm.toFixed(2)});
  p.xy += way;
  if (kind < .5 || side * lean > 0.) return;
  // Beaten. The people fall first, then what they held, and a chain without a weapon goes slack.
  float gone = clamp(over * 1.7 - pick * .7, 0., 1.);
  gone *= gone;
  if (kind > 2.5) {
    p.y = mix(p.y, .07 + .02 * sin(p.x * 40.), gone * smoothstep(.3, 1.2, abs(p.x)));
  } else {
    vec2 out2 = vec2(h1(vec2(pick, 3.1)) - .5, h1(vec2(pick, 7.7)) - .5);
    p.xz += out2 * gone * 1.5;
    p.y = mix(p.y, .05 + .1 * h1(vec2(pick, 1.3)), gone);
  }
  faint = 1. - .72 * gone;
}`;

/** What burns leaves as embers from the bottom up. Of a card, a trace of its frame stays. */
const FORGET_GLSL = /* glsl */ `
uniform vec4 uBurnt;
void forgotten(inout vec3 p, inout float part, float bone, float pick, out float faint) {
  faint = 1.;
  bool card = bone > .5 && bone < ${LOSSES.blade - 0.5};
  if (card) p.y += .045 * sin(uT * 1.1 + p.x * 2.2);
  if (bone < ${LOSSES.first - 0.5}) return;
  float burnt = uBurnt[card ? int(bone - ${LOSSES.first - 0.5}) : bone < ${LOSSES.master - 0.5} ? ${BURNS.indexOf("Flash Cut")} : ${BURNS.indexOf("Master's Name")}];
  if (burnt <= 0.) return;
  float h = h1(vec2(pick, 4.7));
  float gone = clamp(burnt * 1.9 - h * .9, 0., 1.);
  if (card && h > .86) {
    faint = 1. - .8 * burnt;
    return;
  }
  p += vec3(.3 * sin(h * 80. + uT), 1.1 + h, .3 * cos(h * 50. + uT)) * gone * gone;
  faint = (1. - gone) * (1. + 1.6 * gone);
  if (gone > 0.) part = 1.;
}`;

const is = (motion: (typeof MOTIONS)[number]) => `abs(motion - ${MOTIONS.indexOf(motion)}.) < .5`;

/**
 * Moves one dot of a form. `knob` is what the visitor turned, `pick` a random number of the dot, and
 * `faint` how much of its light is left. Needs `uT` and `h1`.
 */
export const FORM_GLSL = /* glsl */ `
void yaw(inout vec3 p, inout vec3 n, float angle) {
  float s = sin(angle), c = cos(angle);
  p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s);
  n.xz = vec2(n.x * c + n.z * s, n.z * c - n.x * s);
}
${WALK_GLSL}
${PIXEL_GLSL}
${WHIP_GLSL}
${REFINE_GLSL}
${SHIP_GLSL}
${WEIGH_GLSL}
${FORGET_GLSL}
vec3 posed(vec3 p, vec4 facing, float motion, float knob, float pick, out vec3 n, out float part, out float faint) {
  part = floor((facing.w + .5) / ${BONES_PER_PART}.);
  float bone = facing.w - part * ${BONES_PER_PART}.;
  n = facing.xyz / 127.;
  faint = 1.;
  if (${is("turn")}) {
    // Bone 2 is a table that turns the other way, more slowly.
    yaw(p, n, bone > 1.5 ? uT * -.05 : .5 + uT * .16);
  } else if (${is("sway")}) {
    yaw(p, n, .42 + .2 * sin(uT * .35));
  } else if (${is("walk")}) {
    if (part > 2.5) {
      yaw(p, n, uT * -.06);
    } else {
      float copy = part > 1.5 ? 1. + floor(pick * ${TRAIL.copies}. * .9999) : 0.;
      walk(p, n, bone, knob * 6.28319 - copy * ${TRAIL.step});
      p.z += 1. - copy * ${TRAIL.apart};
      if (copy > .5) faint = .8 * pow(.68, copy - 1.);
      // Walking to the left and toward the visitor, so the frames behind stay apart. Who is being posed
      // stands still, and more to the side.
      yaw(p, n, -1. - .3 * uPose[20] + .2 * sin(uT * .22) * (1. - uPose[20]));
      // Bones show through the skin: a little nearer on the same line of sight.
      if (dot(n, n) < .01) p += (cameraPosition - p) * .04;
    }
  } else if (${is("assemble")}) {
    // 4, 8 or 16 pixels to a side. On the way from one to the next, dots glide between the two.
    float fine = knob * 2., from = min(floor(fine), 1.);
    vec3 a = pixelled(p, part, bone, exp2(2. - from)), b = pixelled(p, part, bone, exp2(1. - from));
    p = mix(a, b, fine - from);
    // What a drawing has no use for lies on the water.
    if (bone > 3.5) faint = .14;
    yaw(p, n, .24 + .12 * sin(uT * .3));
  } else if (${is("whip")}) {
    whipped(p, bone, faint);
  } else if (${is("ship")}) {
    shipped(p, part, bone, faint);
    yaw(p, n, -.12 + .06 * sin(uT * .24));
  } else if (${is("weigh")}) {
    weighed(p, n, part, bone, knob, pick, faint);
    yaw(p, n, -.1 + .1 * sin(uT * .26));
  } else if (${is("forget")}) {
    forgotten(p, part, bone, pick, faint);
    yaw(p, n, .08 + .12 * sin(uT * .28));
  } else if (${is("refine")}) {
    refined(p, n, part, bone, knob, faint);
    yaw(p, n, .16 + .14 * sin(uT * .3));
  } else {
    // Blocks bob one after another up the path. What stands on top floats on its own.
    p.y += part > .5 ? .13 * sin(uT * 1.7) : .09 * sin(uT * .9 - bone * .6);
    yaw(p, n, .6 + uT * .12);
  }
  return p;
}`;

/** For the uniforms: one number for each part a form can have. */
export const allParts = () => Array.from({ length: MAX_PARTS }, () => 1);
