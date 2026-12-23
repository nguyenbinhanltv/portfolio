import * as THREE from "three";
import { seededRandom } from "./random";
import { HALL, MOON, STANDING } from "./shaders";
import { ADDITIVE, type Uniforms } from "./uniforms";

/** The load at which the first drops fall, and the one with a downpour. */
const FIRST = 3;
const MOST = 10;
/** Seconds in which rain sets in or dies away by two thirds. */
export const SET_IN = 1.2;

/** How hard it rains through the oculus at this load, 0 to 1. The traffic is the weather. */
export function rainAt(load: number): number {
  const t = Math.min(1, Math.max(0, (load - FIRST) / (MOST - FIRST)));
  return t * t * (3 - 2 * t);
}

/** Seconds in which the shapes get wet in a downpour, and in which they dry. */
const SOAKS = 1.6;
const DRIES = 7;
/** Drops on their way from the lower edges of wet shapes, for every drop of a downpour. */
const DRIPS = 0.13;

/** How wet the shapes are after another `dt` seconds of this rain. */
export function soak(wet: number, rain: number, dt: number): number {
  // Even light rain wets everything in the end.
  const most = Math.min(1, rain * 2.5);
  const next = most + (wet - most) * Math.exp(-Math.max(dt, 0) / (most > wet ? SOAKS : DRIES));
  // The rain itself only fades, it never quite ends.
  return Math.max(next, most) < 0.01 ? 0 : next;
}

/** Metres from the oculus to the water, metres a second, and the time of a splash as a way to fall. */
const vertex = /* glsl */ `
${HALL}
${MOON}
${STANDING}
uniform float uPx, uStill, uSoaked;
uniform int uDrips; // so many come from the shapes, not from the sky
attribute vec3 aDrop; // three numbers of its own
varying vec2 vU;
varying vec3 vC;
varying float vHit, vBead; // vHit: above 0 a ring on the water, below 0 a splash on a shape
const float FALL = 12.6, SPEED = 9.5, HIT = 2.4;
const float HANGS = .5, PULL = 6.5, RING = .3;

// Water that ran down a shape gathers at its lower edge, swells, lets go and falls into the basin.
void drip() {
  float each = 1.7 + aDrop.y * .9, clock = uT / each + aDrop.z * 40., round = floor(clock), t = (clock - round) * each;
  float pick = h1(vec2(round, aDrop.x * 91.)), turn = h1(vec2(aDrop.y * 77., round)) * 6.2832;
  int k = int(pick * float(uStand));
  gl_Position = vec4(2., 2., 2., 1.);
  if (uStand < 1 || aDrop.x > uSoaked) return;
  vec2 way = vec2(cos(turn), sin(turn)), four = way * way;
  way *= inversesqrt(sqrt(dot(four, four)));
  vec3 p = unfacing(uMid[k] + vec3(way.x, -1., way.y) / uBulk[k]);
  float fall = max(t - HANGS, 0.), low = p.y - .5 * PULL * fall * fall, lands = sqrt(2. * max(p.y, 0.) / PULL);
  vHit = clamp((fall - lands) / RING, 0., 1.);
  if (vHit >= 1.) return;
  float away = max(-(viewMatrix * vec4(p, 1.)).z, .1), pixel = away / uPx;
  float full = smoothstep(0., HANGS, t), wide = max(.011, pixel * 1.25) * mix(.4, 1., full);
  float tail = max(PULL * fall * .021 * (1. - uStill), wide);
  vBead = wide / tail;
  p.y = max(low, 0.);
  vec3 side = normalize(vec3(cameraPosition.z - p.z, 0., p.x - cameraPosition.x));
  vec3 q = vHit > 0. ? p + vec3(vU.x, .06, vU.y * 2. - 1.) * .2 : p + side * vU.x * wide + vec3(0., (vU.y * 2. - 1.) * tail, 0.);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.);
  // It was in the light of the shape a moment ago.
  vec3 light = uCool * .22 + uBeam * moonAt(p) * .5 + uGlow * uHolo * .75 * exp(-max(uMid[k].y - p.y - .5, 0.) * .55);
  vC = light * smoothstep(1., 3., away) * min(1., .019 / wide) * mix(1.1 + 1.6 * vBead, 1.2 * (1. - vHit) * (1. - vHit), step(1e-4, vHit));
}

void main() {
  vU = position.xy;
  vBead = uStill;
  if (gl_InstanceID < uDrips) { drip(); return; }
  float way = uT * SPEED * (.9 + .2 * aDrop.y) + aDrop.z * 200., round = floor(way / (FALL + HIT));
  way -= round * (FALL + HIT);
  // Every round it falls somewhere else.
  float turn = aDrop.x * 6.2832 + round * 2.39996, far = sqrt(fract(aDrop.y + round * .618034)) * (OCULUS_R - .3);
  vec3 p = vec3(OCULUS.x + cos(turn) * far, FALL - way, OCULUS.z + sin(turn) * far);
  vHit = clamp((way - FALL) / HIT, 0., 1.);
  p.y = max(p.y, 0.);
  // Unless a shape is in the way. There it ends as a splash, and the water below stays calm.
  vec3 at = facing(p);
  float roof = 0.;
  for (int k = 0; k < uStand; k++) {
    vec2 o = (at.xz - uMid[k].xz) * uBulk[k].xz;
    o *= o;
    if (dot(o, o) < 1.) roof = max(roof, uMid[k].y + 1. / uBulk[k].y);
  }
  if (roof > p.y) {
    vHit = -clamp((way - FALL + roof) / HIT, .001, 1.);
    p.y = roof;
  }

  float away = max(-(viewMatrix * vec4(p, 1.)).z, .1);
  // Real drops are thinner than a pixel from here. One pixel wide and fainter looks the same.
  float pixel = away / uPx, wide = mix(max(.005, pixel * .8), max(.034, pixel * 1.6), uStill);
  vec3 side = normalize(vec3(cameraPosition.z - p.z, 0., p.x - cameraPosition.x));
  // A streak while it falls, then a ring that lies on the water. The slower time runs, the shorter the
  // streak. When it stands still, every one is a round bead.
  float tail = mix(vU.y * .42, (vU.y * 2. - 1.) * wide, uStill);
  vec3 q = vHit > 0. ? p + vec3(vU.x, .06, vU.y * 2. - 1.) * .24 : p + side * vU.x * wide + vec3(0., tail, 0.);
  if (vHit < 0.) q = p + (side * vU.x + vec3(0., vU.y, 0.)) * vec3(.17, .2, .17);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.);

  // It carries the light it falls through: the beam, a little sky, and the glow of the system.
  float near = length(p - vec3(clamp(p.x, -3., 3.), 3.2, 0.));
  vec3 light = uCool * .14 + uBeam * moonAt(p) * .55 + uGlow * uHolo * .5 * exp(-near * .8);
  // Each bead shines from one side only, so they light up one after another as the visitor walks around.
  float shine = pow(max(dot(normalize(fract(aDrop.yzx * 7.) - .5), normalize(cameraPosition - p)), 0.), 24.);
  vC = light * smoothstep(1.5, 5., away) * mix(mix(min(1., .011 / wide), 2.6 + 16. * shine, uStill), 1.3 * (1. - vHit) * (1. - vHit), step(1e-4, vHit));
  if (vHit < 0.) vC = light * smoothstep(1.5, 4., away) * 2.4 * (1. + vHit);
}`;

const fragment = /* glsl */ `
varying vec2 vU;
varying vec3 vC;
varying float vHit, vBead;
// One of the droplets that jump up from a splash and fall back.
float hop(float out_, float high) {
  float t = -vHit;
  return smoothstep(.17, .05, length((vU - vec2(out_ * t, high * 4. * t * (1. - t))) * vec2(1., 1.15)));
}
void main() {
  float a;
  if (vHit < 0.) a = hop(-.8, .5) + hop(.7, .62) + hop(.18, .85) + smoothstep(.12, .0, vU.y) * smoothstep(1., .0, abs(vU.x) + vHit) * .6;
  else if (vHit > 0.) a = smoothstep(.22, .0, abs(length(vec2(vU.x, vU.y * 2. - 1.)) - .12 - .66 * vHit));
  else {
    a = (1. - vU.x * vU.x) * smoothstep(0., .15, vU.y) * smoothstep(1., .3, vU.y);
    // A drop of water: a bright edge, and the oculus as a small point of light.
    vec2 q = vec2(vU.x, vU.y * 2. - 1.);
    float r = length(q);
    a = mix(a, smoothstep(1., .75, r) * (.22 + .8 * r * r * r + 2.2 * smoothstep(.34, .05, length(q - vec2(-.28, .38)))), vBead);
  }
  // Alpha above 1 tells the lens to keep it sharp in front of soft walls.
  gl_FragColor = vec4(vC, .7) * a;
}`;

/** Drops that fall through the oculus. None are drawn while it is dry. */
export class Rain {
  readonly mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private readonly drips: number;

  constructor(
    uniforms: Uniforms,
    private readonly most: number,
  ) {
    this.drips = Math.round(most * DRIPS);
    const geometry = new THREE.InstancedBufferGeometry();
    const corners = [-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0];
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(corners, 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    const random = seededRandom(23);
    const own = Float32Array.from({ length: (this.drips + most) * 3 }, () => random());
    geometry.setAttribute("aDrop", new THREE.InstancedBufferAttribute(own, 3));
    // One to begin with, so that the shader has been used before the first shower.
    geometry.instanceCount = 1;
    this.mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: { ...uniforms, uDrips: { value: this.drips } },
        vertexShader: vertex,
        fragmentShader: fragment,
        side: THREE.DoubleSide,
      }),
    );
    this.mesh.frustumCulled = false;
  }

  /** How hard it rains, and how wet the shapes are, 0 to 1 each. */
  fall(strength: number, wet: number): void {
    const drips = wet > 0 ? this.drips : 0;
    this.mesh.geometry.instanceCount = drips + Math.round(this.most * strength);
  }
}
