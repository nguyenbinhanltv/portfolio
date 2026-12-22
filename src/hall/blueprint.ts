import * as THREE from "three";
import { reachOf } from "./torch";
import type { Uniforms } from "./uniforms";

/** Radius of the drawing as a share of the distance to it, so it covers as much of the picture anywhere. */
const SPREAD = 0.25;
/** On upright phones the picture is as wide as an arm, so it needs less. */
const NARROW = 0.17;
/** How fast it opens and shuts, and how fast it follows the hand. */
const OPENS = 5.5;
const SHUTS = 7.5;
const FOLLOWS = 11;

/** Around the hand that holds the hall, the finished room falls back into the drawing it was built from. */
export class Blueprint {
  /** Whether a hand holds it open. */
  held = false;
  /** 0 is shut, 1 is open. */
  private open = 0;
  private readonly at = new THREE.Vector2();
  private readonly ray = new THREE.Vector3();

  constructor(
    private readonly uniforms: Pick<Uniforms, "uPlan">,
    private readonly calm: boolean,
  ) {}

  get shut(): boolean {
    return this.open === 0;
  }

  /** `pointer` is where the hand is, -1 to 1. */
  step(dt: number, pointer: THREE.Vector2, camera: THREE.PerspectiveCamera): void {
    const { uPlan } = this.uniforms;
    const goal = Number(this.held);
    if (goal === 0 && this.open === 0) return;
    // It opens where the hand is, not where the last one was.
    const way = this.open === 0 || this.calm ? 1 : 1 - Math.exp(-dt * FOLLOWS);
    if (this.held) this.at.lerp(pointer, way);
    const pace = this.calm ? Infinity : this.held ? OPENS : SHUTS;
    this.open += (goal - this.open) * (1 - Math.exp(-dt * pace));
    if (goal === 0 && this.open < 0.01) this.open = 0;

    const { ray, at } = this;
    const eye = camera.position;
    ray.set(at.x, at.y, 0.5).unproject(camera).sub(eye).normalize();
    const far = reachOf(eye, ray);
    ray.multiplyScalar(far).add(eye);
    uPlan.value.set(ray.x, ray.y, ray.z, this.open * far * (camera.aspect < 1 ? NARROW : SPREAD));
  }
}
