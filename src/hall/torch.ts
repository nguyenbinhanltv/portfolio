import * as THREE from "three";
import type { Uniforms } from "./uniforms";

/** Where a visitor would hold it: metres to the right of the eye, below it, and in front of it. */
const HELD = { right: 0.95, below: 0.8, ahead: 0.3 };
/** On upright phones the picture is narrow, and the hand comes closer. */
const NARROW = 0.55;
/** The torch comes on in this much darkness, and is at full strength in that much. 0 to 1. */
const DUSK = 0.45;
const NIGHT = 0.8;
/** How fast it follows the pointer. Slower than the hand, so it has some weight. */
const FOLLOWS = 9;
/** A hand is never quite still. As a share of half the picture. */
const TREMBLE = 0.006;
/** It makes contact, goes out once, and stays on. Seconds. */
const CONTACT = [0.07, 0.16] as const;

/** The round wall of the hall, and the height at which the roof begins. Metres. */
const WALL = 12.2;
const ROOF = 12;

interface Place {
  x: number;
  y: number;
  z: number;
}

/** How far it is from somebody in the hall to what they point at: wall, floor or roof. */
export function reachOf(eye: Place, ray: Place): number {
  const flat = ray.x * ray.x + ray.z * ray.z;
  const b = eye.x * ray.x + eye.z * ray.z;
  const c = eye.x * eye.x + eye.z * eye.z - WALL * WALL;
  const h = b * b - flat * c;
  // The camera may stand outside the ring of the wall. It still looks at the far side.
  const wall = flat > 1e-6 && h >= 0 ? (Math.sqrt(h) - b) / flat : Infinity;
  const level = ray.y < 0 ? -eye.y / ray.y : ray.y > 0 ? (ROOF - eye.y) / ray.y : Infinity;
  const far = Math.min(wall > 0 ? wall : Infinity, level > 0 ? level : Infinity);
  return Math.min(far, 40);
}

/** With nobody to hold it, the light wanders over the walls and the water, like somebody searching. */
export const search = (seconds: number): { x: number; y: number } => ({
  x: 0.62 * Math.sin(seconds * 0.43) + 0.14 * Math.sin(seconds * 1.1),
  y: 0.22 + 0.36 * Math.sin(seconds * 0.29 + 0.8),
});

/** When the hall loses its light, the pointer becomes a torch. */
export class Torch {
  private power = 0;
  /** Seconds since it came on. */
  private on = 0;
  private readonly at = new THREE.Vector2();
  private readonly ray = new THREE.Vector3();
  private readonly hand = new THREE.Vector3();

  constructor(
    private readonly uniforms: Pick<Uniforms, "uTorch" | "uTorchAt" | "uT">,
    private readonly calm: boolean,
  ) {}

  /** `dark` says how much light is missing, 0 to 1. `pointer` is where the visitor points, -1 to 1. */
  step(
    dt: number,
    dark: number,
    pointer: THREE.Vector2 | undefined,
    camera: THREE.PerspectiveCamera,
  ): void {
    const { uTorch, uTorchAt, uT } = this.uniforms;
    const goal = THREE.MathUtils.smoothstep(dark, DUSK, NIGHT);
    if (goal === 0 && this.power < 0.004) {
      this.power = this.on = uTorch.value.w = 0;
      return;
    }
    const t = this.calm ? 0 : uT.value;
    const aim = pointer ?? search(t);
    // It comes on where the visitor points already.
    const way = this.on === 0 || this.calm ? 1 : 1 - Math.exp(-dt * (pointer ? FOLLOWS : 2));
    this.at.x += (aim.x - this.at.x) * way;
    this.at.y += (aim.y - this.at.y) * way;
    this.on += dt;
    this.power += (goal - this.power) * (this.calm ? 1 : 1 - Math.exp(-dt * 10));
    const broken = !this.calm && this.on > CONTACT[0] && this.on < CONTACT[1];

    const { ray, hand } = this;
    const eye = camera.position;
    const [x, y] = [
      this.at.x + (this.calm ? 0 : TREMBLE * Math.sin(t * 5.1) * Math.sin(t * 2.3)),
      this.at.y + (this.calm ? 0 : TREMBLE * Math.sin(t * 4.3 + 1) * Math.sin(t * 1.9)),
    ];
    ray.set(x, y, 0.5).unproject(camera).sub(eye).normalize();
    const far = reachOf(eye, ray);
    const side = camera.aspect < 1 ? NARROW : 1;
    hand
      .set(HELD.right * side, -HELD.below * side, -HELD.ahead)
      .applyQuaternion(camera.quaternion)
      .add(eye);
    uTorchAt.value.copy(hand);
    // From the hand to the very point under the pointer.
    ray.multiplyScalar(far).add(eye).sub(hand).normalize();
    uTorch.value.set(ray.x, ray.y, ray.z, broken ? 0 : this.power);
  }
}
