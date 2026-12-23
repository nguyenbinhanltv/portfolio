import type { SystemNode } from "../content/types";
import {
  COLD_SECONDS,
  isOverloaded,
  type NodeState,
  paceOf,
  power,
  type World,
} from "../sim/engine";

/** What the numbers of the simulation look like in the hall. */

/** In units of ten jobs. */
const QUEUE_FILL = 7.2;

/** How busy a node looks, 0 to 1. A queue is as full as the work in it: half at 50 jobs, nearly full at 200. */
export function busyOf(n: SystemNode, s: NodeState): number {
  if (n.kind === "queue") return 1 - Math.exp(-s.queued / QUEUE_FILL);
  return Math.min(1, s.throughput / (n.capacity * Math.max(paceOf(COLD_SECONDS), power(s))));
}

/** Whether a service that reads from this queue is down or behind. */
function strained({ def, nodes }: World, queue: string): boolean {
  return def.links.some(({ from, to }) => {
    const reader = nodes[to]!;
    return from === queue && (reader.down > 0 || isOverloaded(reader));
  });
}

/** How far over its limit a node is, 0 to 1. */
export function overloadOf(world: World, id: string): number {
  const s = world.nodes[id]!;
  // Trouble behind a bare cable comes straight back along it, unless a breaker is open.
  if (s.bypassed) return Number(s.open === 0 && strained(world, id));
  return isOverloaded(s) ? Math.min(1, 0.4 + s.wait) : 0;
}

/** The colour of the system: blue while all is well, red when requests fail. */
export function glowOf(success: number, glow: { set(r: number, g: number, b: number): unknown }) {
  const alarm = Math.min(1, (1 - success) * 4);
  glow.set(0.75 + alarm * 0.25, 0.88 - alarm * 0.6, 1 - alarm * 0.85);
}
