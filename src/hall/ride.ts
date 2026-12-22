import type { SystemDef } from "../content/types";
import { HOP_SECONDS, type World } from "../sim/engine";
import type { Layout } from "./shapes";
import type { Pose } from "./shots";

/** One request on its way through a system, and the camera that goes along with it. */

/** Seconds from one service to the next. Slow enough to see where it goes. */
const TRAVEL = 1.35;
/** Seconds inside a service that answers at once. */
const DWELL = 0.6;
/** A service that is behind keeps the request longer, up to this. */
const LONGEST = 3;
/** Longer than any outage, so a request never hangs for good. */
const PATIENCE = 12;
/** Seconds to look at the last stop before the camera leaves. */
const ARRIVED = 1.6;

/** The longest way through the system from here. Of two as long, the one that more work takes. */
export function routeFrom(def: SystemDef, id: string): string[] {
  const walk = (from: string): { ids: string[]; share: number } => {
    let best = { ids: [from], share: 1 };
    for (const link of def.links) {
      if (link.from !== from) continue;
      const rest = walk(link.to);
      const [ids, share] = [[from, ...rest.ids], link.share * rest.share];
      const longer = ids.length - best.ids.length;
      if (longer > 0 || (longer === 0 && share > best.share)) best = { ids, share };
    }
    return best;
  };
  return walk(id).ids;
}

interface Point {
  x: number;
  y: number;
  z: number;
}

const smooth = (t: number) => t * t * (3 - 2 * t);

export class Ride {
  readonly route: readonly string[];
  /** Seconds of simulated time each service took. The page shows them next to the names. */
  readonly spent = new Map<string, number>();
  over = false;

  private leg = 0;
  /** 0 inside the service, up to 1 at the next one. */
  private way = 0;
  private stay = 0;
  private held = 0;

  constructor(def: SystemDef, from: string) {
    this.route = routeFrom(def, from);
  }

  /** The service that has the request, or gets it soon. */
  get here(): string {
    return this.route[this.way > 0.6 ? this.leg + 1 : this.leg]!;
  }

  /** The ends of the connection it is on, while it is on one. */
  get link(): readonly [string, string] | undefined {
    return this.way > 0 ? [this.route[this.leg]!, this.route[this.leg + 1]!] : undefined;
  }

  /** Whether the request has been to this service, or is in it. */
  passed(id: string): boolean {
    const i = this.route.indexOf(id);
    return i >= 0 && i <= this.leg;
  }

  step(dt: number, world: World): void {
    if (this.way > 0) {
      this.way += dt / TRAVEL;
      if (this.way < 1) return;
      this.leg++;
      this.way = this.stay = this.held = 0;
    }
    this.stay += dt;
    const id = this.route[this.leg]!;
    const next = this.route[this.leg + 1];
    const { wait, down } = world.nodes[id]!;
    // Work waits where it is while the next service is down. That is what the queues are for.
    const blocked = down > 0 || (next !== undefined && world.nodes[next]!.down > 0);
    if (blocked) this.held += dt;
    if (this.stay > PATIENCE) this.over = true;
    if (blocked || this.stay < DWELL + (next ? Math.min(wait, LONGEST) : 0)) return;
    // The visitor's own device is not part of the response time.
    if (this.leg > 0 && !this.spent.has(id)) this.spent.set(id, HOP_SECONDS + wait + this.held);
    if (next) this.way = 1e-6;
    else if (this.stay > ARRIVED) this.over = true;
  }

  /** Where the request is, along the same arcs that all the others take. */
  at<P extends Point>(out: P, placeOf: (id: string) => Point): P {
    const a = placeOf(this.route[this.leg]!);
    const b = placeOf(this.route[this.leg + 1] ?? this.route[this.leg]!);
    const t = smooth(Math.min(1, this.way));
    const arc = Math.sin(t * Math.PI);
    out.x = a.x + (b.x - a.x) * t;
    out.y = a.y + (b.y - a.y) * t + arc * 0.22;
    out.z = a.z + (b.z - a.z) * t + arc * 0.5;
    return out;
  }
}

/** In metres: how far the eye stays behind, above and in front of the request, and looks ahead. */
const SEAT: Record<Layout, { behind: number; above: number; front: number; ahead: number }> = {
  wide: { behind: 1.5, above: 0.45, front: 4.7, ahead: 0.35 },
  side: { behind: 1.2, above: 0.3, front: 5, ahead: 0.3 },
  // Upright phones run the flow downwards, so the eye looks down after it.
  tall: { behind: 0, above: 0.9, front: 5.6, ahead: 0 },
};

/** The camera beside the request. It is a pose like any other, so the usual spring takes it there. */
export function rideAlong({ x, y, z }: Point, layout: Layout): Pose {
  const { behind, above, front, ahead } = SEAT[layout];
  const [ex, ez] = [x - behind, z + front];
  return {
    turn: (Math.atan2(ex, ez) * 180) / Math.PI,
    height: Math.max(0.9, y + above),
    back: Math.hypot(ex, ez),
    look: y,
    fov: layout === "side" ? 40 : 46,
    shift: 0,
    lift: 0.05,
    pan: x + ahead,
  };
}
