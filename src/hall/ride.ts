import type { SystemDef } from "../content/types";
import { fallbackOf, HEDGE_AFTER, HOP_SECONDS, TIMEOUT, type World } from "../sim/engine";
import { enters, leaves } from "./balance";
import type { Layout } from "./shapes";
import type { Pose } from "./shots";

/** One request on its way through a system, and the camera that goes along with it. */

/** Seconds from one service to the next. Slow enough to see where it goes. */
const TRAVEL = 1.35;
/** Seconds inside a service that answers at once. */
const DWELL = 0.6;
/** A service that is behind keeps the request longer, up to this. */
const LONGEST = 3;
/** In a cold instance: seconds until the caller asks a second one, until that has the request, and to see it. */
const [ASKS, LEAPS, SEES] = [0.55, 0.5, 0.5];
/** Longer than any outage, so a request never hangs for good. */
const PATIENCE = 12;
/** Seconds the answer needs back over one connection. */
const REPLY = 0.9;
/** Seconds to look at the whole way from afar, once everything is done. */
const CLOSING = 3;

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

export function along<P extends Point>(out: P, a: Point, b: Point, t: number): P {
  const arc = Math.sin(t * Math.PI);
  out.x = a.x + (b.x - a.x) * t;
  out.y = a.y + (b.y - a.y) * t + arc * 0.22;
  out.z = a.z + (b.z - a.z) * t + arc * 0.5;
  return out;
}

export class Ride {
  route: readonly string[];
  /** Seconds of simulated time each service took. The page shows them next to the names. */
  readonly spent = new Map<string, number>();
  /** The place in the route of the service that answers. Whatever comes after it is done later. */
  answers: number;
  /** Seconds until the visitor had the answer, and until all the work was done. */
  answered: number | undefined;
  done: number | undefined;
  /** Seconds until the call failed, if the service behind it was down and no queue in between. */
  failed: number | undefined;
  /** The request has reached its end. The camera steps back and the whole way lights up. */
  closing = false;
  over = false;

  /** How many connections the answer has gone back. */
  private back = 0;
  private closed = 0;
  private leg = 0;
  /** 0 inside the service, up to 1 at the next one. */
  private way = 0;
  private stay = 0;
  private held = 0;
  /** The services in which a second instance was quicker, and which one that was. */
  private readonly seconds = new Map<string, number>();

  constructor(world: World, from: string) {
    const { links } = world.def;
    this.route = routeFrom(world.def, from);
    const { route } = this;
    const later = route.findIndex((id, i) =>
      links.some((l, k) => world.later[k] && l.from === id && l.to === route[i + 1]),
    );
    this.answers = later < 0 ? route.length - 1 : later;
  }

  /** The service that has the request, or gets it soon. */
  get here(): string {
    return this.route[this.way > 0.6 ? this.leg + 1 : this.leg]!;
  }

  /** The ends of the connection it is on, while it is on one. */
  get link(): readonly [string, string] | undefined {
    if (this.replying) {
      const i = this.answers - Math.floor(this.back);
      return [this.route[i - 1]!, this.route[i]!];
    }
    return this.way > 0 ? [this.route[this.leg]!, this.route[this.leg + 1]!] : undefined;
  }

  /** Whether the route goes over this connection. A failed request only counts what it crossed. */
  takes(from: string, to: string): boolean {
    const i = this.route.indexOf(from);
    return i >= 0 && this.route[i + 1] === to && (this.failed === undefined || i < this.leg);
  }

  /** Whether this service lights up at the end. */
  shines(id: string): boolean {
    return this.failed === undefined ? this.route.includes(id) : this.passed(id);
  }

  /** Whether the answer is on its way back. */
  get replying(): boolean {
    return this.back > 0 && this.back < this.answers;
  }

  /** The service that has the request right now, if it is not between two. */
  get stays(): string | undefined {
    return this.way > 0 || this.closing ? undefined : this.route[this.leg];
  }

  /** Whether the request has been to this service, or is in it. */
  passed(id: string): boolean {
    const i = this.route.indexOf(id);
    return i >= 0 && i <= this.leg;
  }

  /** The instance of this service that answered in place of the first one, and how far the request is there. */
  second(id: string): { to: number; way: number } | undefined {
    const to = this.seconds.get(id);
    if (to === undefined) return undefined;
    const waits = this.way === 0 && this.route[this.leg] === id;
    return { to, way: waits ? smooth(Math.min(1, (this.stay - ASKS) / LEAPS)) : 1 };
  }

  /** `rescue`: the instance that would answer sooner than the one that has the request, below 0 for none. */
  step(dt: number, world: World, rescue: (id: string) => number = () => -1): void {
    if (this.replying) {
      this.back = Math.min(this.back + dt / REPLY, this.answers);
      // The request stays where it is meanwhile, so that both can be followed.
      if (this.replying) return;
      // The answer also waited for calls that lie beside this route.
      this.answered = Math.max(world.latency, this.total(this.answers));
    }
    if (this.closing) {
      this.closed += dt;
      this.over = this.closed > CLOSING;
      return;
    }
    if (this.way > 0) {
      this.way += dt / TRAVEL;
      if (this.way < 1) return;
      this.leg++;
      this.way = this.stay = this.held = 0;
    }
    this.stay += dt;
    const id = this.route[this.leg]!;
    let next = this.route[this.leg + 1];
    const { wait, down, bypassed } = world.nodes[id]!;
    if (this.leg > 0 && down <= 0 && this.stay >= ASKS && this.stay - dt < ASKS) {
      const to = rescue(id);
      if (to >= 0) this.seconds.set(id, to);
    }
    const raced = this.seconds.has(id);
    if (bypassed) {
      // Nobody is there to keep it. It goes straight on.
      this.way = 1e-6;
      return;
    }
    // Without a queue in between, the caller itself waits for the service behind it.
    const direct = next !== undefined && world.nodes[next]!.bypassed;
    // An open breaker answers for the service that is down.
    const refused = direct && world.nodes[next!]!.open > 0;
    if (direct) next = this.route[this.leg + 2];
    // Work waits where it is while the next service is down. That is what the queues are for.
    const blocked = down > 0 || (next !== undefined && world.nodes[next]!.down > 0);
    if (blocked && !refused) this.held += dt;
    if (refused ? this.stay >= DWELL : direct && this.held > TIMEOUT) {
      this.spent.set(id, HOP_SECONDS + wait + Math.min(this.held, TIMEOUT));
      const queue = world.nodes[this.route[this.leg + 1]!]!;
      const store = queue.fallback ? fallbackOf(world.def, this.route[this.leg + 1]!) : undefined;
      if (store !== undefined && world.nodes[store]!.down <= 0) {
        // The last answer is still in a store, so it goes there instead.
        this.route = [...this.route.slice(0, this.leg + 1), store];
        this.answers = this.leg + 1;
        this.way = 1e-6;
        return;
      }
      this.failed = this.total(this.leg);
      this.closing = true;
      return;
    }
    if (this.stay > PATIENCE) this.over = true;
    const least = raced ? ASKS + LEAPS + SEES : DWELL;
    if (blocked || this.stay < least + Math.min(wait, LONGEST)) return;
    // The visitor's own device is not part of the response time.
    if (this.leg > 0 && !this.spent.has(id))
      this.spent.set(id, HOP_SECONDS + wait + this.held + (raced ? HEDGE_AFTER : 0));
    if (!next) {
      this.closing = true;
      this.done = this.total(this.leg);
    }
    if (this.leg === this.answers && this.answered === undefined && this.leg > 0) this.back = 1e-6;
    else if (next) this.way = 1e-6;
  }

  /** Seconds spent up to this place in the route. */
  private total(leg: number): number {
    return this.route.slice(0, leg + 1).reduce((sum, id) => sum + (this.spent.get(id) ?? 0), 0);
  }

  /**
   * Where the request is, along the same arcs that all the others take. `above`: how far over the middle
   * of each service the instance is that takes it.
   */
  at<P extends Point>(out: P, placeOf: (id: string) => Point, above: (id: string) => number): P {
    const from = this.route[this.leg]!;
    const to = this.route[this.leg + 1] ?? from;
    const t = smooth(Math.min(1, this.way));
    along(out, placeOf(from), placeOf(to), t);
    out.y += leaves(t) * above(from) + enters(t) * above(to);
    return out;
  }

  /** Where the answer is, while it is on its way back over the same arcs. */
  answerAt<P extends Point>(
    out: P,
    placeOf: (id: string) => Point,
    above: (id: string) => number,
  ): P | undefined {
    if (!this.replying) return undefined;
    const [to, from] = this.link!;
    const t = 1 - (this.back % 1);
    along(out, placeOf(to), placeOf(from), t);
    out.y += leaves(t) * above(to) + enters(t) * above(from);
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
