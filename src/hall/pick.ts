import type { SystemDef } from "../content/types";

/** Where a shape stands on screen, and how far it reaches from its middle, in pixels. */
export interface Target {
  id: string;
  x: number;
  y: number;
  halfWidth: number;
  halfHeight: number;
}

/** The shape under the pointer. Where two overlap, the one whose middle is nearer. */
export function pick(targets: readonly Target[], x: number, y: number): string | undefined {
  let best = 1;
  let found: string | undefined;
  for (const t of targets) {
    const away = Math.hypot((x - t.x) / t.halfWidth, (y - t.y) / t.halfHeight);
    if (away < best) [best, found] = [away, t.id];
  }
  return found;
}

/** A node together with everything it talks to directly. */
export function neighbours(def: SystemDef, id: string): ReadonlySet<string> {
  const near = new Set([id]);
  for (const { from, to } of def.links) {
    if (from === id) near.add(to);
    if (to === id) near.add(from);
  }
  return near;
}
