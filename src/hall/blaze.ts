import * as THREE from "three";
import type { NodeKind } from "../content/types";
import type { World } from "../sim/engine";
import { NODE_TURN, nodeScale, type Layout } from "./shapes";
import { stackHeight } from "./stack";
import type { Uniforms } from "./uniforms";

/** Something that glows because it goes wrong: sparks at a gate, or calls that pile up. */
export interface Fire {
  readonly at: THREE.Vector3;
  readonly tint: THREE.Vector3;
  /** 0 to 1. */
  power: number;
  /** How closely the light keeps up with it, per second. Without one it takes its time. */
  pace?: number;
}

export const newFire = (): Fire => ({
  at: new THREE.Vector3(),
  tint: new THREE.Vector3(1, 0.58, 0.24),
  power: 0,
});

/**
 * Half the size of each shape before scaling: along it, up, and through it. Rings let light pass, so
 * what we do not run throws no shadow.
 */
export const BULK: Record<NodeKind, readonly [number, number, number]> = {
  service: [0.47, 0.46, 0.47],
  store: [0.48, 0.46, 0.48],
  queue: [0.76, 0.28, 0.28],
  client: [0.42, 0.54, 0.11],
  device: [0.5, 0.5, 0.2],
  external: [0, 0, 0],
};
/**
 * Metres the light hangs behind the trouble, seen from the visitor. That way the shapes cut the light
 * that comes toward them, and dark shafts run through the wet air.
 */
const BEHIND = 0.95;
/** On upright phones the shapes fill the picture, and the glow lies over all their names. */
const STRENGTH: Record<Layout, number> = { wide: 1, side: 0.85, tall: 0.62 };
/** Metres that the light wanders. Ten times as far away, the shadows on the walls tremble. */
const RESTLESS = 0.045;
/** The brightness hardly changes: a whole hall that flickers can harm people. */
const FLICKER = 0.07;

/** Metres. A shape that is flatter throws no shadow. */
const THIN = 0.05;
const [COS, SIN] = [Math.cos(NODE_TURN), Math.sin(NODE_TURN)];

/** One light in the middle of the trouble, and what stands around it to throw shadows. */
export class Blaze {
  private power = 0;
  private readonly at = new THREE.Vector3();

  constructor(
    private readonly uniforms: Uniforms,
    private readonly still: boolean,
  ) {}

  step(dt: number, fires: readonly Fire[], world: World, layout: Layout): void {
    const { uBlaze, uBlazeTint, uT } = this.uniforms;
    const fire = fires.reduce((most, f) => (f.power > most.power ? f : most));
    const ease = (rate: number) => 1 - Math.exp(-dt * rate);
    if (fire.power > 0) {
      // From dark it starts where the trouble is. Later it moves over.
      const move = this.power < 0.03 ? 1 : ease(fire.pace ?? 5);
      this.at.lerp(fire.at, move);
      uBlazeTint.value.lerp(fire.tint, move);
    }
    this.power += (fire.power * STRENGTH[layout] - this.power) * ease(fire.pace ?? 4);
    if (this.power < 0.004 && fire.power === 0) this.power = 0;
    const { x, y, z } = this.at;
    const t = this.still ? 0 : uT.value;
    const sway = (a: number, b: number) => RESTLESS * Math.sin(t * a) * Math.sin(t * b + a);
    const flicker = 1 + FLICKER * Math.sin(t * 9.1) * Math.sin(t * 5.3);
    uBlaze.value.set(x + sway(6.7, 10.9), y + sway(8.3, 4.1), z - BEHIND + sway(5.9, 9.7), 0);
    uBlaze.value.w = this.power * flicker;
    const { uTorch, uSoaked } = this.uniforms;
    if (this.power > 0 || uTorch.value.w > 0 || uSoaked.value > 0) this.arrange(world, layout);
  }

  /** Where the shapes stand now. One that lies on the floor, or is left out, is in nobody's way. */
  private arrange({ def, nodes }: World, layout: Layout): void {
    const { uBulk, uMid, uStand, uC, uN, uRise, uCable } = this.uniforms;
    const scale = nodeScale(layout);
    let k = 0;
    def.nodes.forEach((n, i) => {
      const { y: down, w: instances } = uN.value[i]!;
      const up = nodes[n.id]!.down > 0 ? 1 - down : uRise.value[i]!;
      const there = scale * up * (1 - uCable.value[i]!);
      const stack = stackHeight(instances);
      const [along, tall, through] = BULK[n.kind];
      if (tall * there * stack < THIN) return;
      uBulk.value[k]!.set(1 / (along * there), 1 / (tall * there * stack), 1 / (through * there));
      const { x, y, z } = uC.value[i]!;
      // A stack grows upward from its foot.
      const middle = y + tall * scale * (stack - 1);
      uMid.value[k++]!.set(x * COS - z * SIN, middle, x * SIN + z * COS);
    });
    uStand.value = k;
  }
}
