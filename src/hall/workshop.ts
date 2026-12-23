import { BOX_VARYINGS, boxVertex } from "./boxes";
import { PLINTHS } from "./plinths";
import { HALL_FRAGMENT, SURFACE } from "./shaders";
import type { Uniforms } from "./uniforms";
import { TIMBER } from "./wood";

/** The first of the numbers that art/workshop.py gives to plinths. The things before it are always there. */
export const STAND = 9;

/** For the walls: everything is timber, apart from the basin and the corridor. */
export const WORKSHOP_WALLS = {
  head: TIMBER,
  skin: /* glsl */ `
  float out_ = length(vP.xz);
  if (out_ < 15.1 && (out_ > 7. || vP.y > 1.)) {
    vec3 away = vec3(vP.x, 0., vP.z) / out_;
    float a = atan(vP.x, -vP.z), seam = 0., radial = abs(dot(n, away));
    // What runs around the room: the rails of the wall and the long shelf.
    bool rail = out_ > 13.9 && radial > .8 && (abs(vP.y - 5.17) < .125 || abs(vP.y - 7.62) < .125 || abs(vP.y - 10.07) < .125 || abs(vP.y - 3.185) < .03);
    if (abs(n.y) > .7) albedo = vP.y > 11. ? timber(vP.xz, .24, 3., seam) : timber(vec2(out_, a * 14.), .29, 5., seam);
    else if (rail) albedo = timber(vec2(vP.y, a * 14.), 9., 7., seam) * 1.12;
    else if (radial > .9 && out_ > 14.5) albedo = timber(vec2(q.x, vP.y), .19, floor(vP.y / 2.45 + .94), seam) * .92;
    // Ribs, struts and beams are made of one piece.
    else albedo = timber(vec2(out_ + vP.y * .13, vP.y), 9., 11. + floor(a * 9.5), seam) * 1.15;
    bumped = normalize(n + (u * bump.x + v * bump.y) * .35);
  }`,
};

/** Cabinets, the kiln with its fire, boards for tools, and drawings. */
export const WORKSHOP_RACKS = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${TIMBER}
uniform float uKiln;
varying vec2 vF;
float line(float d, float w) { return smoothstep(w * 1.6, w * .5, abs(d)); }
// How far off a line between two points, and off the edge of a box.
float stroke(vec2 p, vec2 a, vec2 b) {
  vec2 q = p - a, d = b - a;
  return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.));
}
float frame(vec2 p) { p = abs(p) - vec2(.062, .046); return max(p.x, p.y); }
vec3 bricks(vec2 p, out float joint) {
  float row = floor(p.y / .075);
  vec2 b = vec2(p.x / .22 + .5 * mod(row, 2.), p.y / .075), f = abs(fract(b) - .5), w = fwidth(b);
  joint = max(smoothstep(.45 - w.x, .47, f.x), smoothstep(.42 - w.y, .46, f.y)) * smoothstep(.6, .2, max(w.x, w.y));
  return mix(vec3(.20, .105, .065), vec3(.29, .17, .11), h1(vec2(floor(b.x), row))) * (1. - .55 * joint);
}
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
  vec3 n = normalize(vN), glow = vec3(0.);
  // Which picture it is, metres from its lower left corner, and its number.
  float kind = floor(vF.x / 8.), number = floor(vF.y / 4.);
  vec2 p = vec2(vF.x - kind * 8., vF.y - number * 4.);
  float seam, joint;
  vec3 albedo = timber(vec2(vP.y, atan(vP.x, -vP.z) * 14.), 9., 2., seam) * .62;
  if (vF.x < -.5) {
    if (vF.y > .5) albedo = vec3(.10, .095, .09);
  } else if (kind < .5) {
    albedo = bricks(p, joint);
    // The mouth: an arch, and in it the wall at the back, glowing.
    vec2 m = vec2(p.x - 1.15, p.y - .46);
    float arch = m.y < .55 ? abs(m.x) - .5 : length(vec2(m.x, m.y - .55)) - .5;
    arch = max(arch, -m.y);
    float w = fwidth(p.x) + .002, open = smoothstep(w, -w, arch);
    float flame = fbm(vec2(m.x * 4.5, m.y * 2.6 - uT * 1.5)) * .7 + fbm(vec2(m.x * 11. + 3., m.y * 5. - uT * 2.7)) * .3;
    float hot = uKiln * (.62 + .10 * sin(uT * 7.3) * sin(uT * 4.1)) * smoothstep(1.25, 0., m.y + (.5 - flame) * .9);
    bricks(vec2(m.x * 1.25 + .1, m.y * 1.25), joint);
    vec3 fire = vec3(1., .25, .04) * (.10 * uKiln + .95 * hot) * (1. - .55 * joint) + vec3(1., .58, .16) * hot * hot * 2.2 * smoothstep(.42, .72, flame);
    albedo = mix(albedo * (1. - .6 * smoothstep(.16, .02, arch) * step(0., arch)), vec3(.02), open);
    glow = fire * open * smoothstep(0., -.10, arch);
    // It shines on the edge of the arch.
    glow += vec3(1., .36, .10) * uKiln * .16 * exp(-max(arch, 0.) * 9.) * (1. - open) * (1. - .5 * joint);
    // An iron band follows it.
    float band_ = smoothstep(.022 + w, .022, abs(arch - .055));
    albedo = mix(albedo, vec3(.05), band_);
  } else if (kind < 1.5) {
    vec2 h = p / .05, wide = fwidth(h);
    float holes = smoothstep(.17, .10, length(fract(h) - .5)) * smoothstep(.5, .15, max(wide.x, wide.y));
    albedo = vec3(.092, .125, .118) * (1. - .8 * holes) * (.9 + .2 * h1(vec2(floor(p.x / 1.23), 2.)));
  } else {
    // A drawing on paper or as a blueprint. Four different ones: somebody who walks, a picture of few
    // pixels, a system of three services, and a wheel.
    float w = fwidth(p.x) + fwidth(p.y), s = h1(vec2(number, 4.)), ink = 0., blue = step(.55, h1(vec2(number, 9.)));
    vec2 c = p - vec2(.33, .33);
    float t = .003 + w * .4, what = mod(number, 4.);
    if (what < .5) {
      float d = min(abs(length(c - vec2(.01, .20)) - .037), stroke(c, vec2(0., .16), vec2(-.01, .0)));
      d = min(d, min(stroke(c, vec2(0., .14), vec2(-.10, .03)), stroke(c, vec2(0., .14), vec2(.08, .02))));
      d = min(d, min(stroke(c, vec2(-.01, .0), vec2(-.10, -.20)), stroke(c, vec2(-.01, .0), vec2(.09, -.20))));
      ink = line(d, t * 1.5) + line(c.y + .215, t) * step(abs(c.x), .24);
    } else if (what < 1.5) {
      vec2 g = c / .055, cell = floor(g) + .5;
      float inside = step(max(abs(g.x), abs(g.y)), 4.);
      ink = inside * (.45 * line(min(abs(fract(g.x + .5) - .5), abs(fract(g.y + .5) - .5)) * .055, t * .6)
        + .7 * step(abs(cell.x), 3.1 - max(cell.y, 0.)) * (1. - step(length(cell + vec2(0., 1.5)), 1.7)));
    } else if (what < 2.5) {
      float d = min(stroke(c, vec2(-.15, .13), vec2(.13, .10)), stroke(c, vec2(.13, .10), vec2(.02, -.14)));
      float box = min(frame(c - vec2(-.15, .13)), min(frame(c - vec2(.13, .10)), frame(c - vec2(.02, -.14))));
      ink = line(max(d, -box), t) * step(0., box) + line(box, t * 1.3);
    } else {
      float r = length(c), tooth = smoothstep(-.35, .35, sin(atan(c.y, c.x) * 11.));
      ink = line(r - .155 - .028 * tooth, t) + line(r - .055, t) + line(r - .115, t * .6);
    }
    vec2 e = abs(p - vec2(.80, .36)) - vec2(.05, .13 + .08 * s);
    ink += line(max(e.x, e.y), .002 + w * .4) + line(p.y - .06, .0015 + w * .3) * step(.5, p.x);
    ink = clamp(ink, 0., 1.) * smoothstep(.045, .014, w);
    albedo = mix(mix(vec3(.27, .255, .22), vec3(.06, .055, .05), ink * .8), mix(vec3(.035, .085, .19), vec3(.42, .52, .62), ink), blue);
  }
  vec3 stored = bakedAt(vL);
  vec3 c = albedo * (lightFrom(stored, vP) + blaze(vP, n) + torch(vP, n) * 1.3 + caustics(vP, n) * CAUSTICS) + glow;
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

/**
 * Drawers, tools, crates, planks and plinths. When something is made in the middle of the room, some of the
 * drawers come out by themselves, and what it is made of leaves them.
 */
const head = /* glsl */ `
uniform vec3 uPull; // how far they are out, which ones, and the share of them
uniform vec3 uStands; // plinths that are taken, the one whose project stands in the middle, and how much of it
float chance(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`;
const move = /* glsl */ `
  float kind = aShape.w;
  vC.w = 0.;
  if (kind < 1.5) {
    float own = chance(vec2(aRank * .137, uPull.y)) / max(uPull.z, 1e-4);
    if (own < 1.) {
      // One after another, and back in the same order.
      vC.w = smoothstep(own * .5, own * .5 + .5, uPull.x);
      float out_ = vC.w * (kind < .5 ? .15 : .26);
      at.xz -= way * out_;
      deep += out_;
    }
  } else if (kind > ${STAND - 1}.5) {
    float slot = kind - ${STAND}.;
    vC.w = abs(slot - uStands.y) < .5 ? uStands.z : 0.;
    if (slot > uStands.x - .5) at.y += 900.;
  }`;
const fragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${TIMBER}
${BOX_VARYINGS}
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  vec3 n = normalize(vN), glow = vec3(0.);
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, n, inside); return; }
  float kind = floor(vC.x + .5), own = vC.y, front = step(vQ.z, .001), top = step(.5, n.y), seam;
  vec2 q = vQ.xy, w = vec2(fwidth(q.x), fwidth(q.y)) + .0004, half_ = vec2(vSize.x * .5, vSize.y);
  float edge = min(half_.x - abs(q.x), min(q.y, half_.y - q.y));
  vec3 albedo;
  if (kind < 1.5) {
    albedo = timber(vec2(q.y + own * 3., q.x + own * 9.), 9., own * 31., seam) * (.80 + .45 * fract(own * 7.)) * (kind < .5 ? 1. : .72);
    // A brass grip, and over it a small label.
    vec2 g = abs(q - vec2(0., half_.y * (kind < .5 ? .34 : .62))) - (kind < .5 ? vec2(.034, .010) : vec2(.10, .011));
    float grip = front * smoothstep(w.y, -w.y, max(g.x, g.y));
    vec2 t = abs(q - vec2(0., half_.y * .66)) - vec2(.040, .021);
    float tag = kind < .5 ? front * smoothstep(w.y, -w.y, max(t.x, t.y)) : 0.;
    albedo = mix(mix(albedo, vec3(.52, .36, .14), grip), vec3(.50, .46, .37), tag);
    albedo *= .35 + .65 * smoothstep(0., .010, edge + (1. - front));
    // Open, one looks at what is in it: light, in the colour of the dust.
    vec3 dust = uGlow * uHolo;
    float in_ = top * step(.02, half_.x - abs(q.x)) * step(.02, vQ.z);
    albedo = mix(albedo, vec3(.03), in_);
    glow = dust * vC.w * (in_ * 2.6 + front * (exp(-(half_.y - q.y) * 26.) * .9 + tag * .5));
  } else if (kind < 2.5) {
    albedo = timber(vec2(q.y, q.x + own * 5.), .085, own * 17., seam) * 1.05;
  } else if (kind < 3.5) albedo = vec3(.075, .078, .085);
  else if (kind < 4.5) albedo = vec3(.36, .19, .08) * (.8 + .4 * own);
  else if (kind < 5.5) albedo = vec3(.42, .060, .030);
  else if (kind < 6.5) albedo = vec3(.40, .41, .42);
  else if (kind < 7.5) albedo = timber(vec2(q.x + own * 4., q.y), 9., own * 13., seam) * 1.35;
  else if (kind < 8.5) albedo = mix(vec3(.30, .27, .21), vec3(.17, .19, .20), step(.5, own));
  else {
    // A plinth: boards around it, a plate on top with a ring of light in it.
    albedo = timber(vec2(top > .5 ? q.x : q.y, top > .5 ? vQ.z : q.x + vQ.z), top > .5 ? .163 : .14, kind, seam) * 1.1;
    vec2 m = vec2(q.x, vQ.z - vSize.z * .5);
    float r = length(m), f = fwidth(r) + .001, shown = vC.w;
    float ring = top * smoothstep(.016 + f, .006, abs(r - .52)) * clamp(.02 / f, .3, 1.);
    float slit = (1. - top) * smoothstep(.012 + w.y, .004, abs(q.y - half_.y + .045));
    vec3 dust = uGlow * uHolo * mains(vP);
    glow = dust * (ring * (1.1 + 1.2 * shown) + slit * (.22 + .9 * shown) + top * smoothstep(.52, 0., r) * mix(.05, .22, shown));
  }
  vec3 light = lightFrom(amounts(vA), vP) + struck(vP, n) + blaze(vP, n) + torch(vP, n) * 1.2 + caustics(vP, n) * CAUSTICS;
  vec3 c = albedo * light * (.62 + .38 * max(front, top)) + glow;
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;
export const WORKSHOP_BOXES = [boxVertex(move, head), fragment] as const;

/** Seconds that the drawers take to come out, stand open, and go back. */
const [OUT, OPEN, BACK] = [1.1, 0.7, 1.3];
/** The share of all drawers that move for a new project, and for a small change to the one that stands there. */
const MANY = 0.09;
const FEW = 0.025;

const smooth = (t: number) => t * t * (3 - 2 * t);

/** What moves in the workshop: the drawers, and the fire in the kiln. */
export class Workshop {
  private since = Infinity;
  private turn = 0;

  constructor(
    private readonly uniforms: Pick<Uniforms, "uPull" | "uKiln">,
    private readonly reducedMotion: boolean,
  ) {}

  /** Something is made. `all` of it, or only a part. */
  make(all: boolean): void {
    if (this.reducedMotion) return;
    // Those that are out stay the same until they are back. A new project is worth more than a part.
    const { value } = this.uniforms.uPull;
    if (this.since < OUT + OPEN + BACK) {
      if (all && value.z < MANY) value.z = MANY;
      this.since = Math.min(this.since, OUT + OPEN * 0.5);
      return;
    }
    this.since = 0;
    this.turn = (this.turn + 1) % 97;
    value.y = this.turn * 0.731;
    value.z = all ? MANY : FEW;
  }

  step(dt: number): void {
    this.since += dt;
    const { since: t } = this;
    const { uPull, uKiln } = this.uniforms;
    const shut = (t - OUT - OPEN) / BACK;
    uPull.value.x = smooth(Math.min(1, t / OUT)) * (1 - smooth(Math.min(1, Math.max(0, shut))));
    const heat = shut < 1 ? 1 : 0.62;
    uKiln.value += (heat - uKiln.value) * (1 - Math.exp(-dt * 1.6));
  }
}

/** Kept here so that nobody forgets one of them when a plinth is added. */
export const LAST_KIND = STAND + PLINTHS.around.length - 1;
