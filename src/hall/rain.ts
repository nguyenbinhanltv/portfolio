import * as THREE from "three";
import { seededRandom } from "./random";
import { HALL, MOON } from "./shaders";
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

/** Metres from the oculus to the water, metres a second, and the time of a splash as a way to fall. */
const vertex = /* glsl */ `
${HALL}
${MOON}
uniform float uPx, uStill;
attribute vec3 aDrop; // three numbers of its own
varying vec2 vU;
varying vec3 vC;
varying float vHit;
const float FALL = 12.6, SPEED = 9.5, HIT = 2.4;
void main() {
  float way = uT * SPEED * (.9 + .2 * aDrop.y) + aDrop.z * 200., round = floor(way / (FALL + HIT));
  way -= round * (FALL + HIT);
  // Every round it falls somewhere else.
  float turn = aDrop.x * 6.2832 + round * 2.39996, far = sqrt(fract(aDrop.y + round * .618034)) * (OCULUS_R - .3);
  vec3 p = vec3(OCULUS.x + cos(turn) * far, FALL - way, OCULUS.z + sin(turn) * far);
  vHit = clamp((way - FALL) / HIT, 0., 1.);
  p.y = max(p.y, 0.);
  vU = position.xy;

  float away = max(-(viewMatrix * vec4(p, 1.)).z, .1);
  // Real drops are thinner than a pixel from here. One pixel wide and fainter looks the same.
  float pixel = away / uPx, wide = mix(max(.005, pixel * .8), max(.034, pixel * 1.6), uStill);
  vec3 side = normalize(vec3(cameraPosition.z - p.z, 0., p.x - cameraPosition.x));
  // A streak while it falls, then a ring that lies on the water. The slower time runs, the shorter the
  // streak. When it stands still, every one is a round bead.
  float tail = mix(vU.y * .42, (vU.y * 2. - 1.) * wide, uStill);
  vec3 q = vHit > 0. ? p + vec3(vU.x, .06, vU.y * 2. - 1.) * .24 : p + side * vU.x * wide + vec3(0., tail, 0.);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.);

  // It carries the light it falls through: the beam, a little sky, and the glow of the system.
  float near = length(p - vec3(clamp(p.x, -3., 3.), 3.2, 0.));
  vec3 light = uCool * .14 + uBeam * moonAt(p) * .55 + uGlow * uHolo * .5 * exp(-near * .8);
  // Each bead shines from one side only, so they light up one after another as the visitor walks around.
  float shine = pow(max(dot(normalize(fract(aDrop.yzx * 7.) - .5), normalize(cameraPosition - p)), 0.), 24.);
  vC = light * smoothstep(1.5, 5., away) * mix(mix(min(1., .011 / wide), 2.6 + 16. * shine, uStill), 1.3 * (1. - vHit) * (1. - vHit), step(1e-4, vHit));
}`;

const fragment = /* glsl */ `
uniform float uStill;
varying vec2 vU;
varying vec3 vC;
varying float vHit;
void main() {
  float a;
  if (vHit > 0.) a = smoothstep(.22, .0, abs(length(vec2(vU.x, vU.y * 2. - 1.)) - .12 - .66 * vHit));
  else {
    a = (1. - vU.x * vU.x) * smoothstep(0., .15, vU.y) * smoothstep(1., .3, vU.y);
    // A drop of water: a bright edge, and the oculus as a small point of light.
    vec2 q = vec2(vU.x, vU.y * 2. - 1.);
    float r = length(q);
    a = mix(a, smoothstep(1., .75, r) * (.22 + .8 * r * r * r + 2.2 * smoothstep(.34, .05, length(q - vec2(-.28, .38)))), uStill);
  }
  // Alpha above 1 tells the lens to keep it sharp in front of soft walls.
  gl_FragColor = vec4(vC, .7) * a;
}`;

/** Drops that fall through the oculus. None are drawn while it is dry. */
export class Rain {
  readonly mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;

  constructor(
    uniforms: Uniforms,
    private readonly most: number,
  ) {
    const geometry = new THREE.InstancedBufferGeometry();
    const corners = [-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0];
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(corners, 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    const random = seededRandom(23);
    const own = Float32Array.from({ length: most * 3 }, () => random());
    geometry.setAttribute("aDrop", new THREE.InstancedBufferAttribute(own, 3));
    // One to begin with, so that the shader has been used before the first shower.
    geometry.instanceCount = 1;
    this.mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: { ...uniforms },
        vertexShader: vertex,
        fragmentShader: fragment,
        side: THREE.DoubleSide,
      }),
    );
    this.mesh.frustumCulled = false;
  }

  /** `strength` is 0 to 1. */
  fall(strength: number): void {
    this.mesh.geometry.instanceCount = Math.round(this.most * strength);
  }
}
