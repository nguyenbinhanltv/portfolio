import * as THREE from "three";
import { GIVES_WAY, type World } from "../sim/engine";
import { newFire } from "./blaze";
import type { Uniforms } from "./uniforms";

/** Red while it warms up, yellow before it gives way. */
const WARM = new THREE.Vector3(1, 0.3, 0.06);
const HOT = new THREE.Vector3(1, 0.5, 0.19);

/**
 * A store that has too much to do, because it answers for a service that is down: it glows, its glass
 * cracks from within, embers rise from it, and it lights up the hall. Then it gives way.
 */
export class Sear {
  readonly fire = newFire();
  private store = -1;

  constructor(
    private readonly uniforms: Uniforms,
    private readonly still: boolean,
  ) {}

  /** Another system hangs in the hall. */
  clear(): void {
    this.store = -1;
    this.fire.power = 0;
    this.uniforms.uSear.value.set(-1, 0);
  }

  /** `exact`: a replay, which a hand may move to and fro. */
  step(dt: number, { def, nodes }: World, exact = false): void {
    const { fire, uniforms } = this;
    const glow = uniforms.uSear.value;
    const worst = def.nodes.reduce(
      (most, n, i) =>
        nodes[n.id]!.strain > (nodes[def.nodes[most]?.id ?? ""]?.strain ?? 0) ? i : most,
      -1,
    );
    if (worst >= 0) this.store = worst;
    if (this.store < 0) return;
    const { strain, down } = nodes[def.nodes[this.store]!.id]!;
    const goal = Math.min(1, strain / GIVES_WAY);
    // It cools slowly, also while it falls.
    const rate = goal > glow.y ? 9 : down > 0 ? 1.6 : 3;
    glow.set(
      this.store,
      this.still || exact ? goal : glow.y + (goal - glow.y) * (1 - Math.exp(-dt * rate)),
    );
    fire.at.copy(uniforms.uC.value[this.store]!);
    // What lies on the floor throws its light from there.
    fire.at.y *= 1 - uniforms.uN.value[this.store]!.y * 0.9;
    fire.tint.copy(WARM).lerp(HOT, glow.y * glow.y);
    fire.power = glow.y * Math.sqrt(glow.y) * 0.95;
    if (goal === 0 && glow.y < 0.004) this.clear();
  }
}
