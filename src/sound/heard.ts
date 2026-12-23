import type { PlaceName } from "../hall/buildings";
import { MAX_NODES } from "../hall/shaders";

/** What the hall lets the visitor hear. It says what happens, and not how that sounds. */
export interface Heard {
  place: PlaceName;
  /** Share of the lamps that have power. */
  power: number;
  rain: number;
  /** 1 while the head goes under water. */
  under: number;
  /** How fast time runs. 0 while a hand holds it. */
  pace: number;
  /** Metres a second. */
  speed: number;
  /** Metres from the ear to the water. */
  above: number;
  /** Heat of the kiln. */
  kiln: number;
  /** Seconds since the last lightning, or infinity. */
  since: number;
  /** The system in the middle. Without one, as in the shaft, only the lamps of the room are heard. */
  system: string | undefined;
  services: number;
  /** Whether each of them runs, how close it is to its limit, and where it hangs from left to right. */
  up: Float32Array;
  strain: Float32Array;
  side: Float32Array;
}

export const silence = (): Heard => ({
  place: "hall",
  power: 0,
  rain: 0,
  under: 0,
  pace: 1,
  speed: 0,
  above: 3,
  kiln: 0,
  since: Infinity,
  system: undefined,
  services: 0,
  up: new Float32Array(MAX_NODES),
  strain: new Float32Array(MAX_NODES),
  side: new Float32Array(MAX_NODES),
});
