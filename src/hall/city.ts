import { BOX_VARYINGS, boxVertex } from "./boxes";
import { HALL_FRAGMENT, SURFACE } from "./shaders";

/**
 * The model of a city in the dispatch room. Its houses are boxes from art/dispatch.py. The streets between
 * them, and all that drives there, are only drawn: these numbers are the same in both files.
 */
export const CITY = {
  /** Degrees between the streets and the walls. */
  turn: 12,
  /** Metres from one street to the next, along and across. */
  long: 1.25,
  wide: 0.9,
  /** Half the width of a street, and of every fourth one. */
  street: 0.1,
  main: 0.17,
  /** Half the width of the river. */
  river: 0.42,
  /** Partner shops. They come first among the boxes. */
  shops: 72,
} as const;

/** How many of them have no time left, for a rush from 0 to 1. A few always work. */
export const busyShops = (crowd: number): number => CITY.shops * (0.12 + 0.84 * crowd);

const n = (x: number) => x.toFixed(4);
const a = (CITY.turn * Math.PI) / 180;

const PLAN = /* glsl */ `
uniform float uRan, uCrowd;
// Along the streets: x across those that lead to the back, y across the others.
vec2 plan(vec2 p) { return vec2(p.x * ${n(Math.cos(a))} - p.y * ${n(Math.sin(a))}, -p.x * ${n(Math.sin(a))} - p.y * ${n(Math.cos(a))}); }
float river(float y) { return -3.2 + 1.25 * sin(y * .62 + .4); }`;

/** Streets, cars and the slot boards. The numbers on a face tell which of them it carries. */
export const CITY_RACKS = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${PLAN}
varying vec2 vF;
// Two lanes full of cars. Whoever comes has white lights, whoever goes has red ones.
vec3 cars(float off, float main_, float line, float along, float seed) {
  float lane = off > 0. ? 1. : -1., middle = mix(${n(CITY.street)}, ${n(CITY.main)}, main_) * .48;
  float w = fwidth(off), gap = mix(.40, .27, main_);
  // A rush is slow.
  float x = (along - lane * uRan * mix(.26, .42, main_)) / gap + h1(vec2(line + seed, lane)) * 19.;
  float cell = floor(x), f = lane > 0. ? fract(x) : 1. - fract(x);
  float there = step(h1(vec2(cell, line * 3.1 + lane + seed)), mix(.10, .92, uCrowd) * mix(.62, 1., main_));
  float body = smoothstep(.40, .86, f) * smoothstep(1., .92, f);
  float thin = smoothstep(.030 + w, .006, abs(abs(off) - middle));
  // Far away a car is smaller than a pixel, and the street an even glow.
  float seen = smoothstep(.05, .016, w), even = mix(.10, .92, uCrowd) * .30;
  vec3 tint = lane > 0. ? vec3(1., .84, .58) : vec3(1., .13, .05);
  return tint * thin * mix(even, there * body, seen);
}
// Somebody is sent out: along two streets, to a place where a ring says that they are expected.
vec3 sent(vec2 q, float i) {
  float t = uRan / 6.5 + i * .29, k = floor(t) * 7. + i, f = fract(t);
  vec2 from = vec2(floor(h1(vec2(k, 1.7)) * 12.) - 5., floor(h1(vec2(k, 5.1)) * 5.) + 8.) * vec2(${n(CITY.long)}, ${n(CITY.wide)});
  vec2 to = vec2(floor(h1(vec2(k, 9.3)) * 12.) - 5., floor(h1(vec2(k, 3.9)) * 5.) + 8.) * vec2(${n(CITY.long)}, ${n(CITY.wide)});
  float first = abs(to.y - from.y), all = first + abs(to.x - from.x), w = fwidth(q.x) + fwidth(q.y);
  if (all < 1.) return vec3(0.);
  // Metres from the way, and along it.
  vec2 a = vec2(abs(q.x - from.x), clamp((q.y - from.y) * sign(to.y - from.y), 0., first));
  float offA = length(vec2(a.x, q.y - from.y - a.y * sign(to.y - from.y)));
  float b = clamp((q.x - from.x) * sign(to.x - from.x), 0., all - first);
  float offB = length(vec2(q.y - to.y, q.x - from.x - b * sign(to.x - from.x)));
  float off = min(offA, offB), s = offA < offB ? a.y : first + b;
  float gone = smoothstep(.04, .72, f) * all, there = smoothstep(0., .04, f) * smoothstep(1., .90, f);
  float line = smoothstep(.026 + w, .010, off) + exp(-off * off * 90.) * .22;
  float way = line * (.30 * step(s, all) + .9 * smoothstep(gone - 1.1, gone, s) * step(s, gone));
  float ring = abs(length(q - to) - (.12 + .16 * fract(uT * .8)));
  return vec3(.42, .90, 1.) * 1.5 * there * (way + smoothstep(.02 + w, .004, ring) * (1. - fract(uT * .8)) * .8);
}
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
  vec3 n = normalize(vN), stored = bakedAt(vL);
  vec3 light = lightFrom(stored, vP) + blaze(vP, n) + torch(vP, n) * 1.3 + caustics(vP, n) * CAUSTICS;
  vec3 c = vec3(.085, .09, .10) * light;
  float power = mains(vP);
  if (vF.x < -1.5) {
    vec2 q = plan(vP.xz), grid = vec2(${n(CITY.long)}, ${n(CITY.wide)});
    vec2 line = floor(q / grid + .5), off = q - line * grid, w = fwidth(q);
    vec2 main_ = vec2(step(abs(mod(line.x + 2., 4.) - 2.), .1), step(abs(mod(line.y + 2., 4.) - 2.), .1));
    vec2 half_ = mix(vec2(${n(CITY.street)}), vec2(${n(CITY.main)}), main_);
    vec2 on = smoothstep(half_ + w, half_ - w, abs(off));
    float bank = abs(q.x - river(q.y)) - ${n(CITY.river)}, wet = smoothstep(w.x, -w.x, bank);
    // Only main streets have a bridge.
    on.y *= 1. - wet * (1. - main_.y);
    on.x *= 1. - wet;
    float street = max(on.x, on.y);
    // The table glows from below, where nothing is built on it.
    vec3 glow = uGlow * uHolo;
    // Dark in the middle and bright along the kerb. Where a street is only a few pixels wide, even.
    vec2 kerb = on * mix(vec2(.45), vec2(.12) + .95 * pow(min(abs(off) / half_, 1.), vec2(3.)), smoothstep(.10, .03, w));
    float road = max(kerb.x * mix(.30, .62, main_.x), kerb.y * mix(.30, .62, main_.y));
    c += glow * road * mix(vec3(1.), vec3(1.25, .92, .62), uCrowd * .8);
    c += glow * .10 * smoothstep(w.x * 2. + .012, 0., abs(bank));
    float shine = pow(ns(q * vec2(9., 4.) + vec2(uT * .25, uT * .4)), 3.);
    c = mix(c, c * .5 + uCool * (.020 + .09 * shine) + glow * .03 * shine, wet * (1. - street));
    vec3 lights = cars(off.x, main_.x, line.x, q.y, 3.) * on.x * (1. - on.y * .8) + cars(off.y, main_.y, line.y, q.x, 41.) * on.y * (1. - on.x * .8);
    c += lights * power * 4.2;
    c += (sent(q, 0.) + sent(q, 1.) + sent(q, 2.)) * power;
  } else if (vF.x > -.5) {
    // One row for each day and one field for each slot. Those that are free shine.
    float board = floor(atan(vP.x, -vP.z) / .314159 + .5);
    vec2 cell = floor(vF), f = abs(fract(vF) - .5), w = fwidth(vF);
    float h = h1(cell + board * 13.), beat = floor(uRan * .7 + h * 5.);
    float full = mix(.42, .99, uCrowd);
    float free = step(full, h1(cell * 1.7 + board * 5.)), head = step(10., cell.y);
    float field = smoothstep(.40 + w.x, .40 - w.x, f.x) * smoothstep(.34 + w.y, .34 - w.y, f.y);
    // Now and then somebody takes one: it flashes, and is gone for a while.
    float taken = step(.985, h1(vec2(beat, h * 91.))) * free, since = fract(uRan * .7 + h * 5.);
    vec3 lit = mix(vec3(.030, .036, .046), vec3(.20, .42, .66) * (.75 + .25 * h), free * (1. - taken));
    lit += vec3(1., .72, .36) * taken * smoothstep(.5, 0., since) * 1.2;
    lit = mix(lit, vec3(.16, .20, .26) * step(.45, h), head);
    // The hour that is now.
    float now = abs(vF.x - 16. * fract(uRan * .004 + board * .13 + .3));
    c = c * .4 + power * (lit * field * .85 + vec3(1., .42, .14) * smoothstep(.05 + w.x, .02, now) * .35 * (1. - head));
  }
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

/** Houses with a few lit windows, trees, and shops whose roofs shine for as long as they have time. */
const fragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${PLAN}
${BOX_VARYINGS}
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  vec3 n = normalize(vN);
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, n, inside); return; }
  float roof = step(.7, n.y), power = mains(vP);
  // Metres to the nearest edge of this face.
  vec2 half_ = roof > .5 ? vSize.xz * .5 : vec2(0., vSize.y * .5);
  vec2 q = roof > .5 ? vec2(vQ.x, vQ.z - half_.y) : vec2(0., vQ.y - half_.y);
  float edge = min(roof > .5 ? half_.x - abs(q.x) : 9., half_.y - abs(q.y));
  bool shop = vC.x > .5 && vC.x < 1.5, tree = vC.x > 1.5;
  vec3 albedo = tree ? vec3(.030, .065, .032) : vec3(.19, .20, .215) * (.7 + .6 * vC.y);
  vec3 light = lightFrom(amounts(vA), vP) * (.7 + .45 * roof) + struck(vP, n) + blaze(vP, n) + torch(vP, n) * 1.3;
  vec3 c = albedo * light;
  vec3 glow = uGlow * uHolo;
  if (!tree) {
    // Light from the streets climbs the walls.
    c += glow * mix(vec3(1.), vec3(1.25, .92, .62), uCrowd * .8) * .26 * exp(-vQ.y * 6.) * (1. - roof);
    c += glow * .085 * roof * smoothstep(.020 + fwidth(edge), .004, edge);
  }
  if (!tree && !shop && roof < .5) {
    float along = dot(vP.xz, vec2(-n.z, n.x));
    vec2 at = vec2(along / .042, vQ.y / .052), cell = floor(at), f = abs(fract(at) - .5), w = fwidth(at);
    float h = h1(cell + vC.y * 57.), seen = smoothstep(1.4, .5, max(w.x, w.y));
    float window = smoothstep(.34, .22, f.x) * smoothstep(.34, .20, f.y);
    float on = step(.74, h) * step(.06, vQ.y) * step(vQ.y, vSize.y - .03);
    c += mix(vec3(1., .74, .42), vec3(.62, .80, 1.), step(.92, h)) * power * mix(.085, on * window * 1.5, seen) * (.6 + .4 * vC.y);
  }
  if (shop) {
    // Free: the whole roof. Busy: a dull ember.
    vec3 free = vec3(.34, .92, 1.), busy = vec3(1., .40, .10);
    float field = roof * smoothstep(.012, .030, edge), wall = (1. - roof) * smoothstep(.02, .10, vQ.y);
    c += power * mix(free * (field * 1.15 + wall * .30), busy * (field * .10 + wall * .03), vC.z);
  }
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

export const CITY_BOXES = [boxVertex(), fragment] as const;
