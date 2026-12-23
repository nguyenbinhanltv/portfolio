/** Metres from one landing of the shaft to the next, and how many there are: one for every year of work. */
const STOREY = 5.2;
const STOREYS = 6;
/** The first of them were spent building, the last four leading. Those have warm light, and lie on top. */
const LEADING = 4;
/** Metres from the middle to the wall. The basin is a little wider. */
const WALL = 5.05;
/** How far a landing sticks out from it. */
const LANDING = 1.3;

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
