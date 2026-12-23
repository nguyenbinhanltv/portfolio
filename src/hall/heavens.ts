/** The sky, as it is seen through the oculus and from the roof. Needs HALL. */
export const HEAVENS = /* glsl */ `
uniform float uNight;
// Clouds drift 90 m up, in two layers that slide over each other.
float cloudAt(vec3 eye, vec3 ray) {
  vec2 at = (eye + ray * (90. - eye.y) / max(ray.y, .05)).xz;
  vec2 wind = uT * vec2(.9, .35);
  return smoothstep(.34, .72, fbm(at * .021 + wind * .021) * .72 + fbm(at * .055 - wind * .03 + 9.) * .36);
}
vec3 heavens(vec3 ray, float cloud) {
  // They are brightest on the side of the moon or the sun.
  float side = .5 + .5 * dot(ray, normalize(MOONWARD));
  vec3 c = uCool * mix(.032, .055 + .30 * side * side, cloud) + uBeam * cloud * pow(side, 6.) * .05;
  // Stars between the clouds.
  vec2 grid = ray.xz / (.35 + ray.y) * 46., cell = floor(grid);
  float h = h1(cell + 3.7);
  vec2 off = fract(grid) - .5 - (vec2(h1(cell + 11.), h1(cell + 23.)) - .5) * .7;
  float size = .035 + .05 * fract(h * 57.);
  float star = step(.62, h) * smoothstep(size, 0., length(off)) * (.75 + .25 * sin(uT * (1. + h * 3.) + h * 90.));
  return c + vec3(.80, .88, 1.) * star * (1. - cloud) * uNight * 1.5;
}`;
