import * as THREE from "three";
import type { Uniforms } from "./uniforms";

/**
 * The iris of the camera. Close to one service it opens, as a film camera would: that service is sharp,
 * and everything nearer or further away dissolves into discs of light. When the camera turns to another
 * one, the sharpness travels there.
 */
export const IRIS = /* glsl */ `
uniform vec2 uIris; // x distance in focus, y how wide it is open, both in metres
// How much a point of light grows at this distance, in metres. The service itself is half a metre deep.
float spread(float away) {
  return min(uIris.y * max(abs(away - uIris.x) - .5, 0.) / uIris.x, .16);
}`;

/** Metres. A real lens has about half of that. The hall is seen on small screens as well. */
const WIDE = 0.1;
/** How fast it opens and closes, and how fast the sharpness travels, per second. */
const OPENS = 2.4;
const PULLS = 4.2;
/** In focus before anybody has looked at anything: about the middle of the system. */
const RESTS = 12;

export class Iris {
  /** How far it is open, 0 to 1. */
  open = 0;
  /** What is in focus on the screen: its middle, and how far it reaches, as shares of the picture. */
  readonly aim = new THREE.Vector4(0.5, 0.5, 1, 1);
  /** One over the distance: that is what turns evenly on the ring of a lens. */
  private near = 1 / RESTS;
  private speed = 0;
  private readonly at = new THREE.Vector3();
  /** What stays sharp moves from one to the other, it does not jump. */
  private readonly held = new THREE.Vector4();
  private readonly seen = new THREE.Vector3();

  constructor(private readonly uniforms: Pick<Uniforms, "uIris">) {}

  /** `subject` is what the camera looks at from close by, and `reach` half its height in metres. */
  step(
    dt: number,
    camera: THREE.PerspectiveCamera,
    subject: THREE.Vector3 | undefined,
    reach = 0.5,
  ): void {
    this.open += (Number(subject !== undefined) - this.open) * (1 - Math.exp(-dt * OPENS));
    if (!subject && this.open < 0.004) this.open = 0;
    if (subject) {
      this.at.copy(subject);
      const way = this.open < 0.05 ? 1 : 1 - Math.exp(-dt * PULLS);
      const { held } = this;
      held.x += (subject.x - held.x) * way;
      held.y += (subject.y - held.y) * way;
      held.z += (subject.z - held.z) * way;
      held.w += (reach - held.w) * way;
    }
    const { value } = this.uniforms.uIris;
    if (this.open > 0) {
      const { seen, aim } = this;
      seen.copy(this.at).applyMatrix4(camera.matrixWorldInverse);
      const away = Math.max(-seen.z, camera.near * 2);
      // Critically damped: it arrives without searching.
      const off = this.near - 1 / away;
      const push = (this.speed + PULLS * off) * dt;
      const fade = Math.exp(-PULLS * dt);
      this.near = 1 / away + (off + push) * fade;
      this.speed = (this.speed - PULLS * push) * fade;

      const { x, y, z, w } = this.held;
      seen.set(x, y, z).project(camera);
      const tall = w / (away * 2 * Math.tan((camera.fov * Math.PI) / 360));
      aim.set(seen.x / 2 + 0.5, seen.y / 2 + 0.5, tall / camera.aspect, tall);
    } else {
      this.near = 1 / RESTS;
      this.speed = 0;
    }
    value.set(1 / this.near, WIDE * this.open);
  }
}
