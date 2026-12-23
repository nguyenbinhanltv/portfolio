import * as THREE from "three";
import { HALL } from "./shaders";
import { ADDITIVE, type Uniforms } from "./uniforms";

/** It has to rain this hard, 0 to 1, before a failure brings lightning. */
export const THUNDER = 0.35;
/** Seconds between the two strokes of one flash, and the least time from one flash to the next. */
const AGAIN = 0.17;
const REST = 3;
const OVER = 1.2;
/** What is left of the light in the hall while a hand holds the time. */
const FAINT = 0.12;

/**
 * How bright a flash is, `t` seconds after it struck: two strokes along the same way, then an
 * afterglow. No more than two, because three flashes in a second can harm people.
 */
export function flashAt(t: number): number {
  if (t < 0 || t > OVER) return 0;
  const second = t > AGAIN ? 0.7 * Math.exp((AGAIN - t) / 0.09) : 0;
  return Math.exp(-t / 0.06) + second + 0.16 * Math.exp(-t / 0.35);
}

/** What the flash adds to the light of the sky, at its brightest. */
export const STORMLIGHT = new THREE.Vector3(1.5, 1.85, 2.5);

/** The last one goes on from the service down to the water. */
const BRANCHES = 6;

/** The way of everything electric. Needs HALL. */
export const JAG = /* glsl */ `
// Straight pieces between random numbers. Smooth ones would look like a rope.
vec2 jag(float t, float n) {
  float i = floor(t), f = t - i;
  return mix(vec2(h1(vec2(i, n)), h1(vec2(i, n + 5.3))), vec2(h1(vec2(i + 1., n)), h1(vec2(i + 1., n + 5.3))), f) - .5;
}`;

const vertex = /* glsl */ `
${HALL}
${JAG}
uniform float uPx;
varying float vAcross, vThin;
vec3 trunk(float t) {
  float n = uStrike.w;
  vec2 top = OCULUS.xz + (vec2(h1(vec2(n, 1.)), h1(vec2(n, 2.))) - .5) * 5.;
  vec3 p = mix(vec3(top.x, 14.2, top.y), uStrike.xyz, t);
  p.xz += (jag(t * 7., n) * 1.5 + jag(t * 17., n + 1.) * .6 + jag(t * 41., n + 2.) * .22) * min(1., (1. - t) * 5.);
  return p;
}
vec3 way(float t, float branch) {
  if (branch < .5) return trunk(t);
  if (branch > ${BRANCHES}. - .5) {
    vec3 p = mix(uStrike.xyz, vec3(uStrike.x, .03, uStrike.z), t);
    p.xz += (jag(t * 5., uStrike.w + 9.) * .8 + jag(t * 13., uStrike.w + 8.) * .3) * min(1., min(t, 1. - t) * 5.);
    return p;
  }
  float n = uStrike.w + branch * 3.1;
  vec3 out_ = vec3(h1(vec2(n, 3.)) - .5, -.35 - .4 * h1(vec2(n, 4.)), h1(vec2(n, 6.)) - .5);
  vec3 p = trunk(.08 + .14 * branch) + normalize(out_) * t * (1.2 + 2.2 * h1(vec2(n, 7.)));
  p.xz += (jag(t * 6., n) - jag(0., n)) * .7 + (jag(t * 19., n + 1.) - jag(0., n + 1.)) * .2;
  return p;
}
void main() {
  float t = position.x, branch = position.z;
  vec3 p = way(t, branch), ahead = way(t + .01, branch) - p, eye = cameraPosition - p;
  float pixel = length(eye) / uPx, thin = branch < .5 ? 1. : branch > ${BRANCHES}. - .5 ? .7 : .55 * (1. - t);
  vec3 side = normalize(cross(ahead, eye) + 1e-5);
  p += side * position.y * max(.16 * thin, pixel * 2.5);
  vAcross = position.y;
  vThin = thin;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`;

const fragment = /* glsl */ `
uniform float uBolt;
varying float vAcross, vThin;
void main() {
  float r = abs(vAcross), core = smoothstep(.22, .04, r) * 9. + pow(1. - r, 3.) * .9;
  // Alpha above 1 tells the lens to keep it sharp.
  gl_FragColor = vec4(vec3(.74, .86, 1.) * core * vThin, core) * uBolt;
}`;

/** Lightning through the oculus into a service that fails in a downpour. */
export class Storm {
  readonly mesh: THREE.Mesh;
  /** Seconds since the last one struck. */
  since = Infinity;
  private readonly bolt = { value: 0 };
  /** Whether the hall stays dark around the lightning. */
  faint = false;

  constructor(private readonly uniforms: Uniforms) {
    const position: number[] = [];
    const index: number[] = [];
    for (let branch = 0; branch <= BRANCHES; branch++) {
      const pieces = branch ? 18 : 72;
      for (let i = 0; i <= pieces; i++) {
        const n = position.length / 3;
        position.push(i / pieces, -1, branch, i / pieces, 1, branch);
        if (i < pieces) index.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
    geometry.setIndex(index);
    this.mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: { ...uniforms, uBolt: this.bolt },
        vertexShader: vertex,
        fragmentShader: fragment,
        side: THREE.DoubleSide,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.mesh.visible = false;
  }

  /** Strikes here, if it rains hard enough and the last flash is long gone. Says whether it did. */
  strike({ x, y, z }: THREE.Vector3): boolean {
    const { uRain, uStrike, uT } = this.uniforms;
    if (uRain.value < THUNDER || this.since < REST) return false;
    uStrike.value.set(x, y, z, (uT.value * 7.3) % 97);
    this.since = 0;
    this.faint = false;
    return true;
  }

  /**
   * Shows the lightning that hit this place so many seconds ago, for a hand that moves time to and
   * fro. Such a hand could make the hall flash quickly, so then only the bolt itself is bright.
   * Says whether there was one.
   */
  hold(place: THREE.Vector3 | undefined, since: number): boolean {
    const { uRain, uStrike } = this.uniforms;
    const struck = place !== undefined && uRain.value >= THUNDER;
    this.since = struck ? since : Infinity;
    this.faint = true;
    if (!struck) return false;
    const { x, y, z } = place;
    // The same bolt as before, if there has been one here.
    if (uStrike.value.x !== x || uStrike.value.z !== z) uStrike.value.set(x, y, z, 7.3);
    return true;
  }

  step(dt: number): void {
    const flash = flashAt(this.since);
    this.bolt.value = flash;
    this.uniforms.uFlash.value = this.faint ? flash * FAINT : flash;
    this.mesh.visible = flash > 0.03;
    // The first picture of a flash shows it at its brightest.
    this.since += dt;
  }
}
