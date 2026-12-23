import * as THREE from "three";
import type { Uniforms } from "./uniforms";

/** A light of the hall, as it falls on the words of the page. */
export interface Shine {
  /** Where it comes from, and how far it reaches. Pixels of the page. */
  x: number;
  y: number;
  reach: number;
  /** 0 to 255 each. */
  color: readonly [red: number, green: number, blue: number];
  /** 0 to 1. */
  power: number;
}

/** What the words get from the hall: how much light is left for all of them, 0 to 1, and its lights. */
export interface Shining {
  left: number;
  lights: Shine[];
}

/** Metres that each light reaches. The words stand near the eye, so the whole basin shines on them. */
const REACH = { water: 13, fire: 13, bolt: 15 };
/** One wall without lamps is not a dark hall yet. */
const DUSK = [0.35, 0.85] as const;
/** Metres from the hand to where the torch usually lands. */
const THROW = 12;
/** The cone of the torch, as a share of the height of the picture. */
const TORCH = 0.3;
const RED = [255, 92, 60] as const;
const COLD = [222, 236, 255] as const;
const WARM = [255, 243, 219] as const;
/** In a power cut the words keep this much, so they can still be read. */
const NIGHT = 0.46;
/** Lightning blinds: what it does not hit looks darker for that moment. */
const BLINDS = 0.42;
/** Less than this is not worth a repaint. */
export const FAINT = 0.02;

/** Finds the lights of the hall that fall on the words of the page. */
export class Shines {
  private readonly spot = new THREE.Vector3();
  private readonly pool = new THREE.Vector3();

  constructor(
    private readonly uniforms: Pick<
      Uniforms,
      "uN" | "uC" | "uAway" | "uBlaze" | "uBlazeTint" | "uFlash" | "uStrike" | "uTorch" | "uTorchAt"
    >,
  ) {}

  /** `count` shapes stand in the hall. `dark` says how much of its light is missing, 0 to 1. */
  read(
    count: number,
    dark: number,
    camera: THREE.PerspectiveCamera,
    width: number,
    height: number,
  ): Shining {
    const { uN, uC, uAway, uBlaze, uBlazeTint, uFlash, uStrike, uTorch, uTorchAt } = this.uniforms;
    const { spot, pool } = this;
    const lights: Shine[] = [];
    const add = (reach: number, color: Shine["color"], power: number, pixels = 0) => {
      if (power < FAINT) return;
      const far = -spot.applyMatrix4(camera.matrixWorldInverse).z;
      // Behind the visitor it lights nothing that they read.
      if (far < camera.near) return;
      const metre = (camera.projectionMatrix.elements[5]! * height) / 2 / far;
      spot.applyMatrix4(camera.projectionMatrix);
      lights.push({
        x: (spot.x * 0.5 + 0.5) * width,
        y: (0.5 - spot.y * 0.5) * height,
        reach: pixels || reach * metre,
        color,
        power: Math.min(1, power),
      });
    };

    // The first ones lie on top, as sharp light does over a glow.
    const torch = uTorch.value;
    spot.set(torch.x, torch.y, torch.z).multiplyScalar(THROW).add(uTorchAt.value);
    add(0, WARM, torch.w, TORCH * height);

    const strike = uStrike.value;
    spot.set(strike.x, strike.y, strike.z);
    const flash = Math.min(1, uFlash.value);
    add(REACH.bolt, COLD, flash);

    const fire = uBlaze.value;
    const { x: r, y: g, z: b } = uBlazeTint.value;
    // White letters keep some of their own white, even next to a deep orange.
    const tint = [r, g, b].map((v) => Math.round(255 * (0.25 + 0.75 * Math.min(1, v))));
    spot.set(fire.x, fire.y, fire.z);
    add(REACH.fire, tint as [number, number, number], fire.w);

    // What has fallen glows on the water: one light in the middle of it.
    let fallen = 0;
    pool.set(0, 0, 0);
    for (let i = 0; i < count; i++) {
      const down = uN.value[i]!.y;
      fallen += down;
      pool.addScaledVector(uC.value[i]!, down);
    }
    if (fallen > 0) {
      spot.copy(pool.divideScalar(fallen)).setY(0);
      add(REACH.water, RED, Math.min(1, fallen) * 0.9 * (1 - uAway.value));
    }

    const night = THREE.MathUtils.smoothstep(dark, ...DUSK);
    return { left: (1 - (1 - NIGHT) * night) * (1 - BLINDS * flash), lights };
  }
}
