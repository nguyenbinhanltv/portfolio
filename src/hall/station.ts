import { BOX_VARYINGS, boxVertex } from "./boxes";
import { HALL_FRAGMENT, SURFACE } from "./shaders";

/**
 * The cabinets of the battery station. Every door is a copy of one box from art/station.py, sorted by
 * cabinet: while commands to release a battery wait, whole cabinets stop one after another.
 */

/** Doors of one cabinet. The same as COLUMNS * ROWS in art/station.py. */
export const DOORS_EACH = 32;
/** How many doors stay shut for each command that waits. At the end of the drill that is a third of the wall. */
export const DOORS_PER_JOB = 8;

/** One for the doors and one for the displays: charged, stuck, and nobody to ask. */
const COLOURS = /* glsl */ `
const vec3 CHARGED = vec3(.20, .80, .72), STUCK = vec3(1., .46, .09);
uniform float uRan, uCrowd, uAlive;`;

/** Now and then somebody rents a battery: it comes out, and its place stays empty for a while. */
const move = /* glsl */ `
  float r = vC.y, beat = uRan * .16 + r * 13., k = floor(beat), f = fract(beat);
  float rented = step(1. - mix(.05, .22, uCrowd), chance(vec2(k, r * 91.7))) * (1. - vC.z);
  float out_ = rented * smoothstep(0., .05, f) * smoothstep(.42, .36, f);
  at.xz -= way * .15 * out_;
  // 1 while it is out, 2 while its place is empty.
  vC.w = rented * (f < .42 ? out_ : 2.);`;
const head = /* glsl */ `
uniform float uRan, uCrowd;
float chance(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`;

const fragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${COLOURS}
${BOX_VARYINGS}
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  vec3 n = normalize(vN);
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, n, inside); return; }
  vec3 light = lightFrom(amounts(vA), vP) + struck(vP, n) + blaze(vP, n) + torch(vP, n) * 1.3 + caustics(vP, n) * CAUSTICS;
  float power = mains(vP), front = step(vQ.z, .001);
  vec2 p = vec2(vQ.x, vQ.y - vSize.y * .5), w = vec2(fwidth(vQ.x), fwidth(vQ.y)) + .0005;
  // The end of a battery in its place, behind a narrow frame.
  vec2 cell = smoothstep(vSize.xy * vec2(.42, .38) + w, vSize.xy * vec2(.42, .38) - w, abs(p));
  float gone = max(step(.5, vC.x), step(1.5, vC.w)), here = cell.x * cell.y * front;
  vec3 albedo = mix(vec3(.075, .085, .092), mix(vec3(.21, .225, .23) * (.8 + .4 * vC.y), vec3(.012), gone), here);
  vec3 c = albedo * light;
  float has = here * (1. - gone);
  // Four small lights say how full it is. The last one breathes while it still charges.
  float level = 1. + floor(vC.y * 3.99), at = (p.x / vSize.x + .30) / .60 * 4., i = floor(at);
  float bar = smoothstep(.026 + w.y, .012, abs(p.y + vSize.y * .20)) * step(0., at) * step(at, 4.) * smoothstep(.44 + w.x * 7., .44 - w.x * 7., abs(fract(at) - .5));
  float full = step(i + .5, level) * (i + 1.5 > level && level < 4. ? .45 + .55 * sin(uT * 2.2 + vC.y * 40.) : 1.);
  // A cabinet that stands still blinks slowly, all of its doors together.
  float stuck = vC.z, slow = .72 + .28 * sin(uT * 1.7);
  vec3 lamp = mix(CHARGED, STUCK, stuck);
  float on = mix(full, slow, stuck) * mix(.0, 1., uAlive);
  c += power * lamp * has * (bar * on * 1.4 + mix(.018, .16 * slow, stuck) * uAlive);
  // Whoever rents sees which one it is.
  float shown = clamp(vC.w, 0., 1.) * (1. - step(1.5, vC.w));
  c += power * vec3(.80, .95, 1.) * shown * here * .85 * uAlive;
  // Cabinets that nobody can reach only have a red light left.
  float lost = 1. - uAlive;
  c += power * vec3(1., .10, .05) * lost * bar * step(i, .5) * step(3., i + 3.) * (.35 + .35 * sin(uT * 3.1)) * front;
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

export const STATION_BOXES = [boxVertex(move, head), fragment] as const;

/** The cabinets themselves, and the narrow display over each of them. */
export const STATION_RACKS = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${COLOURS}
uniform float uFiled;
varying vec2 vF;
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
  vec3 n = normalize(vN), stored = bakedAt(vL);
  vec3 c = vec3(.078, .088, .096) * (lightFrom(stored, vP) + blaze(vP, n) + torch(vP, n) * 1.3 + caustics(vP, n) * CAUSTICS);
  if (vF.x > -.5) {
    // Which cabinet it is, and where on its display.
    float order = floor(vF.y * 2. + .001), y = fract(vF.y * 2. + .001), power = mains(vP);
    float stuck = smoothstep(0., 24., uFiled - order * ${DOORS_EACH}.);
    vec2 w = vec2(fwidth(vF.x), fwidth(vF.y) * 2.);
    float h = h1(vec2(order, 3.)), full = .55 + .40 * h - .3 * uCrowd * h1(vec2(order, 8.));
    float line = smoothstep(.16 + w.y, .10, abs(y - .32));
    float bar = line * step(.06, vF.x) * step(vF.x, .06 + .56 * mix(full, 1., stuck));
    float track = line * step(.06, vF.x) * step(vF.x, .62);
    // Its number, too small to read.
    vec2 q = vec2(vF.x * 26., y * 4.), k = floor(q);
    float text = step(.42, h1(k + order * 7.)) * step(.70, vF.x) * step(vF.x, .93) * step(1., k.y) * step(k.y, 2.) * smoothstep(.12, .03, max(w.x, w.y * .4));
    vec3 tint = mix(CHARGED, STUCK, stuck);
    c = c * .5 + power * mix(.12, 1., uAlive) * (tint * (track * .06 + bar * .75) + vec3(.55, .66, .72) * text * .35);
  }
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;
