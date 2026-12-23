/** Timber. Needs `h1` and the picture of the concrete, which gives it its grain. */
export const TIMBER = /* glsl */ `
// The colour of boards laid side by side: q.x metres across them, q.y along them. The gap between two of
// them comes back in seam, 1 in its middle.
vec3 timber(vec2 q, float wide, float seed, out float seam) {
  float b = floor(q.x / wide), own = h1(vec2(b, seed)), w = fwidth(q.x) / wide;
  // Drawn out along the board, the stains of the concrete are its rings.
  vec2 g = vec2(q.x * .8 + own * 7.3, q.y * .05 + own * 3.1);
  float rings = texture2D(tConcrete, g).g - .5, fine = texture2D(tConcrete, g * vec2(5.1, 3.7)).g - .5;
  float off = min(fract(q.x / wide), 1. - fract(q.x / wide)), gap = .004 / wide;
  // Far away a gap is thinner than a pixel, and only darkens the wall a little.
  seam = smoothstep(gap + w, gap, off) * clamp(gap * 2.2 / (w + .001), .12, 1.);
  float tone = clamp(.42 + rings * 1.7 + fine * 1.1 + (own - .5) * .55, 0., 1.);
  return mix(vec3(.158, .096, .054), vec3(.415, .288, .178), tone) * (1. - .8 * seam);
}`;
