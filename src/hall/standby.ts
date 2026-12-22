import type { SystemDef } from "../content/types";
import { FAILOVER_SECONDS, HANDOVER, OUTAGE_SECONDS, TRANSIT, type NodeState } from "../sim/engine";
import { HEIGHT, nodeScale, placeNode, type Layout } from "./shapes";

/** Seconds in which a shape can move to the place of its standby, or away from it. */
export const STEP_ASIDE = 0.8;
/** Metres it stands in front of the first copy, so that the two never touch. */
export const NEARER = 0.55;
/** How far beside and above the first copy it may stand, in heights of a shape. Best places first. */
const ASIDE = [1.1, 0.85, 1.35, 0.6];
const ABOVE = [0, 0.25, -0.25, 0.5];
/** The space a shape needs with its name, around its middle and in its own heights. */
const HALF = 0.62;
const TOP = 0.55;
const BOTTOM = 1.05;

/** The largest part of a shape that may be missing, so that it can still be recognised. */
const MOST_MISSING = 0.6;
/** Seconds of lag that take about two thirds of that away. */
const FAR_BEHIND = 1.5;

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/**
 * How far the standby has moved into its place, and how much of the first copy still lies on the floor,
 * 0 to 1 each. It follows from the state alone, so a replay shows the same in both directions.
 */
export function standing({ down, standby }: Pick<NodeState, "down" | "standby">): {
  beside: number;
  lying: number;
} {
  if (standby === 0) return { beside: 0, lying: 0 };
  // Both are down. The standby falls on what is left of the first.
  if (standby < 0) return { beside: smooth(1 - (OUTAGE_SECONDS - down) / STEP_ASIDE), lying: 1 };
  const left = smooth(standby / HANDOVER);
  // The curve on which every shape falls.
  const fallen = 1 - Math.exp(-3 * (OUTAGE_SECONDS - standby));
  return {
    beside: Math.min(left, smooth(1 - down / FAILOVER_SECONDS)),
    lying: Math.min(left, fallen),
  };
}

/** The share of the shape that a standby does not have, when it is this many seconds behind. */
export const missingAt = (lag: number): number =>
  MOST_MISSING * (1 - Math.exp(-Math.max(0, lag - TRANSIT) / FAR_BEHIND));

/** Share of the way home that a lost dot needs for itself. The others wait for their turn. */
export const FLIGHT = 0.4;

/**
 * What a standby at work is short of: the share of the shape when it took over, how much of that is on
 * its way back or there again, 0 to 1, and the share that has not arrived yet.
 */
export function returning({ lag, lost }: Pick<NodeState, "lag" | "lost">): {
  gone: number;
  way: number;
  missing: number;
} {
  const gone = missingAt(lost);
  if (gone === 0) return { gone, way: 0, missing: 0 };
  const way = 1 - (lag - TRANSIT) / (lost - TRANSIT);
  return { gone, way, missing: gone * Math.min(1, (1 - way) / (1 - FLIGHT)) };
}

/** A place beside a store, along x and y, that covers no other shape and stays in the picture. */
export function berthOf(def: SystemDef, id: string, layout: Layout): { x: number; y: number } {
  const size = nodeScale(layout) * HEIGHT.store;
  const place = placeNode(
    def.nodes.find((n) => n.id === id)!,
    layout,
  );
  const others = def.nodes.filter((n) => n.id !== id).map((n) => placeNode(n, layout));
  const reach = Math.max(Math.abs(place.x), ...others.map((o) => Math.abs(o.x)));
  const top = Math.max(place.y, ...others.map((o) => o.y));

  const covered = (x: number, y: number) => {
    let area = 0;
    for (const o of others) {
      const wide = 2 * HALF * size - Math.abs(place.x + x - o.x);
      const tall = (TOP + BOTTOM) * size - Math.abs(place.y + y - o.y);
      area += Math.max(0, wide) * Math.max(0, tall);
    }
    // The picture ends soon beside the system. Above it there is more room.
    return area + Math.max(0, Math.abs(place.x + x) - reach) + Math.max(0, place.y + y - top) * 0.3;
  };
  let best = { x: 0, y: 0, cost: Infinity };
  for (const far of ASIDE)
    for (const up of ABOVE)
      for (const side of [1, -1]) {
        const [x, y] = [side * far * size, up * size];
        const cost = covered(x, y);
        if (cost < best.cost - 0.01) best = { x, y, cost };
      }
  return { x: best.x, y: best.y };
}
