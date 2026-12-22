/** GLSL shared by everything that stands in the hall. */
export const MAX_NODES = 8;
export const MAX_LINKS = 10;

export const PLAIN_VERTEX = /* glsl */ `
varying vec3 vP, vN;
void main() {
  vP = position;
  vN = normal;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}`;

export const HALL = /* glsl */ `
uniform float uT, uLines, uWave, uPulse, uSlit, uHolo;
uniform vec3 uGlow;
uniform vec4 uN[${MAX_NODES}]; // x busy, y down, z overloaded, w instances

float h1(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float ns(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  return ns(p) * .5 + ns(p * 2.03) * .25 + ns(p * 4.1) * .125 + ns(p * 8.3) * .0625;
}

const vec3 CENTRE = vec3(0., 2., 0.);
const vec3 SLIT = vec3(0., 4.2, -33.);

// The tall door at the far end, treated as a vertical line light.
vec3 doorLight(vec3 p, vec3 n) {
  vec3 d = vec3(0., clamp(p.y, .2, 8.4), -33.) - p;
  float l = length(d);
  d /= l;
  return vec3(.72, .86, 1.) * uSlit * max(dot(n, d) * .85 + .15, 0.) * 26. / (6. + l * l * .16);
}
// What the particles throw back onto the room.
vec3 modelLight(vec3 p, vec3 n) {
  vec3 d = vec3(clamp(p.x, -3.5, 3.5), 2.8, 0.) - p;
  float l = length(d);
  d /= l;
  return uGlow * uHolo * max(dot(n, d) * .7 + .3, 0.) * 2.2 / (2. + l * l);
}
// Fog glows toward the door and pools near the floor.
vec3 fog(vec3 c, vec3 p, vec3 eye) {
  vec3 r = p - eye;
  float l = length(r);
  float toward = pow(max(dot(r / l, normalize(SLIT - eye)), 0.), 22.);
  float low = exp(-max(p.y, 0.) * .8) * (.5 + fbm(p.xz * .22 + vec2(uT * .03, uT * .05)));
  float a = 1. - exp(-l * (.0125 + .02 * low));
  return mix(c, vec3(.006, .012, .016) + vec3(.060, .112, .135) * toward * uSlit, a);
}
// Surfaces only exist inside the wave. uPulse is the fainter ring sent on a system change.
float band(float d) {
  float a = smoothstep(uWave - 1.6, uWave, d) * step(d, uWave) * step(uWave, 50.);
  float b = smoothstep(uPulse - 1.1, uPulse, d) * step(d, uPulse) * smoothstep(34., 4., uPulse);
  return a * 1.2 + b * .35;
}`;

export const DOT_FRAGMENT = /* glsl */ `
varying vec4 vC;
void main() {
  float a = smoothstep(.5, .12, length(gl_PointCoord - .5));
  gl_FragColor = vec4(vC.rgb * vC.a * a, 1.);
}`;
