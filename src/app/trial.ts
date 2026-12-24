/** What something is good for, seen on the running system: the same trouble with it and without it. */
import type { World } from "../sim/engine";
import type { Scene } from "./scene";

/** Which number tells the difference: the share of the work that fails, or the longest answer. */
export type Measure = "fails" | "waits";

/** What a page asks of the hall. The hall puts in the system that it set up for it. */
export interface Trial {
  system: string;
  scene: Scene;
  seconds: number;
  world?: World;
}

/** Seconds until something falls, so that a visitor sees it whole first, and until the trial is over. */
export const [FALLS, OVER] = [0.8, 14];

/** The number as it is now, in percent or in seconds. */
export const measured = ({ success, latency }: World, measure: Measure): number =>
  measure === "fails" ? 100 * (1 - success) : latency;

/** Seconds on both sides, so that the eye compares them. */
export function figure(value: number, measure: Measure): string {
  if (measure === "fails") return `${Math.round(value)}% fail`;
  return `${value.toFixed(value < 0.1 ? 2 : 1)} s`;
}

/** Whether anybody would call that trouble. */
export const hurts = (value: number, measure: Measure): boolean =>
  value >= (measure === "fails" ? 1 : 0.1);

/** What an address asks for: `traffic-peaks` opens a problem, `traffic-peaks=without` also tries it. */
export function readTrial(hash: string): { problem: string; way?: "with" | "without" } | undefined {
  const [, problem, way] = /^#([a-z][a-z-]*)(?:=(with|without))?$/.exec(hash) ?? [];
  if (!problem) return undefined;
  return way ? { problem, way: way as "with" | "without" } : { problem };
}
