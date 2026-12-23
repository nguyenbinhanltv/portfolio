/**
 * Records the simulation, so that an outage can be shown again. A system is a few dozen numbers, so a
 * moment of it is one row, and half a minute fits in about 300 KB.
 */
import { recouple, type Controls, type NodeState, type World } from "./engine";

export type Settings = Required<Controls>;

/** Rows a second. In between, what flows is blended. */
export const RATE = 15;
/** Longest outage that is kept from its beginning, in seconds. */
const LONGEST = 36;
/** Seconds to show before the first service falls. */
export const LEAD = 1.5;
/** An outage is over once everything has been up for this many seconds, and nothing is under repair. */
export const SETTLED = 3;

const FIELDS = [
  "queued",
  "down",
  "wait",
  "throughput",
  "open",
  "again",
  "standby",
  "lag",
  "served",
  "age",
  "strain",
  "shed",
  "hurt",
  "instances",
  "which",
  "lost",
  "hotFor",
  "coldFor",
  "failing",
  "overrun",
  "pause",
  "next",
  "budget",
  "bypassed",
  "backoff",
  "breaker",
  "fallback",
] as const satisfies readonly Exclude<keyof NodeState, "cold">[];
/** The first ones change smoothly from row to row. */
const FLOWING = 13;
const REST = 8;

const widthOf = ({ def }: World) =>
  def.nodes.reduce((sum, n) => sum + FIELDS.length + n.max, 0) + def.links.length * 2 + REST;

type Row = Float32Array | Float64Array;

function write(row: Row, at: number, world: World, now: Settings): void {
  for (const { id } of world.def.nodes) {
    const node = world.nodes[id]!;
    for (const field of FIELDS) row[at++] = Number(node[field]);
    for (const cold of node.cold) row[at++] = cold;
  }
  for (const flow of world.flow) row[at++] = flow;
  for (const refused of world.refused) row[at++] = refused;
  const { success, latency, waiting, instances, share } = world;
  const { load, autoscale, limit } = now;
  for (const value of [success, latency, waiting, instances, share ?? -1, load, +autoscale, +limit])
    row[at++] = value;
}

/** Whether it is on or off, rather than a number. */
const isSwitch = (
  field: (typeof FIELDS)[number],
): field is "bypassed" | "backoff" | "breaker" | "fallback" =>
  field === "bypassed" || field === "backoff" || field === "breaker" || field === "fallback";

/** Puts a moment back into the world. `t` is the share of the way from row `a` to row `b`. */
function read(row: Row, a: number, b: number, t: number, world: World): Settings {
  const take = () => row[(b++, a++)]!;
  const blend = () => {
    const [from, to] = [row[a++]!, row[b++]!];
    // Between up and down there is nothing.
    return from > 0 === to > 0 ? from + (to - from) * t : from;
  };
  let rewired = false;
  for (const { id } of world.def.nodes) {
    const node = world.nodes[id]!;
    FIELDS.forEach((field, i) => {
      if (isSwitch(field)) {
        const on = take() > 0;
        rewired ||= field === "bypassed" && on !== node.bypassed;
        node[field] = on;
      } else node[field] = i < FLOWING ? blend() : take();
    });
    for (let i = 0; i < node.cold.length; i++) node.cold[i] = blend();
  }
  if (rewired) recouple(world);
  world.flow.forEach((_, i) => (world.flow[i] = blend()));
  world.refused.forEach((_, i) => (world.refused[i] = blend()));
  world.success = blend();
  world.latency = blend();
  world.waiting = blend();
  world.instances = take();
  const share = take();
  world.share = share < 0 ? undefined : share;
  return { load: take(), autoscale: take() > 0, limit: take() > 0 };
}

/** The present, exactly, to come back to. */
export class Bookmark {
  private readonly row: Float64Array;
  constructor(
    private readonly world: World,
    now: Settings,
  ) {
    this.row = new Float64Array(widthOf(world));
    write(this.row, 0, world, now);
  }
  restore(): Settings {
    return read(this.row, 0, 0, 0, this.world);
  }
}

/** An outage from shortly before the first fall until all is well again. Times are in seconds. */
export class Incident {
  readonly seconds: number;
  constructor(
    private readonly rows: Float32Array,
    private readonly width: number,
    readonly falls: readonly { id: string; at: number }[],
    readonly returns: readonly { id: string; at: number }[],
  ) {
    this.seconds = (rows.length / width - 1) / RATE;
  }
  /** The last fall up to this moment. */
  lastFall(at: number): { id: string; at: number } | undefined {
    return this.falls.findLast((fall) => fall.at <= at);
  }
  /**
   * What a service has been through by this moment: the seconds it lay on the floor, and those since
   * it came back, which are below 0 while it lies there. Undefined if it never moved.
   */
  fateOf(id: string, at: number): { lay: number; back: number } | undefined {
    const fall = this.falls.findLast((f) => f.id === id && f.at <= at);
    if (!fall) return undefined;
    const back = this.returns.find((r) => r.id === id && r.at > fall.at);
    if (!back || back.at > at) return { lay: at - fall.at, back: -1 };
    return { lay: back.at - fall.at, back: at - back.at };
  }
  /** Sets the world to this moment. */
  show(seconds: number, world: World): Settings {
    const last = this.rows.length / this.width - 1;
    const place = Math.min(last, Math.max(0, seconds * RATE));
    const row = Math.floor(place);
    const next = Math.min(last, row + 1);
    return read(this.rows, row * this.width, next * this.width, place - row, world);
  }
}

/** Runs all the time, and keeps the last outage once it is over. */
export class Tape {
  /** The last outage that is over. */
  incident: Incident | undefined;

  private readonly width: number;
  private readonly rows: Float32Array;
  private readonly most = LONGEST * RATE;
  /** Rows written so far. The newest is in place `written - 1`, counted around the ring. */
  private written = 0;
  private owed = 0;
  /** Row in which the present outage began. */
  private began: number | undefined;
  private upSince = 0;
  private readonly down = new Set<string>();
  private falls: { id: string; row: number }[] = [];
  private returns: { id: string; row: number }[] = [];

  constructor(private readonly world: World) {
    this.width = widthOf(world);
    this.rows = new Float32Array(this.width * this.most);
    // What is down from the start is not an outage that somebody watched.
    for (const { id } of world.def.nodes) if (world.nodes[id]!.down > 0) this.down.add(id);
  }

  record(seconds: number, now: Settings): void {
    this.owed += seconds * RATE;
    if (this.owed < 1) return;
    // A slow frame leaves a gap rather than several rows of the same.
    this.owed %= 1;
    const { world, down, written: row } = this;
    write(this.rows, (row % this.most) * this.width, world, now);
    this.written++;
    for (const { id } of world.def.nodes) {
      const gone = world.nodes[id]!.down > 0;
      if (gone === down.has(id)) continue;
      if (gone) {
        if (down.size === 0 && this.began === undefined) {
          this.began = row;
          this.falls = [];
          this.returns = [];
        }
        down.add(id);
        this.falls.push({ id, row });
      } else {
        down.delete(id);
        this.returns.push({ id, row });
      }
    }
    if (down.size > 0) this.upSince = row;
    if (this.began === undefined || row - this.upSince < SETTLED * RATE) return;
    if (world.def.nodes.every(({ id }) => world.nodes[id]!.standby === 0)) this.keep(row);
  }

  private keep(last: number): void {
    const { rows, width, most, world } = this;
    const first = Math.max(0, last - most + 1, this.began! - Math.round(LEAD * RATE));
    const kept = new Float32Array((last - first + 1) * width);
    for (let row = first; row <= last; row++) {
      const at = (row % most) * width;
      kept.set(rows.subarray(at, at + width), (row - first) * width);
    }
    const timed = (events: { id: string; row: number }[]) =>
      events
        .filter(({ row }) => row >= first)
        .map(({ id, row }) => ({ id, at: (row - first) / RATE }));
    const [falls, returns] = [timed(this.falls), timed(this.returns)];
    this.began = undefined;
    // Too long ago to still see how it began.
    if (falls[0] && world.def.nodes.some((n) => n.id === falls[0]!.id))
      this.incident = new Incident(kept, width, falls, returns);
  }
}
