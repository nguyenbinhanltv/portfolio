import * as THREE from "three";

/**
 * A shape that is still on its way. three.js builds a shader for the kinds of values that a shape has,
 * so without them it would build one now for nothing, and another one when the shape is there.
 */
export function awaited(...names: string[]): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  for (const name of names)
    geometry.setAttribute(name, new THREE.BufferAttribute(new Float32Array(0), 3));
  return geometry;
}
