import type { Random } from "../random";
import type { Knob } from "./knob";

/** How the dots of a form move. The shader knows each by its place in this list. */
export const MOTIONS = [
  "turn",
  "sway",
  "walk",
  "assemble",
  "climb",
  "whip",
  "refine",
  "ship",
  "weigh",
  "forget",
] as const;

/** Parts share one byte with the bones, so there is room for eight of each sixteen. */
export const MAX_PARTS = 8;
export const BONES_PER_PART = 16;

/** What the page needs to know about a form once its dots are in place. */
export interface FormInfo {
  /** Metres it fills above the water, and side to side at its widest. The lamp ring hangs at 7. */
  size: { tall: number; wide: number };
  /** Names that the steps of a project can light. */
  parts: readonly string[];
  motion: (typeof MOTIONS)[number];
  /** The part that glows like the lamps. */
  warm?: string;
  knob?: Knob;
  /** Whether visitors can draw a picture for it to stand as, see art.ts. */
  draws?: true;
  /** Whether visitors can choose how it moves, see gaits.ts. */
  moves?: true;
  /** Whether visitors can burn what it remembers, see memories.ts. */
  burns?: true;
  /** Whether visitors can take a whip in their hand, see lash.ts. */
  cracks?: true;
}

/** One way to arrange the dust. Every project in the Lab stands as one of these. */
export interface Form extends FormInfo {
  /**
   * Fills `rest` with places in metres and `facing` with directions in 127ths. A dot without a
   * direction shines by itself. The last byte of `facing` is the bone plus 16 times the part.
   */
  sample(random: Random, rest: Float32Array, facing: Int8Array, art?: string): void;
}
