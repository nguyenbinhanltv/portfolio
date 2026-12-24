import * as THREE from "three";
import { points } from "./architecture";
import type { Uniforms } from "./uniforms";

/** How many dots the tail of the request has, and how many a second it leaves behind. */
const TAIL = 56;
const RATE = 60;

const vertexShader = /* glsl */ `
attribute float aAge;
uniform float uPx, uT, uOn, uSize;
uniform vec3 uTint;
varying vec4 vC;
void main() {
  float young = 1. - aAge;
  // The head is one bright dot. Behind it the tail drifts apart and cools down.
  vec3 stray = sin(vec3(17., 29., 41.) * aAge * 9. + uT * vec3(1.3, 1.1, 1.7));
  vec4 mv = viewMatrix * vec4(position + stray * .11 * aAge, 1.);
  gl_Position = projectionMatrix * mv;
  bool head = aAge == 0.;
  gl_PointSize = max(1.5, (head ? .19 : .085 * young + .02) * uSize * uPx / -mv.z);
  vC = vec4(mix(uTint, vec3(1.), .55 * young * young), uOn * (head ? 3.2 : 1.5 * young * young));
}`;

/** One light with a tail, brighter than the traffic around it: a request, or its answer. */
export class Spark {
  readonly mesh: THREE.Points;
  private readonly place = new THREE.BufferAttribute(new Float32Array(TAIL * 3), 3);
  private readonly on = { value: 0 };
  private readonly scale = { value: 1 };
  private owed = 0;

  constructor(uniforms: Uniforms, tint: THREE.Vector3) {
    const age = Float32Array.from({ length: TAIL }, (_, i) => i / TAIL);
    this.mesh = points(
      { position: this.place, aAge: new THREE.BufferAttribute(age, 1) },
      vertexShader,
      {
        uPx: uniforms.uPx,
        uT: uniforms.uT,
        uOn: this.on,
        uSize: this.scale,
        uTint: { value: tint },
      },
    );
    this.mesh.renderOrder = 3;
    this.mesh.visible = false;
  }

  set size(size: number) {
    this.scale.value = size;
  }

  /** `at` is where the request is now, or nothing when none is followed. */
  step(dt: number, at: THREE.Vector3 | undefined): void {
    const { mesh, place, on } = this;
    if (at && on.value < 0.01) for (let i = 0; i < TAIL; i++) at.toArray(place.array, i * 3);
    on.value += ((at ? 1 : 0) - on.value) * (1 - Math.exp(-dt * 6));
    mesh.visible = on.value > 0.01;
    if (!mesh.visible) return void (on.value = 0);
    if (at) {
      this.owed += dt * RATE;
      const moved = Math.min(TAIL - 1, Math.floor(this.owed));
      this.owed -= Math.floor(this.owed);
      place.array.copyWithin(moved * 3, 0, (TAIL - moved) * 3);
      for (let i = 0; i <= moved; i++) at.toArray(place.array, i * 3);
      place.needsUpdate = true;
    }
  }
}
