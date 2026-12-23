/** Metres from one landing of the shaft to the next, and how many there are: one for every year of work. */
export const STOREY = 5.2;
export const STOREYS = 6;
/** The first of them were spent building, the last four leading. Those have warm light, and lie on top. */
const LEADING = 4;
/** Metres from the middle to the wall. The basin is a little wider. */
export const WALL = 5.05;
/** How far a landing sticks out from it. */
const LANDING = 1.3;
/** Metres from the water at the bottom to the glass under the basin. */
export const TOP = STOREY * STOREYS;
/** Degrees from the alcove of one storey to the next, on the way down. The same as TURN in art/shaft.py. */
export const TWIST = 54;

/** Height of a landing over the water. Storey 0 is the one on top. */
export const landing = (storey: number) => TOP - 4.2 - STOREY * storey;

const f = (metres: number) => metres.toFixed(2);

/**
 * Light in the shaft itself, once somebody is down there. No system throws any, so the third picture of
 * the bake holds the light of the alcoves instead. Goes into HALL.
 */
export const WELL_GLSL = /* glsl */ `
// 1 in the shaft, 0 everywhere else. Then the height of the visitor's eyes.
uniform float uWell, uAt;
const float TOP = ${f(TOP)};
// Power comes back from the bottom, tube by tube. Without it a glimmer is left.
float wellPower(float y) { return mix(.07, 1., smoothstep(0., 1.6, uMains - clamp(y / TOP, 0., 1.) * 12.4)); }
// The alcove where the visitor arrives wakes up.
float awake(float y) { return mix(.20, 1., smoothstep(4.4, 1.4, abs(y + .3 - uAt))); }
vec3 wellLight(vec3 a, vec3 p) {
  float leading = smoothstep(${f(landing(LEADING - 1) - 0.6)}, ${f(landing(LEADING - 1) - 0.1)}, p.y);
  vec3 cold = vec3(.52, .70, 1.) * uWarm.g, lamp = mix(cold * .8, uWarm, leading);
  // The light at the work of two storeys is cold as well.
  float bench = step(${f(landing(4) - 0.2)}, p.y) * step(p.y, ${f(landing(2) - 0.3)});
  vec3 alcove = mix(uWarm * vec3(1., 1.05, 1.15), cold * 1.5, bench);
  return (uCool + uBeam * .5) * a.x * .7 + (lamp * a.y * .42 + alcove * a.z * awake(p.y)) * wellPower(p.y);
}`;

/**
 * What lies under the water of the basin: a shaft with a landing and a ring of lamps on every storey.
 * There is no geometry. A round shaft is simple enough to meet with a ray, and only the pixels of the
 * water pay for it. Needs HALL.
 */
export const SHAFT_GLSL = /* glsl */ `
uniform float uDeep;
// Depth of the lamps of storey k, which counts from 1.
float lampsOf(float k) { return k * ${STOREY.toFixed(2)} - 3.9; }
vec3 lampOf(float k) { return k < ${(LEADING + 0.5).toFixed(1)} ? vec3(1., .46, .15) : vec3(.42, .62, 1.); }
// From this place on the water, along a ray that points down.
vec3 shaftBelow(vec2 p, vec3 ray) {
  // Metres to the side for each metre down.
  vec2 way = ray.xz / max(-ray.y, .2);
  float a = max(dot(way, way), 1e-5), b = dot(p, way), c = min(dot(p, p) - ${(WALL * WALL).toFixed(3)}, 0.);
  float wall = (sqrt(b * b - a * c) - b) / a, deep = wall, flat_ = 0., k = 0.;
  for (int i = 1; i <= ${STOREYS}; i++) {
    float y = float(i) * ${STOREY.toFixed(2)} - 1.;
    if (y > wall) break;
    if (length(p + way * y) > ${(WALL - LANDING).toFixed(2)}) { deep = y; flat_ = 1.; k = float(i); break; }
  }
  if (deep > ${(STOREY * STOREYS).toFixed(1)}) return vec3(0.);
  vec2 q = p + way * deep;
  float r = length(q), turn = atan(q.x, -q.y);
  if (flat_ < .5) k = clamp(floor((deep + 1.) / ${STOREY.toFixed(2)}) + 1., 1., ${STOREYS.toFixed(1)});
  float off = abs(deep - lampsOf(k));
  float light, strip = 0.;
  if (flat_ > .5) {
    // Planks of concrete, darker toward the middle, with a bright edge.
    light = .085 * smoothstep(${(WALL - LANDING - 0.4).toFixed(2)}, ${WALL.toFixed(2)}, r) + .16 * smoothstep(.07, .0, r - ${(WALL - LANDING).toFixed(2)});
    light *= .75 + .25 * step(.06, abs(fract(turn * 5.73) - .5));
  } else {
    strip = smoothstep(.075, .035, off);
    light = .20 / (1. + off * off * 2.4);
    // Doorways along the wall.
    float door = abs(fract(turn * .9549 + k * .37) - .5) * 6.6;
    float above = k * ${STOREY.toFixed(2)} - 1. - deep;
    light *= mix(1., .16, smoothstep(.62, .56, door) * step(0., above) * step(above, 2.2));
  }
  // Water takes the red first.
  vec3 left = exp(-(deep / max(-ray.y, .2)) * vec3(.085, .052, .040));
  return lampOf(k) * (light + strip * 2.6) * left * uDeep;
}`;

/** Light in the air of the shaft, along a ray of this length. Needs HALL and the torch. */
export const WELL_AIR = /* glsl */ `
vec3 wellAir(vec3 eye, vec3 r, float l) {
  // What comes through the glass thins out on the way down.
  float from = exp((eye.y - TOP) / 7.), to = exp((eye.y + r.y * l - TOP) / 7.);
  float sum = abs(r.y) < .02 ? from * l : (to - from) * 7. / r.y;
  vec3 c = (uCool * .7 + uBeam * .3) * sum * .010;
  // Damp air in front of the lamps.
  c += uWarm * wellPower(eye.y) * (1. - exp(-l * .05)) * .0035;
  vec3 p = eye + r * l;
  float mist = exp(-max(p.y, 0.) * .8) * fbm(p.xz * .5 + vec2(uT * .05, uT * .03));
  return c + torchlight(eye, r, l) + uCool * .03 * mist;
}`;
