import * as THREE from "three";
import type { World } from "../sim/engine";
import type { Twin } from "../sim/twin";
import { Blaze } from "./blaze";
import { Knot } from "./knot";
import { mendedOf, seenOf, storeysOf } from "./outline";
import { busyOf, glowOf, overloadOf } from "./signs";
import { count } from "./stack";
import type { Layout } from "./shapes";
import type { Uniforms } from "./uniforms";

/** Seconds for a service to climb back out of the water. */
export const RISE = 1.7;

/** What looks different in a system without its queue. Everything else is the same hall. */
const OWN = [
  "uN",
  "uRise",
  "uCable",
  "uKept",
  "uF",
  "uGlow",
  "uBlaze",
  "uBlazeTint",
  "uMid",
  "uBulk",
  "uStand",
] as const satisfies (keyof Uniforms)[];

type Value = number | THREE.Vector3 | THREE.Vector4 | (number | THREE.Vector3 | THREE.Vector4)[];
const one = <T extends number | THREE.Vector3 | THREE.Vector4>(v: T): T =>
  typeof v === "number" ? v : (v.clone() as T);
const cloneOf = (v: Value): Value => (Array.isArray(v) ? v.map(one) : one(v));

/**
 * The basin as a window: during an outage it does not mirror the hall, but the same system without its
 * queue. Both are drawn with the same shapes and shaders. Only the numbers change hands for a moment,
 * while the mirror picture is drawn.
 */
export class Other {
  readonly knot: Knot;
  private readonly blaze: Blaze;
  private values: Value[] = [];
  private twin: Twin | undefined;
  /** Whether calls pile up there. Their knot is only ever seen in the water. */
  private piled = false;
  /** How far the water has turned from a mirror into a window, 0 to 1. */
  level = 0;
  /** How much goes wrong there, 0 to 1. */
  alarm = 0;

  constructor(
    private readonly uniforms: Uniforms,
    dots: number,
    private readonly still: boolean,
  ) {
    this.knot = new Knot(uniforms, dots, still);
    this.blaze = new Blaze(uniforms, still);
  }

  /** From here on both go their own ways. Without a twin the water turns back into a mirror. */
  show(twin: Twin | undefined): void {
    // It starts from what is seen now, so nothing jumps.
    if (twin && !this.shows) this.values = OWN.map((k) => cloneOf(this.uniforms[k].value));
    this.twin = twin;
  }

  /** Another system hangs in the hall. */
  clear(): void {
    this.twin = undefined;
    this.level = 0;
    this.piled = false;
    this.knot.clear();
  }

  get shows(): boolean {
    return this.twin !== undefined || this.level > 0;
  }

  /** Draws the picture in the water. */
  draw(picture: () => void): void {
    this.knot.mesh.visible = this.piled;
    this.during(picture);
    this.knot.mesh.visible = false;
  }

  private swap(): void {
    OWN.forEach((k, i) => {
      const uniform = this.uniforms[k] as { value: Value };
      [uniform.value, this.values[i]] = [this.values[i]!, uniform.value];
    });
  }

  /** Does this while the hall has the numbers of the other system. */
  private during(work: () => void): void {
    if (!this.shows) return work();
    this.swap();
    work();
    this.swap();
  }

  step(dt: number, real: World, layout: Layout): void {
    if (!this.shows) return;
    const ease = (rate: number) => (this.still ? 1 : 1 - Math.exp(-dt * rate));
    this.level += (Number(!!this.twin) - this.level) * ease(this.twin ? 1.6 : 1.1);
    if (!this.twin && this.level < 0.01) return this.clear();
    // On the way back it follows the real one until nobody can tell them apart.
    const world = this.twin?.world ?? real;
    this.during(() => {
      this.read(dt, world, ease);
      this.knot.step(dt, world);
      this.piled = this.knot.mesh.visible;
      this.knot.mesh.visible = false;
      this.blaze.step(dt, [this.knot.fire], world, layout);
    });
  }

  /** The same as the hall does for the real system, less everything that only a hand can set off. */
  private read(dt: number, world: World, ease: (rate: number) => number): void {
    const { def, nodes } = world;
    const { uN, uRise, uCable, uKept, uF, uLit, uAside, uGlow } = this.uniforms;
    def.nodes.forEach((n, i) => {
      const s = nodes[n.id]!;
      const u = uN.value[i]!;
      const way = this.still ? 1 : dt / 0.5;
      uCable.value[i]! += THREE.MathUtils.clamp(Number(s.bypassed) - uCable.value[i]!, -way, way);
      u.x += (busyOf(n, s) - u.x) * ease(7);
      u.z += (overloadOf(world, n.id) - u.z) * ease(3.5);
      const rise = uRise.value;
      if (s.down > 0) rise[i] = 1;
      else if (u.y > 0.95 && rise[i] === 1 && !this.still) rise[i] = 0;
      else rise[i] = Math.min(1, rise[i]! + dt / RISE);
      u.y += (Number(s.down > 0) - u.y) * ease(3);
      const lying = s.down > 0 || rise[i] === 0;
      u.w = lying || this.still ? s.instances : count(u.w, s.instances, dt);
      const storeys = s.down > 0 ? storeysOf(s, n.min) : u.w;
      uKept.value[i]!.set(seenOf(s, u.y, rise[i]!, uAside.value[i]!.w), mendedOf(s), storeys);
    });
    world.flow.forEach((rate, i) => {
      const f = uF.value[i]!;
      const { from, to } = def.links[i]!;
      const [a, b] = [nodes[from]!, nodes[to]!];
      const gone = (a.down > 0 && b.down > 0) || a.open > 0 || b.open > 0;
      const lit = (id: string) => uLit.value[def.nodes.findIndex((n) => n.id === id)]!;
      f.x += (rate - f.x) * ease(7);
      f.z += ((gone ? 0 : lit(from) * lit(to)) - f.z) * ease(4);
    });
    glowOf(world.success, uGlow.value);
    this.alarm = Math.min(1, (1 - world.success) * 4);
  }
}
