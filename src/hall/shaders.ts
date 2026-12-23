import { DOORS_GLSL } from "./doors";
import { LAMPS } from "./lamps";
import { WELL_AIR, WELL_GLSL } from "./shaft";
import { NODE_TURN } from "./shapes";

/** GLSL shared by everything that stands in the hall. */
export const MAX_NODES = 8;
export const MAX_LINKS = 10;

const [COS, SIN] = [Math.cos(NODE_TURN).toFixed(4), Math.sin(NODE_TURN).toFixed(4)];

export const HALL = /* glsl */ `
uniform float uT, uLines, uWave, uPulse, uHolo, uBeamSteps, uStir, uRain, uFlash, uMains, uRippled;
uniform vec4 uStrike, uBlaze, uTorch;
uniform vec3 uBlazeTint, uTorchAt;
uniform vec3 uGlow, uCool, uBeam, uWarm, uLightScale, uLampTint;
uniform vec4 uN[${MAX_NODES}]; // x busy, y down, z overloaded, w instances
uniform vec2 uLamps[${LAMPS}]; // x brightness, y heat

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

const vec3 OCULUS = vec3(0., 12.9, -1.5);
const float OCULUS_R = 5.6;
const vec3 MOONWARD = vec3(9.3, 8.2, 8.6);

// Baked light comes as cube roots of moonlight, lamps and the glow of the system, in that order.
// Clamped, because multisampling reads past the edge of thin triangles, and the cube turns that
// into a pixel hundreds of times too bright or too dark.
vec3 amounts(vec3 stored) {
  stored = clamp(stored, 0., 1.);
  return stored * stored * stored * uLightScale;
}
${WELL_GLSL}
// Metres from where the opening begins: the middle of the system, or the storey of the visitor.
float reached(vec3 p) { return length(p - vec3(0., mix(2., uAt, uWell), 0.)); }
// 1 where the mains or the emergency supply reach, 0 in a power cut. It comes back from the left.
float mains(vec3 p) {
  if (uWell > .5) return wellPower(p.y);
  return smoothstep(0., 1., uMains - clamp(atan(p.x, -p.z) / .314159 + 6.5, 0., ${LAMPS - 1}.));
}
${DOORS_GLSL}
// All lamps were baked into one picture. The nearest one gives most of the light at a wall, so
// dimming by direction looks like switching off single lamps. In the middle they all count alike.
vec3 lampLight(vec3 p) {
  float a = clamp(atan(p.x, -p.z) / .314159 + 6.5, 0., ${LAMPS - 1}.);
  int i = int(min(a, ${LAMPS - 2}.));
  vec2 near = mix(uLamps[i], uLamps[i + 1], smoothstep(.25, .75, a - float(i)));
  vec2 all = (uLamps[3] + uLamps[5] + uLamps[8] + uLamps[10]) * .25;
  vec2 l = mix(all, near, smoothstep(3., 9., length(p.xz)));
  vec3 light = uWarm * uLampTint * l.x * mix(vec3(1.), vec3(1.3, .66, .30), l.y);
  // Behind the wall no lamp of the hall counts, only what burns behind this door.
  float beyond = smoothstep(15.2, 17.5, length(p.xz));
  return beyond > 0. ? mix(light, uWarm * behindDoor(p), beyond) : light;
}
// The bake holds the beam and the light of the sky in one number. Only the beam gets this bright.
vec3 skyLight(float a) { return mix(uCool, uBeam, smoothstep(.10, .45, a / uLightScale.x)) * a; }
vec3 lightFrom(vec3 a, vec3 p) {
  if (uWell > .5) return wellLight(a, p);
  // No sky behind the wall: the bake has the passages stand in the open, where the moon shines on them.
  float open = 1. - .96 * smoothstep(15.1, 15.5, length(p.xz));
  return skyLight(a.x) * open + lampLight(p) * a.y + uGlow * uHolo * a.z;
}
// What the torch sends toward a point: a bright middle, a cone around it, and a little beside that.
const vec3 TORCH = vec3(1., .93, .80);
float cone(vec3 way) {
  float c = dot(way, uTorch.xyz);
  return uTorch.w * (.56 * smoothstep(.9915, .9985, c) + .40 * smoothstep(.9745, .9815, c) + .04 * smoothstep(.76, .975, c));
}`;

/** Where the shapes stand, see `uMid`. */
export const STANDING = /* glsl */ `
uniform vec3 uMid[${MAX_NODES}], uBulk[${MAX_NODES}];
uniform int uStand;
// Into the view in which the shapes stand straight, and back. uMid is stored like this.
vec3 facing(vec3 v) { return vec3(v.x * ${COS} - v.z * ${SIN}, v.y, v.x * ${SIN} + v.z * ${COS}); }
vec3 unfacing(vec3 v) { return vec3(v.x * ${COS} + v.z * ${SIN}, v.y, v.z * ${COS} - v.x * ${SIN}); }`;

/** Needs HALL. */
const SHADE = /* glsl */ `
${STANDING}
// How much of the hot light gets past the shapes to this point. The second vector leads to the light.
// Both are turned with facing().
float past(vec3 p, vec3 to, float d2) {
  float a = 1., per = 1. / d2;
  for (int k = 0; k < ${MAX_NODES}; k++) {
    if (k >= uStand) break;
    // Where the ray to the light passes the shape, and how far off.
    vec3 off = uMid[k] - p;
    float t = clamp(dot(off, to) * per, 0., .98);
    vec3 q = (off - to * t) * uBulk[k];
    q *= q;
    // The further behind the shape, the softer the edge.
    float soft = .05 + .42 * t;
    a *= smoothstep(1. - soft, 1. + soft, sqrt(sqrt(dot(q, q))));
  }
  return a;
}`;

/** The same, plus what every surface needs: distance haze and the wave that builds the room. */
export const HALL_FRAGMENT = /* glsl */ `
${HALL}
vec3 fog(vec3 c, vec3 p, vec3 eye) {
  // Air starts to count behind the system, about 9 m out. Far walls sink back, the system does not.
  float far = max(length(p - eye) - 9., 0.);
  // Thicker near the ground, so the lamps glow through it and the oculus stays crisp.
  float air = 1. - exp(-far * mix(.075, .035, smoothstep(0., 9., p.y)));
  return mix(c, uCool * .022, air);
}
${SHADE}
// The light of sparks, or of calls that pile up. It hangs among the shapes, so their shadows fall on
// the walls many times as large.
vec3 blaze(vec3 p, vec3 n) {
  if (uBlaze.w < .004) return vec3(0.);
  vec3 to = uBlaze.xyz - p;
  float d2 = dot(to, to), a = max(dot(n, to) / sqrt(d2), 0.) * uBlaze.w * 74. / (d2 + 26.);
  return a < .003 ? vec3(0.) : uBlazeTint * a * mix(.12, 1., past(facing(p), facing(to), d2));
}
// The torch is held beside the eye, so what stands in its light throws a shadow that can be seen.
vec3 torch(vec3 p, vec3 n) {
  if (uTorch.w < .004) return vec3(0.);
  vec3 to = uTorchAt - p;
  float d2 = dot(to, to), d = sqrt(d2), a = max(dot(n, to) / d, 0.) * cone(-to / d) * 4300. / (d2 + 290.);
  // The walls of the shaft are close.
  a *= 1. - .72 * uWell;
  return a < .003 ? vec3(0.) : TORCH * a * mix(.05, 1., past(facing(p), facing(to), d2));
}
// Metres inside the drawing that a visitor holds open. Below 0 the room is finished. The rim is made of
// small tiles of its grid, which turn one by one.
uniform vec4 uPlan;
float drawing(vec3 p) {
  if (uPlan.w < .01) return -1.;
  float d = length(p - uPlan.xyz), rim = min(uPlan.w * .11, .7);
  if (d > uPlan.w + rim) return -1.;
  vec3 tile = floor(vec3(length(p.xz) * 4., p.y * 4., atan(p.x, -p.z) / ${(Math.PI / 100).toFixed(5)}));
  return uPlan.w - d + (h1(tile.xy + tile.z * 7.) * 2. - 1.) * rim;
}
// One family of lines, a pixel wide wherever they are. The fourth number says how often a line is bold.
float ruled(float x, float bold) {
  float w = fwidth(x) * .75, near = abs(fract(x + .5) - .5), far = abs(fract(x / bold + .5) - .5) * bold;
  // Lines closer than a few pixels would only be a grey haze.
  return (1. - smoothstep(w * .4, w * 1.6, near)) * smoothstep(.5, .12, w) * .35 + (1. - smoothstep(w * .6, w * 2., far));
}
// The paper: rings, storeys and spokes, like the hall itself, and the two centre lines of the hand.
vec4 paper(vec3 p, vec3 n, float inside) {
  float r = length(p.xz), a = atan(p.x, -p.z);
  vec3 out_ = vec3(p.x, 0., p.z) / max(r, .01);
  // Lines only show on surfaces that cross them.
  float ring = smoothstep(.25, .6, 1. - pow(dot(n, out_), 2.)), storey = smoothstep(.25, .6, 1. - n.y * n.y);
  float spoke = smoothstep(.25, .6, 1. - pow(dot(n, vec3(-out_.z, 0., out_.x)), 2.)) * smoothstep(.8, 2.4, r);
  float grid = max(max(ruled(r * 2., 4.) * ring, ruled(p.y * 2., 4.) * storey), ruled(a / ${(Math.PI / 100).toFixed(5)}, 5.) * spoke);
  float hand = atan(uPlan.x, -uPlan.z), turn = abs(a - hand);
  turn = min(turn, 6.28319 - turn) * r;
  float w = max(fwidth(p.x) + fwidth(p.y) + fwidth(p.z), .004) * .7;
  float level = abs(n.y) > .7 ? abs(r - length(uPlan.xz)) : abs(p.y - uPlan.y);
  float along = abs(n.y) > .7 ? r : p.y;
  // A long dash and a dot, as centres are drawn.
  float dash = step(.12, abs(fract(along * .8) - .5)), dash2 = step(.12, abs(fract(a * r * .8) - .5));
  float centre = max(smoothstep(w * 1.6, w * .6, turn) * dash, smoothstep(w * 1.6, w * .6, level) * dash2);
  float facing = abs(dot(n, normalize(cameraPosition - p)));
  vec3 c = vec3(.006, .016, .042) * (.55 + .75 * facing) + vec3(.05, .12, .30) * grid * .55 + vec3(.55, .80, 1.) * centre * .7;
  // Freshly turned tiles still glow.
  c += vec3(.10, .22, .52) * smoothstep(min(uPlan.w * .10, .6), 0., inside) * .55;
  // More than 1 tells the lens to keep it sharp.
  return vec4(c, 1.2);
}
// Surfaces only exist inside the wave. uPulse is the fainter ring sent on a system change.
float band(float d) {
  float a = smoothstep(uWave - 1.6, uWave, d) * step(d, uWave) * step(uWave, 50.);
  float b = smoothstep(uPulse - 1.1, uPulse, d) * step(d, uPulse) * smoothstep(34., 4., uPulse);
  // Whoever falls in sees the wave from above, whole. As bright as from the side it would be a white disc.
  a *= mix(1., .24, smoothstep(4.6, 6.2, cameraPosition.y));
  return a * 1.2 + b * .35;
}`;

/** Needs HALL. */
export const MOON = /* glsl */ `
// Moonlight at a point in the air, with the shadows of the bars across the oculus.
float moonAt(vec3 p) {
  vec2 q = p.xz - OCULUS.xz + MOONWARD.xz / MOONWARD.y * (OCULUS.y - p.y);
  float edge = smoothstep(OCULUS_R, OCULUS_R - .5, length(q));
  vec2 g = abs(vec2(mod(q.x, 2.2), mod(q.y + 1.5, 3.)) - vec2(1.1, 1.5));
  return edge * smoothstep(.16, .42, g.x) * smoothstep(.16, .42, g.y);
}`;

/** Light hanging in the air: the moon beam and the glow around the system. Drawn once, small. */
export const AIR_LIGHT = /* glsl */ `
${HALL}
${SHADE}
${MOON}
float beam(vec3 eye, vec3 ray, float far) {
  // In coordinates sheared along the moonlight, the beam is an upright cylinder.
  vec2 k = MOONWARD.xz / MOONWARD.y;
  vec2 o = eye.xz - OCULUS.xz + k * (OCULUS.y - eye.y), d = ray.xz - k * ray.y;
  float a = dot(d, d), b = dot(o, d), c = dot(o, o) - OCULUS_R * OCULUS_R, h = b * b - a * c;
  if (h <= 0.) return 0.;
  h = sqrt(h);
  float from = max((-b - h) / a, 0.), to = min((-b + h) / a, far);
  // Over the roof the light is everywhere, and no beam.
  float roof = (OCULUS.y + 1.5 - eye.y) / (abs(ray.y) < 1e-4 ? 1e-4 : ray.y);
  if (ray.y > 0.) to = min(to, roof);
  else from = max(from, roof);
  if (to <= from) return 0.;
  if (uBeamSteps < 1.) return (to - from) * .5;
  float dt = (to - from) / uBeamSteps, sum = 0.;
  float t = from + dt * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + floor(uT * 24.)) * 43758.5);
  for (float i = 0.; i < uBeamSteps; i++, t += dt) sum += moonAt(eye + ray * t);
  return sum * dt;
}
// The hot light in the wet air, with the shadows of the shapes in it: shafts that fan out between them.
vec3 blazing(vec3 eye, vec3 r, float l) {
  if (uBlaze.w < .004) return vec3(0.);
  float at = dot(uBlaze.xyz - eye, r), off = max(length(uBlaze.xyz - eye - r * at), .22);
  float from = atan(-at / off), to = atan((l - at) / off), seen = .66;
  // Without steps there are no shafts, and as much light would only be fog.
  if (uBeamSteps >= 1.) {
    // Steps at equal angles around the light: each one stands for as much light as the next.
    float step_ = 1. / uBeamSteps;
    float x = step_ * fract(sin(dot(gl_FragCoord.xy, vec2(39.346, 11.135)) + floor(uT * 24.)) * 43758.5);
    seen = 0.;
    vec3 here = facing(eye + r * at), along = facing(r) * off, light = facing(uBlaze.xyz);
    for (float i = 0.; i < uBeamSteps; i++, x += step_) {
      vec3 p = here + along * tan(mix(from, to, x)), way = light - p;
      seen += past(p, way, max(dot(way, way), .01)) * step_;
    }
  }
  // It fades more slowly than real light, so that the shafts reach the walls.
  return uBlazeTint * uBlaze.w * (to - from) * pow(off, -.55) * seen * seen * (.076 + .028 * uRain);
}
// The cone of the torch in the damp air, with the shadows of the shapes in it.
vec3 torchlight(vec3 eye, vec3 r, float l) {
  if (uTorch.w < .004) return vec3(0.);
  float steps = max(uBeamSteps, 5.), sum = 0.;
  float x = fract(sin(dot(gl_FragCoord.xy, vec2(21.317, 47.853)) + floor(uT * 24.)) * 43758.5);
  for (float i = 0.; i < steps; i++) {
    // More steps close to the hand, where the cone is narrow and bright.
    float t = (i + x) / steps, far = l * t * t;
    vec3 p = eye + r * far, to = uTorchAt - p;
    float d2 = max(dot(to, to), .01), light = cone(-to / sqrt(d2));
    if (light > .01) sum += light * past(facing(p), facing(to), d2) * 2. * t / (d2 + 9.);
  }
  return TORCH * sum * l / steps * .42;
}
${WELL_AIR}
// Out of the oculus the light of the hall rises into the damp night, and gets lost there.
uniform vec3 uUp;
uniform float uOver;
vec3 rising(vec3 eye, vec3 r, float l) {
  if (uOver < .01) return vec3(0.);
  vec2 off = eye.xz - OCULUS.xz;
  float flat_ = max(dot(r.xz, r.xz), .02), t = clamp(-dot(off, r.xz) / flat_, 0., l);
  vec3 p = eye + r * t;
  float up = p.y - OCULUS.y - 1., wide = OCULUS_R * (.62 + max(up, 0.) * .045);
  float d = length(p.xz - OCULUS.xz) / wide;
  float smoke = .55 + .9 * fbm(vec2(atan(p.x, p.z) * 1.5, p.y * .33 - uT * .16) + 5.);
  return uUp * uOver * exp(-d * d) * exp(-max(up, 0.) * .15) * smoothstep(-1., .8, up) * smoke * .085 / sqrt(flat_);
}
vec3 airLight(vec3 eye, vec3 r, float l) {
  if (uWell > .5) return wellAir(eye, r, l);
  vec3 c = uBeam * beam(eye, r, l) * .018;
  vec3 m = vec3(clamp(eye.x + r.x * 12., -3., 3.), 3.3, 0.) - eye;
  float along = dot(m, r), away = max(length(m - r * along), .5);
  c += uGlow * uHolo * (atan((l - along) / away) + atan(along / away)) / away * .017;
  c += blazing(eye, r, l) + torchlight(eye, r, l);
  // Mist over the water, drifting. Rain beats more of it out of the basin.
  vec3 p = eye + r * l;
  float mist = exp(-max(p.y, 0.) * 1.1) * smoothstep(9., 3., length(p.xz)) * fbm(p.xz * .5 + vec2(uT * .05, uT * .03));
  return c + (uCool * .012 + uGlow * uHolo * .010) * mist * (1. + 1.6 * uRain);
}`;

/** For meshes with a lightmap. `more` declares, `also` and `last` do what only one of them needs. */
export const surfaceVertex = (more = "", also = "", last = "") => /* glsl */ `
${more}
attribute vec2 aLight;
varying vec3 vP, vN;
varying vec2 vL;
void main() {
  vP = position;
  vN = normal;
  vL = aLight;
  ${also}
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
  ${last}
}`;

/** The wall with the entrance: metres from the middle. Its pillars and lamps begin at about 13.8. */
export const BEFORE_FRONT = 13.2;
/** True for a point on that side of the building, while the camera stands behind it, and not over the roof. */
export const LEFT_OUT = /* glsl */ `
bool leftOut(vec3 p, float from) {
  return p.z > from && cameraPosition.z > 0. && cameraPosition.y < 12. && length(cameraPosition.xz) > ${BEFORE_FRONT.toFixed(1)};
}
const vec4 NOWHERE = vec4(0., 0., -2., 1.);`;
/** Shelves and racks beyond this belong to it. */
export const FRONT_BAYS = "6.3";

export const SURFACE = /* glsl */ `
uniform sampler2D tCool, tWarm, tHolo;
uniform sampler2D tConcrete; // r and b: slope, g: colour
varying vec3 vP, vN;
varying vec2 vL;

vec3 bakedAt(vec2 uv) { return amounts(vec3(texture2D(tCool, uv).r, texture2D(tWarm, uv).r, texture2D(tHolo, uv).r)); }

// How much a small tilt of the surface catches a light, against the flat surface that was baked.
float tilt(vec3 flat_, vec3 bumped, vec3 to) {
  to = normalize(to);
  return clamp((max(dot(bumped, to), 0.) + .22) / (max(dot(flat_, to), 0.) + .22), .3, 2.2);
}
// The lamps stand in a ring, one at the foot of every fin, so the nearest one is easy to find.
vec3 lampNear(vec3 p) {
  // In the shaft they hang under the next landing.
  if (uWell > .5) return vec3(normalize(p.xz + .001) * 4.4, ceil((p.y - .7) / 5.2) * 5.2 + .7).xzy;
  float a = atan(p.x, -p.z), s = .314159;
  a = (floor(a / s) + .5) * s;
  return vec3(12.1 * sin(a), .4, -12.1 * cos(a));
}
// Metres along the surface, for the tiling concrete.
vec2 across(vec3 p, vec3 n, out vec3 u, out vec3 v) {
  if (abs(n.y) > .7) { u = vec3(1., 0., 0.); v = vec3(0., 0., 1.); return p.xz; }
  u = normalize(cross(vec3(0., 1., 0.), n));
  v = cross(n, u);
  if (uWell > .5 && abs(length(p.xz) - 5.) < .12) {
    // The wall of the shaft is round, and 32 m around eight tiles fit. Where one angle jumps, the other does not.
    float a = atan(p.x, -p.z), b = atan(-p.x, p.z);
    return vec2((fwidth(a) < fwidth(b) + .001 ? a : b) * -5.093, p.y);
  }
  return vec2(dot(p, u), p.y / max(v.y, .3));
}
const float CAUSTICS = .9;
// Light of the system thrown back by the basin: a slow net of bright lines on whatever faces the
// water. It takes the colour of the system, so a failure ripples red up the walls.
vec3 caustics(vec3 p, vec3 n) {
  // The cheapest quality rung that drops the beam shadows drops this as well.
  if (uBeamSteps < 1.) return vec3(0.);
  vec3 to = vec3(p.x, 0., p.z);
  // Under the glass the light comes from above, through the same water.
  if (uWell > .5 && p.y > 15.) {
    vec2 at = vec2(atan(p.x, -p.z) * 6., p.y * .55) + (vec2(ns(p.xy * .7 + uT * .11), ns(p.zy * .7 - uT * .13)) - .5) * 1.4;
    float b = abs(ns(at + uT * vec2(.16, .22)) - ns(at * 1.07 + 7.3 - uT * vec2(.19, .12)));
    return uCool * pow(1. - b, 14.) * smoothstep(TOP - 13., TOP, p.y) * .55;
  }
  // Leaves from the near half of the basin, 5.3 m wide.
  to = to * min(3.5 / max(length(to), .01), 1.) - p;
  float far = length(to);
  // Strongest low on the fins. By 9 m the lines have spread into plain light.
  float reach = max(dot(n, to / far), 0.) * smoothstep(9., 1.5, p.y) * smoothstep(17., 6., far);
  if (reach < .01) return vec3(0.);
  // Unrolled around the basin. Lines grow with height, as the reflected rays fan out.
  vec2 q = vec2(atan(p.x, -p.z) * 11., p.y * .8) * mix(1.5, .8, smoothstep(0., 8., p.y));
  if (n.y < -.7) q = p.xz * 1.3;
  q += (vec2(ns(q * .7 + uT * .11), ns(q * .7 - uT * .13)) - .5) * 1.4;
  // Two drifting noises are equal along closed, wandering lines: the net seen under moving water.
  float a = abs(ns(q + uT * vec2(.16, .22)) - ns(q * 1.07 + 7.3 - uT * vec2(.19, .12)));
  float net = pow(1. - a, 14.) + .5 * pow(1. - a, 4.);
  // Waves gather the light into brighter lines.
  return (uGlow * uHolo + uCool * mix(.25, .10, uWell)) * net * reach * uRippled * (1. + uStir * 1.5);
}
// Lightning in the hall is a lamp above the rig for a moment. The ring of the rig stands between it and
// the wall, and throws a band of shadow all the way around.
vec3 struck(vec3 p, vec3 n) {
  if (uFlash < .01) return vec3(0.);
  vec3 to = vec3(uStrike.x, 8.9, uStrike.z) - p;
  float d = length(to), a = max(dot(n, to / d), 0.) * 260. / (d * d + 12.);
  if (p.y < 7.6) a *= smoothstep(.12, .5, abs(length(p.xz + to.xz * (7.6 - p.y) / to.y) - 3.6));
  return vec3(.72, .85, 1.) * uFlash * a;
}
vec3 relit(vec3 stored, vec3 n, vec3 bumped) {
  stored.x *= tilt(n, bumped, mix(OCULUS, vec3(0., TOP + 4., 0.), uWell) - vP);
  stored.y *= tilt(n, bumped, lampNear(vP) - vP);
  if (uWell < .5) stored.z *= tilt(n, bumped, vec3(clamp(vP.x, -3., 3.), 3., 0.) - vP);
  return lightFrom(stored, vP) + struck(vP, bumped);
}`;

/** Colour of a node at work: moon blue with room to spare, amber as it nears its limit. */
/**
 * A service that comes back climbs out of the water. 0 is where it lay, 1 is home. `sunk` says how
 * many metres of the way up are still missing.
 */
export const RISING = /* glsl */ `
uniform float uRise[${MAX_NODES}];
float sunk(int k, float homeY, float tall) {
  return (homeY + tall * .5 + .1) * (1. - smoothstep(.22, 1., uRise[k]));
}`;

export const WORKING = /* glsl */ `
vec3 working(float busy) {
  return mix(vec3(.62, .76, 1.), vec3(1., .74, .44), smoothstep(.6, .98, busy));
}`;

export const DOT_FRAGMENT = /* glsl */ `
varying vec4 vC;
void main() {
  float a = smoothstep(.5, .12, length(gl_PointCoord - .5));
  // Surfaces leave alpha at 1. What these add on top tells the lens to keep them sharp.
  gl_FragColor = vec4(vC.rgb, 1.) * vC.a * a;
}`;

/**
 * Opaque and depth-tested, so near beads hide far ones and shapes read as solid. Alpha of the colour is 1
 * for a bead in focus and 0 for a disc of light, which is even, brighter at its rim, and lets light through.
 */
export const BEAD_FRAGMENT = /* glsl */ `
varying vec4 vC;
void main() {
  vec2 q = gl_PointCoord - .5;
  float r = length(q);
  if (r > .5) discard;
  float shade = mix(.55 + .45 * smoothstep(.30, .46, r), 1.1 - r * .9 - q.y * .35, vC.a);
  gl_FragColor = vec4(vC.rgb * shade, smoothstep(.5, .38, r) * mix(.62, 1., vC.a));
}`;
