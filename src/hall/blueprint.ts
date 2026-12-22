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

/** Lightning shows the bones of the whole hall for this long. Seconds. */
const EXPOSED = 0.3;
/** Then the drawing draws in on what was struck, and is gone after that. */
const CLOSED = 2.3;
/** From any shape to the furthest corner of the hall. Metres. */
const WHOLE = 22;

/** Radius of the drawing, so many seconds after lightning struck. */
export function exposed(since: number): number {
  if (since < 0 || since >= CLOSED) return 0;
  const way = Math.max(0, since - EXPOSED) / (CLOSED - EXPOSED);
  // Fast over the walls, slow around the shape in the middle, where the eye should end.
  return WHOLE * (1 - way) ** 2.6;
}

/** A print of the hall: the drawing runs out from the middle, stays, and goes once the sheet lies on it. */
const RUN_OUT = 0.9;
const STAYS = 1.7;
const GONE = 2.9;
/** The middle of the system, where a print begins. */
const HEART = { x: 0, y: 3.2, z: 0 };

/** Radius of the drawing, so many seconds after a print began. */
export function developed(seconds: number): number {
  if (seconds < 0 || seconds >= GONE) return 0;
  if (seconds > STAYS) return WHOLE * (1 - (seconds - STAYS) / (GONE - STAYS)) ** 2;
  // It gathers speed: the shapes first, then the walls all at once.
  return WHOLE * Math.min(1, seconds / RUN_OUT) ** 1.8;
}

/** Around the hand that holds the hall, the finished room falls back into the drawing it was built from. */
export class Blueprint {
  /** Whether a hand holds it open. */
  held = false;
  /** 0 is shut, 1 is open. */
  private open = 0;
  /** Seconds since the last lightning that a hand kept from showing. */
  private missed = Infinity;
  /** Seconds since a print began. */
  private printing = Infinity;
  private readonly at = new THREE.Vector2();
  private readonly ray = new THREE.Vector3();

  constructor(
    private readonly uniforms: Pick<Uniforms, "uPlan" | "uStrike">,
    private readonly calm: boolean,
  ) {}

  /** Whether there is no drawing to be seen, neither a hand's nor lightning's. */
  get shut(): boolean {
    return this.open === 0 && this.uniforms.uPlan.value.w === 0;
  }

  /** Turns the whole hall into its drawing for a moment. Resolves when nothing else is left to see. */
  print(): Promise<void> {
    if (this.calm) return Promise.resolve();
    this.printing = 0;
    return new Promise((done) => setTimeout(done, RUN_OUT * 1000 + 120));
  }

  /** `pointer` is where the hand is, -1 to 1. `struck`: seconds since the last lightning. */
  step(
    dt: number,
    pointer: THREE.Vector2,
    camera: THREE.PerspectiveCamera,
    struck = Infinity,
  ): void {
    const { uPlan, uStrike } = this.uniforms;
    const goal = Number(this.held);
    this.printing += dt;
    const print = developed(this.printing);
    if (print > 0 && goal === 0 && this.open === 0) {
      uPlan.value.set(HEART.x, HEART.y, HEART.z, print);
      return;
    }
    if (goal === 0 && this.open === 0) {
      const { x, y, z } = uStrike.value;
      // It must not jump out half way once the hand lets go. Only a new one starts from the beginning.
      if (struck < this.missed) this.missed = Infinity;
      else this.missed = this.missed === Infinity ? Infinity : struck;
      // Nobody should see the whole hall change at once who asked for less motion.
      const free = !this.calm && this.missed === Infinity;
      uPlan.value.set(x, y, z, free ? exposed(struck) : 0);
      return;
    }
    this.missed = struck;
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
