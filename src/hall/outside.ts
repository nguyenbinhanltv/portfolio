import * as THREE from "three";
import type { HallAssets } from "./assets";
import { HEAVENS } from "./heavens";
import { seededRandom } from "./random";
import { HALL, SURFACE, surfaceVertex } from "./shaders";
import type { Sky } from "./sky";
import { STORMLIGHT } from "./storm";
import { ADDITIVE, type Uniforms } from "./uniforms";

/**
 * What lies over the hall: its roof as a terrace on a mountainside, and the valley below. It stands on the
 * building itself, in the same metres, so the oculus is a way in and out. See art/surface.py.
 */

/** The same as in art/surface.py: the height of the terrace, and the lamps around it in degrees. */
export const ROOF = 13.9;
const POSTS = [-82, -47, 47, 82, 131, 229];
const [POST_FAR, POST_HIGH] = [10.8, 17.37];
/** Eyes above this see the terrace. From below, the oculus only shows the sky. */
export const LOOKS_OUT = 12.2;
/** Under the moon and in the open air the eye is more used to light than in the hall. */
const USED = 0.21;
/** Sodium lamps, and drops on the terrace in a downpour. */
const SODIUM = new THREE.Vector3(1, 0.56, 0.2).multiplyScalar(2.3);
const DROPS = 900;

const OPEN_AIR = /* glsl */ `
${HEAVENS}
uniform vec3 uUp, uPosts;
const float ROOF = ${ROOF.toFixed(1)};
// Thin on the mountain, and thicker down in the valley.
vec3 haze(vec3 c, vec3 p) {
  float far = length(p - cameraPosition);
  return mix(c, uCool * mix(.075, .040, uNight), 1. - exp(-far * mix(.026, .0075, smoothstep(-14., 14., p.y))));
}
vec3 openLight(vec3 a) { return (skyLight(a.x) * mix(.46, 1., uNight * uNight) + uCool * uFlash * .5) * ${USED.toFixed(2)} + uPosts * a.y + uUp * a.z; }`;

/** The terrace, the walls around it, and the slope. */
const groundFragment = /* glsl */ `
${HALL}
${SURFACE}
${OPEN_AIR}
uniform float uSoil, uDamp;
uniform vec3 uPostAt[${POSTS.length}];
// Rings of the drops that fall into the puddles.
vec2 pelted(vec2 p) {
  vec2 sum = vec2(0.);
  for (float i = 0.; i < 2.; i++) {
    vec2 q = p * (2.6 + i * 1.3) + i * 7.7, cell = floor(q);
    float h = h1(cell + i * 31.), clock = uT * 1.7 + h * 9., t = fract(clock);
    vec2 to = fract(q) - .5 - (vec2(h1(cell + floor(clock)), h1(cell + floor(clock) + 5.)) - .5) * .4;
    float d = length(to);
    sum += to / max(d, .01) * sin(clamp((d - t * .46) * 40., -3.14, 3.14)) * (1. - t) * smoothstep(.5, .3, d);
  }
  return sum;
}
void main() {
  vec3 n = normalize(vN), u, v, up = vec3(0., 1., 0.);
  vec2 q = across(vP, n, u, v);
  vec3 concrete = texture2D(tConcrete, q * .25).rgb - .5;
  float wide = texture2D(tConcrete, q.yx * .061 + .37).g - .5, wet = 0.;
  vec3 stored = bakedAt(vL), eye = normalize(vP - cameraPosition), albedo;
  vec2 bump = concrete.rb * 1.9;
  if (uSoil > .5) {
    float patches = fbm(vP.xz * .32), fine = fbm(vP.xz * 2.3);
    float rock = smoothstep(.10, .26, 1. - n.y + (patches - .47) * .35);
    albedo = mix(vec3(.050, .062, .050), vec3(.13, .13, .135), rock) * (.45 + fine * 1.3);
    bump = (vec2(ns(vP.xz * 3.1), ns(vP.zx * 3.1 + 9.)) - .5) * 1.1 + concrete.rb * rock * 2.;
  } else {
    float level = step(.9, n.y) * step(vP.y, ROOF + .02);
    // Trodden and washed by rain, so the marks of the boards are nearly gone.
    float worn = level > .5 ? (fbm(vP.xz * .9) - .47) * .5 : 0.;
    albedo = vec3(.31, .315, .32) * clamp(1. + concrete.g * mix(2.1, .75, level) + wide * mix(1.5, .8, level) + worn, .15, 1.8);
    // Slabs, with a dark joint between them.
    float r = length(vP.xz), a = atan(vP.x, vP.z) / ${(Math.PI / 8).toFixed(5)} + step(9.6, r) * .5, w = fwidth(r) + .010;
    float joint = min(abs(fract(a + .5) - .5) * r * ${(Math.PI / 8).toFixed(5)}, abs(r - 9.6));
    albedo *= 1. - .55 * level * smoothstep(w * 1.8, w * .4, joint);
    if (level > .5) wet = smoothstep(.47, .60, fbm(vP.xz * .31 + 5.) + .10 * ns(vP.xz * 2.4) + concrete.g * .22 + uDamp * .22);
    albedo *= 1. - .5 * max(wet, level * uDamp);
    bump *= 1. - wet;
  }
  vec3 bumped = normalize(n + u * bump.x + v * bump.y);
  stored.x *= tilt(n, bumped, MOONWARD);
  vec3 c = albedo * openLight(stored);
  // From above there is little to see in a puddle.
  float mirrors = wet * (.06 + .94 * pow(1. - clamp(-eye.y, 0., 1.), 4.));
  if (mirrors > .004) {
    vec2 rings = uRain > .02 ? pelted(vP.xz) * uRain * .10 : vec2(0.);
    rings += concrete.rb * .03 + (vec2(ns(vP.xz * 1.6 + uT * .3), ns(vP.xz * 1.6 - uT * .27)) - .5) * .012;
    vec3 r = reflect(eye, normalize(up + vec3(rings.x, 0., rings.y)));
    vec3 seen = heavens(r, cloudAt(vP, r)) * (1. + 5. * uFlash);
    for (int i = 0; i < ${POSTS.length}; i++) {
      vec3 to = uPostAt[i] - vP;
      float along = dot(to, r), off = dot(to, to) - along * along;
      seen += uPosts * step(0., along) * (exp(-off * 26.) * 5. + exp(-off * 1.6) * .10);
    }
    c = mix(c, seen, mirrors);
  }
  gl_FragColor = vec4(haze(c, vP), 1.);
}`;

const thingVertex = /* glsl */ `
attribute vec3 aLit;
attribute vec4 aPaint;
varying vec3 vP, vA;
varying vec4 vC;
void main() {
  vP = position;
  vA = aLit;
  vC = aPaint;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}`;
/** Railings, the mast, lamps, firs, and the chair that somebody has left out here. */
const thingFragment = /* glsl */ `
${HALL}
${OPEN_AIR}
varying vec3 vP, vA;
varying vec4 vC;
void main() {
  vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
  if (dot(n, vP - cameraPosition) > 0.) n = -n;
  vec3 a = amounts(vA);
  a.x *= .5 + .7 * max(dot(n, normalize(MOONWARD)), 0.);
  vec3 c = vC.rgb * openLight(a) * (.75 + .5 * max(n.y, 0.));
  if (vC.a > 0.) {
    vec3 shine = vC.rgb * vC.a * 1.5;
    // Blue is the light in the curb, amber are the lamps. The red ones on the mast never fail.
    if (vC.g < .2) shine *= .4 + 3. * pow(.5 + .5 * sin(uT * 1.9), 6.);
    else if (vC.b > .9) shine *= dot(uUp, vec3(.5));
    else shine *= uPosts.r * .9;
    c = shine;
  }
  gl_FragColor = vec4(haze(c, vP), 1.);
}`;

/** Far away on all sides, wherever the camera goes. */
const domeVertex = /* glsl */ `
varying vec3 vR;
void main() {
  vR = position;
  gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
  gl_Position.z = gl_Position.w * .99999;
}`;
const domeFragment = /* glsl */ `
${HALL}
${OPEN_AIR}
varying vec3 vR;
// Height of a range of mountains in this direction. On a circle through the noise, so it closes.
float ridge(vec2 way, float size, float seed) {
  vec2 q = way * size + seed;
  float peaks = 1. - abs(ns(q) * 2. - 1.);
  return peaks * .55 + (1. - abs(ns(q * 2.3 + 4.) * 2. - 1.)) * .28 + fbm(q * 6.) * .28;
}
// Lights of the towns. The cells get flatter toward the horizon, as the ground does.
vec3 towns(vec3 r, float low, float often, float scale, float seed) {
  vec2 grid = vec2(atan(r.x, -r.z) * 58. * scale, log(low) * 9. * scale), cell = floor(grid);
  float h = h1(cell + seed), g = h1(cell.yx + seed + 17.);
  float there = step(1. - often, h);
  vec2 off = (fract(grid) - .5 - (vec2(g, fract(h * 37.)) - .5) * .6) / max(fwidth(grid), 1e-4);
  float size = .8 + 1.3 * g * g;
  float light = exp(-dot(off, off) / (size * size)) * (.35 + .9 * fract(g * 7.)) * (.86 + .14 * sin(uT * (2. + 5. * g) + h * 60.));
  vec3 tint = mix(vec3(1., .58, .24), vec3(.80, .90, 1.), step(.78, fract(h * 91.)));
  return tint * there * light;
}
// The sky, and the mountains before it.
vec3 above(vec3 r, vec2 way, float e, float back, float day) {
  vec3 high = normalize(vec3(r.x, max(r.y, .004), r.z));
  float cloud = cloudAt(cameraPosition, high), moon = dot(r, normalize(MOONWARD));
  vec3 c = heavens(high, cloud);
  // The air over the horizon is bright.
  c += (uCool * mix(.050, .13, day) + uBeam * .02 * day) * exp(-max(e, 0.) * 5.5);
  c += uBeam * (1. - .8 * cloud) * (smoothstep(.99955, .99975, moon) * 1.6 + pow(max(moon, 0.), 700.) * .20 + pow(max(moon, 0.), 60.) * .035);
  // Through the oculus it has to look darker by day than it is.
  c *= (1. + 5. * uFlash) * mix(2.4, 1., uNight);
  if (e > .45) return c;
  // Three ranges, from far and pale to near and dark. The hall lies on the side of the last one.
  for (float i = 0.; i < 3.; i++) {
    float top = mix(.055, .02, i * .5) + ridge(way, 1.9 + i * 1.1, 3. + i * 9.7) * mix(.15, .10, i * .5) - i * .045 + back * (.10 + .13 * i);
    float w = fwidth(e) + .0008;
    vec3 rock = uCool * mix(.026, .0075, i * .5) * (.8 + .5 * smoothstep(top - .12, top, e)) * (1. + 1.6 * day) + uBeam * day * mix(.030, .008, i * .5);
    // Mist lies at its foot.
    rock += uCool * .022 * smoothstep(.10, -.02, e) * (1. - i * .25);
    c = mix(rock, c, smoothstep(top - w, top + w, e));
  }
  return c;
}
// The valley: fields, roads and towns.
vec3 below(vec3 r, vec2 way, float low, float day) {
  vec2 ground = cameraPosition.xz + way * (cameraPosition.y + 190.) / max(low, .012);
  // Fields and woods under the mist of the day, or next to nothing at night.
  vec3 plain = uCool * mix(.024, .006, smoothstep(0., .22, low));
  plain += (uCool * .5 + uBeam) * day * mix(.050, .010 + .024 * fbm(ground * .009), smoothstep(0., .30, low));
  // Lights keep to the roads and to the middle of the towns.
  float town = smoothstep(.50, .78, fbm(ground * .0021 + 2.6)), road = smoothstep(.05, .0, abs(ns(ground * .0034 + 8.) - .5));
  float often = .72 * town + .55 * road, deep = max(low, 1e-3);
  vec3 lights = towns(r, deep, often, 1., 3.) + towns(r, deep, often, 1.7, 41.) * .7;
  plain += uPosts * (lights * vec3(1., 1.15, 1.6) * 1.1 + vec3(1., .72, .5) * town * .020) * smoothstep(.004, .03, low) * (1. - smoothstep(.75, 1.6, abs(atan(r.x, -r.z))));
  return plain;
}
void main() {
  vec3 r = normalize(vR);
  // Down through the oculus there is only what the hall draws, and at first that is not much.
  if (r.y < 0.) {
    vec2 through = cameraPosition.xz + r.xz * max(cameraPosition.y - 13.4, 0.) / -r.y;
    if (length(through - OCULUS.xz) < OCULUS_R + .1) discard;
  }
  vec2 way = normalize(r.xz + 1e-5);
  float e = r.y / max(length(r.xz), .02), back = smoothstep(-.2, .9, way.y), day = 1. - uNight;
  vec3 c = vec3(0.);
  if (e > -.012) c = above(r, way, e, back, day);
  if (e < 0.) c = mix(c, below(r, way, -e, day), smoothstep(0., .012, -e));
  gl_FragColor = vec4(c, 1.);
}`;

const showerVertex = /* glsl */ `
${HALL}
uniform float uPx, uStill;
attribute vec3 aDrop;
varying vec2 vU;
varying float vA;
const vec3 BOX = vec3(17., 13., 17.);
void main() {
  vU = position.xy;
  vec3 seed = aDrop * BOX - vec3(0., uT * (11. + 2. * aDrop.x), 0.);
  // The same drops again and again, always around the camera.
  vec3 p = cameraPosition + mod(seed - cameraPosition, BOX) - BOX * .5;
  float away = max(-(viewMatrix * vec4(p, 1.)).z, .1), pixel = away / uPx, wide = max(.006, pixel * .8);
  vec3 side = normalize(vec3(cameraPosition.z - p.z, 0., p.x - cameraPosition.x));
  p += side * vU.x * wide + vec3(0., vU.y * mix(.52, .02, uStill), 0.);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  vA = min(1., .012 / wide) * smoothstep(.8, 3., away) * smoothstep(9., 5., away) * step(${ROOF.toFixed(1)}, p.y);
}`;
const showerFragment = /* glsl */ `
${HALL}
uniform vec3 uPosts;
varying vec2 vU;
varying float vA;
void main() {
  float a = (1. - vU.x * vU.x) * smoothstep(0., .2, vU.y) * smoothstep(1., .4, vU.y);
  gl_FragColor = vec4((uCool * .16 + uPosts * .05) * (1. + 4. * uFlash), .7) * a * vA;
}`;

export class Outside {
  readonly group = new THREE.Group();
  /** For eyes that are out here: not dimmed while the hall is still dark. */
  private readonly own;
  private readonly showers: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;

  constructor(
    private readonly uniforms: Uniforms,
    readonly assets: HallAssets,
    tConcrete: { value: THREE.Texture },
    /** The layer of what is there before the hall is ready. */
    first: number,
  ) {
    const { parts, textures, lightScale } = assets;
    this.own = {
      ...uniforms,
      ...textures,
      tConcrete,
      uLightScale: { value: lightScale },
      uCool: { value: new THREE.Vector3() },
      uBeam: { value: new THREE.Vector3() },
      uPosts: { value: new THREE.Vector3() },
      /** How wet the terrace is, 0 to 1. */
      uDamp: uniforms.uSoaked,
      uPostAt: {
        value: POSTS.map((deg) => {
          const a = THREE.MathUtils.degToRad(deg);
          return new THREE.Vector3(Math.sin(a) * POST_FAR, POST_HIGH, -Math.cos(a) * POST_FAR);
        }),
      },
    };
    const make = (vertexShader: string, fragmentShader: string, more = {}) =>
      new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { ...this.own, ...more },
        vertexShader,
        fragmentShader,
      });
    const soil = (value: number) => make(surfaceVertex(), groundFragment, { uSoil: { value } });
    const solid = [
      new THREE.Mesh(parts.room, soil(0)),
      new THREE.Mesh(parts.floor, soil(1)),
      new THREE.Mesh(parts.props, make(thingVertex, thingFragment)),
    ];
    // It hides most of the hall, so that comes after it.
    for (const mesh of solid) mesh.renderOrder = -2;
    const dome = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1, 2),
      make(domeVertex, domeFragment),
    );
    dome.renderOrder = 1;
    this.showers = this.createShowers();
    this.group.add(...solid, dome, this.showers);
    for (const mesh of this.group.children) {
      mesh.frustumCulled = false;
      if (mesh !== this.showers) mesh.layers.enable(first);
    }
  }

  private createShowers() {
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3),
    );
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    const random = seededRandom(61);
    const own = Float32Array.from({ length: DROPS * 3 }, () => random());
    geometry.setAttribute("aDrop", new THREE.InstancedBufferAttribute(own, 3));
    geometry.instanceCount = 1;
    return new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: this.own,
        vertexShader: showerVertex,
        fragmentShader: showerFragment,
        side: THREE.DoubleSide,
      }),
    );
  }

  /**
   * `power` is what the mains give, 0 to 1. Up here the lamps are off by day, and the town as well.
   */
  light(sky: Sky, power: number): void {
    const { uCool, uBeam, uPosts } = this.own;
    const { uFlash, uRain } = this.uniforms;
    uCool.value.fromArray(sky.shade);
    uBeam.value.fromArray(sky.beam);
    for (const light of [uCool.value, uBeam.value])
      light.addScaledVector(STORMLIGHT, uFlash.value * 0.4);
    const night = THREE.MathUtils.smoothstep(sky.lamps, 0.78, 0.95);
    uPosts.value.copy(SODIUM).multiplyScalar(night * power);
    this.showers.geometry.instanceCount = Math.round(DROPS * uRain.value);
  }
}
