import * as THREE from "three";
import { seededRandom } from "./random";
import { TOP, WALL } from "./shaft";
import { ADDITIVE, type Uniforms } from "./uniforms";

/** Drops that fall from the glass to the water, and dust that hangs in the light of the lamps. */
const DROPS = 90;
const DUST = 620;

const vertex = /* glsl */ `
uniform float uT, uPx, uMains;
attribute vec3 aSeed;
varying float vA;
varying float vDrop;
void main() {
  vDrop = step(1., aSeed.z);
  float h = fract(aSeed.z);
  vec3 p = position;
  // Drops fall faster and faster: 31 m take two and a half seconds. Dust sinks a hand's width in that time.
  float t = fract(uT / 2.5 + h);
  p.y = vDrop > .5 ? ${TOP.toFixed(1)} * (1. - t * t) : mod(p.y - uT * (.03 + .05 * h), ${TOP.toFixed(1)});
  if (vDrop < .5) p.xz += vec2(sin(uT * .21 + h * 40.), cos(uT * .17 + h * 70.)) * .35;
  // Most drops wait for their turn.
  float turn = step(fract(sin(floor(uT / 2.5 + h) * 12.9898 + aSeed.x * 78.233) * 43758.5), .30);
  vec4 at = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * at;
  float far = -at.z;
  float size = uPx * projectionMatrix[1][1] / max(far, .5);
  gl_PointSize = clamp(size * (vDrop > .5 ? .05 : .007 + .006 * aSeed.y), 1.2, vDrop > .5 ? 60. : 9.);
  vA = (vDrop > .5 ? turn * .55 : .10 + .30 * aSeed.y) * smoothstep(.6, 1.8, far) * smoothstep(26., 8., far);
  // Dust only shows where there is light.
  if (vDrop < .5) vA *= mix(.25, 1., clamp(uMains / 14., 0., 1.));
}`;

const fragment = /* glsl */ `
uniform vec3 uCool, uWarm;
varying float vA, vDrop;
void main() {
  vec2 q = gl_PointCoord - .5;
  // A falling drop is drawn out to a thin line.
  float a = vDrop > .5 ? smoothstep(.035, .0, abs(q.x)) * smoothstep(.5, .1, abs(q.y)) : smoothstep(.5, .05, length(q));
  vec3 c = vDrop > .5 ? uCool * .5 + uWarm * .06 : uCool * .22 + uWarm * .10;
  gl_FragColor = vec4(c * a * vA, 0.);
}`;

/** What moves in the shaft by itself. */
export function createDrips(uniforms: Uniforms): THREE.Points {
  const random = seededRandom(41);
  const count = DROPS + DUST;
  const position = new Float32Array(count * 3);
  const seed = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = random() * Math.PI * 2;
    const r = Math.sqrt(random()) * (i < DROPS ? 3.6 : WALL - 0.3);
    position.set([Math.sin(a) * r, random() * TOP, Math.cos(a) * r], i * 3);
    seed.set([random(), random(), random() * 0.999 + Number(i < DROPS)], i * 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));
  const material = new THREE.ShaderMaterial({
    ...ADDITIVE,
    uniforms,
    vertexShader: vertex,
    fragmentShader: fragment,
  });
  return new THREE.Points(geometry, material);
}
