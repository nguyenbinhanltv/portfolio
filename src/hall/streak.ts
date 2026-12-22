import * as THREE from "three";
import { ADDITIVE } from "./uniforms";

/** Pieces of one streak. More make a smoother bend. */
const PIECES = 12;

/**
 * For a vertex shader that knows where its light is at any time. `position.x` runs along the tail, 0 at
 * the head, and `position.y` across it.
 */
export const STREAK = /* glsl */ `
varying vec4 vC;
varying float vAcross;
float h(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
// Turns a place on the way into one on a thin band that faces the eye. Below a pixel it gets fainter
// instead, by the factor that comes back.
float band(vec3 p, vec3 ahead, float thin, float px, out float away) {
  away = max(-(viewMatrix * vec4(p, 1.)).z, .1);
  float wide = max(thin, away / px * 1.1);
  p += normalize(cross(ahead, cameraPosition - p) + 1e-5) * position.y * wide;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  vAcross = position.y;
  return thin / wide;
}`;

const fragment = /* glsl */ `
varying vec4 vC;
varying float vAcross;
void main() {
  float a = 1. - vAcross * vAcross;
  // Alpha above 1 tells the lens to keep it sharp.
  gl_FragColor = vC * a * a;
}`;

/** `count` lights with a bent tail. `aOwn` holds the numbers that belong to each one. */
export function streaks(
  count: number,
  own: THREE.InstancedBufferAttribute,
  vertexShader: string,
  uniforms: Record<string, THREE.IUniform>,
): THREE.Mesh {
  const geometry = new THREE.InstancedBufferGeometry();
  const strip: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= PIECES; i++) {
    strip.push(i / PIECES, -1, 0, i / PIECES, 1, 0);
    const n = i * 2;
    if (i < PIECES) index.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
  }
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(strip, 3));
  geometry.setIndex(index);
  geometry.setAttribute("aOwn", own);
  geometry.instanceCount = count;
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.ShaderMaterial({
      ...ADDITIVE,
      uniforms,
      vertexShader,
      fragmentShader: fragment,
      side: THREE.DoubleSide,
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  mesh.visible = false;
  return mesh;
}
