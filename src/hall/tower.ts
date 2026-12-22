/** The heading of About as a building: one storey a year, lit from the year the leading began. */
const YEARS = 6;
const LEADING = 4;

/**
 * A twisting tower on the water, worked out from the seed of each dot, so it needs no data of its
 * own. Sizes are metres. The lamp ring hangs at 7 m, and the roof stays well below it.
 */
export const TOWER_GLSL = /* glsl */ `
const float STOREY = .78, FOOT = .16;
// Between a square and a circle. The normal follows the same curve.
vec2 plan(float a, out vec2 n) {
  vec2 d = vec2(cos(a), sin(a)), q = abs(d);
  n = normalize(sign(d) * q * q * q * q + 1e-5);
  return d / pow(pow(q.x, 5.) + pow(q.y, 5.), .2);
}
vec3 tower(vec4 seed, float time, out vec3 n, out float level, out float warm) {
  // The seeds already place the dots elsewhere, so mix them again.
  vec4 r = fract(seed * vec4(61.7, 83.1, 47.3, 71.9) + seed.wxyz * 13.7);
  float a = r.z * 6.28318, reach, up;
  vec2 flat_ = vec2(0.);
  float slab = floor(r.x * ${YEARS + 1}.), storey = floor(r.x * ${YEARS}.);
  bool edge = r.y < .46, plate = !edge && r.y < .66, column = !edge && !plate && r.y < .88;
  if (edge || plate) {
    level = slab;
    up = slab + (r.w - .5) * .10;
    reach = edge ? 1. : sqrt(r.w);
  } else {
    level = storey;
    up = storey + r.w;
    // Fourteen columns behind the edge of the slabs, or the core in the middle.
    if (column) a = (floor(r.z * 14.) + .5 + (fract(r.z * 14.) - .5) * .12) / 14. * 6.28318;
    reach = column ? .84 : .30;
  }
  vec2 at = plan(a, flat_) * reach * mix(1.42, 1.0, up / ${YEARS}.);
  n = plate ? vec3(0., 1., 0.) : vec3(flat_.x, 0., flat_.y);
  // Each storey stands a little turned against the one below. The whole tower turns slowly.
  float turn = up * .17 + time * .07, s = sin(turn), c = cos(turn);
  at = vec2(at.x * c - at.y * s, at.x * s + at.y * c);
  n.xz = vec2(n.x * c - n.z * s, n.x * s + n.z * c);
  // Light from the core of the upper storeys, on the core itself and fading toward the edge.
  float first = ${YEARS - LEADING}.;
  float lit = step(first, level) * (edge || plate ? step(level, ${YEARS}.) : 1.);
  warm = lit * (column ? .55 : edge ? .30 : plate ? mix(1.1, .25, reach) : 1.25);
  return vec3(at.x, FOOT + up * STOREY, at.y);
}`;
