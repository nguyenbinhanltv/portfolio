import * as THREE from "three";
import { seededRandom } from "./random";
import { STREAK, streaks } from "./streak";
import type { Uniforms } from "./uniforms";

const vertex = /* glsl */ `
${STREAK}
attribute vec2 aOwn; // number of the light, and where on its way it begins
uniform float uT, uPx, uMuch;
uniform vec3 uGate;
vec3 from, bend, to;
vec3 way(float t) {
  // Slow at first, then it falls into the screen.
  t = clamp(t, 0., 1.);
  float e = mix(t, t * t * t, .66);
  vec3 p = mix(mix(from, bend, e), mix(bend, to, e), e);
  return vec3(p.x, max(p.y, .06), p.z);
}
void main() {
  float i = aOwn.x, rounds = uT * (.19 + .13 * h(i + .31)) + aOwn.y, n = i + 57. * floor(rounds), t = fract(rounds);
  // They come from every side, some from behind the visitor, and not one of them comes twice.
  float turn = 6.2832 * h(n + 1.7), far = 8. + 3. * h(n + 2.9);
  from = vec3(sin(turn) * far, .5 + 7.5 * h(n + 4.3) * h(n + 4.3), cos(turn) * far);
  to = uGate + (vec3(h(n + 5.1), h(n + 6.7), .5) - .5) * vec3(.55, .8, 0.);
  vec3 across = normalize(vec3(to.z - from.z, .001, from.x - to.x));
  bend = mix(from, to, .6) + across * (h(n + 7.9) - .5) * 6. + vec3(0., 2.2 * h(n + 8.3) - .5, 0.);

  float tail = position.x, at = t - tail * .11;
  vec3 p = way(at), ahead = way(at + .01) - way(at - .01);
  float away, on = band(p, ahead, .021 * (1. - .75 * tail), uPx, away);
  on *= step(h(i + 9.7), uMuch) * smoothstep(0., .14, at) * smoothstep(1., .985, t);
  // One that passes right before the eye would fill the picture.
  on *= smoothstep(1.4, 3.4, away);
  float head = pow(1. - tail, 2.5);
  vC = vec4(mix(vec3(.42, .68, 1.), vec3(1., .94, .84), head * (.4 + .6 * h(i + 3.3))), 1.) * on * head * (.8 + 2.7 * t * t);
}`;

/** Requests that come in from all over the hall, into the screen that somebody holds. */
export class Crowd {
  readonly mesh: THREE.Mesh;
  /** How many there are now, 0 to 1. */
  private readonly much = { value: 0 };
  private readonly gate = new THREE.Vector3();

  constructor(uniforms: Uniforms, count: number) {
    const random = seededRandom(67);
    const own = Float32Array.from({ length: count * 2 }, (_, i) => (i % 2 ? random() : i / 2));
    this.mesh = streaks(count, new THREE.InstancedBufferAttribute(own, 2), vertex, {
      uPx: uniforms.uPx,
      uT: uniforms.uT,
      uMuch: this.much,
      uGate: { value: this.gate },
    });
  }

  /** `at` is the screen that is held. Without one the crowd thins out. */
  step(dt: number, at: THREE.Vector3 | undefined): number {
    const { much } = this;
    if (at) this.gate.copy(at);
    much.value += (Number(!!at) - much.value) * (1 - Math.exp(-dt * (at ? 0.7 : 3)));
    if (!at && much.value < 0.01) much.value = 0;
    this.mesh.visible = much.value > 0;
    return much.value;
  }
}
