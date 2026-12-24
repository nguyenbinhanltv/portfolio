/**
 * Keeps what the numbers under the hall have said, and what was down meanwhile. The small lines beside the
 * numbers show the last seconds of it, and the report of an outage tells all of it.
 */
import { type Controls, JOBS_PER_UNIT, type World } from "../sim/engine";
import { keeperOf } from "../sim/twin";

/** How a part was: up, short of one instance, down, or down while its standby takes over. */
export const [UP, SHORT, DOWN, SAVED] = [0, 1, 2, 3];

export interface Moment {
  /** Seconds since the log began. */
  at: number;
  success: number;
  latency: number;
  /** Jobs that wait. */
  waiting: number;
  instances: number;
  load: number;
  /** One for each part, in the order of the system. */
  states: number[];
}

/** From shortly before something fell until all was as before. */
export interface Outage {
  def: World["def"];
  moments: Moment[];
  began: number;
  /** Nothing while it goes on. */
  ended?: number;
  autoscale: boolean;
  limit: boolean;
  /** The queue that kept the work of what fell first, if one did. */
  keeper: string | undefined;
  /** The worst state of any part so far. */
  worst: number;
  /**
   * What came in meanwhile, and what of it failed. With another instance or a standby the count ends as
   * soon as that one works, as it does in the words over the controls.
   */
  came: number;
  failed: number;
}

/** Seconds between two moments, that the lines show, and that a report shows before the fall. */
const [EVERY, SHOWN, LEAD] = [0.25, 20, 1.5];
/** Above this share of success and below this many units more than before, the system is well again. */
const [WELL, MORE] = [0.995, 0.5];
/** Seconds after which nobody waits any longer for the last jobs. */
const PATIENCE = 12;
/** What is down for less than this is only waking up. */
const WAKING = 3;

export class Log {
  at = 0;
  moments: Moment[] = [];
  /** The last one, or the one that goes on. */
  outage: Outage | undefined;

  private next = 0;
  private waited = 0;
  private back = 0;
  private states: number[] = [];

  constructor(private readonly world: World) {}

  record(controls: Controls, seconds: number): void {
    const { def, nodes, success, latency, waiting, instances } = this.world;
    this.at += seconds;
    const before = this.states;
    this.states = def.nodes.map(({ id }, i) => {
      const s = nodes[id]!;
      const fell = s.down > WAKING || s.standby > 0 || before[i]! >= DOWN;
      if (s.down > 0 && s.down < Infinity && fell) return s.standby > 0 ? SAVED : DOWN;
      return s.hurt > 0 ? SHORT : UP;
    });
    const { at, states } = this;
    const changed = states.some((state, i) => state !== (before[i] ?? UP));
    const trouble = states.findIndex((state) => state > UP);
    let { outage } = this;

    if (trouble >= 0 && (!outage || outage.ended !== undefined)) {
      this.waited = waiting;
      const { autoscale, limit = false } = controls;
      const keeper = keeperOf(this.world, def.nodes[trouble]!.id);
      const moments = this.moments.filter((m) => m.at > at - LEAD);
      const now = { began: at, autoscale, limit, keeper, worst: UP, came: 0, failed: 0 };
      this.outage = outage = { def, moments, ...now };
    }
    const running = outage && outage.ended === undefined ? outage : undefined;
    if (running) {
      running.worst = Math.max(running.worst, ...states);
      if (trouble >= 0 || running.worst === DOWN) {
        running.came += controls.load * seconds;
        running.failed += controls.load * (1 - success) * seconds;
      }
      this.back = trouble < 0 ? this.back + seconds : 0;
      const late = waiting > this.waited + MORE || success < WELL;
      if (trouble < 0 && (!late || this.back > PATIENCE)) running.ended = at;
    }
    if (at < this.next && !changed && running?.ended === undefined) return;
    this.next = at + EVERY;
    const jobs = waiting * JOBS_PER_UNIT;
    const moment = { at, success, latency, waiting: jobs, instances, load: controls.load, states };
    running?.moments.push(moment);
    this.moments.push(moment);
    while (this.moments[1]!?.at < at - SHOWN) this.moments.shift();
  }
}

/** What the four lines show, in the order of the numbers, and the least that fills their height. */
const LINES: [name: "success" | "latency" | "waiting" | "instances", most: number][] = [
  ["success", 1],
  ["latency", 0.4],
  ["waiting", 50],
  ["instances", 10],
];
/** The size of a line in its own units. The page stretches it. */
const [WIDE, TALL, EDGE] = [100, 20, 1.5];

/** The lines beside the numbers, and where something was down, a red one below each of them. */
export function linesOf({ at, moments }: Pick<Log, "at" | "moments">): [string, string][] {
  const x = (m: Moment) => (WIDE * (1 - (at - m.at) / SHOWN)).toFixed(1);
  let down = "";
  moments.forEach((m, i) => {
    const next = moments[i + 1];
    if (next && m.states.some((state) => state > UP)) down += `M${x(m)} ${TALL}H${x(next)}`;
  });
  return LINES.map(([name, least]) => {
    const most = Math.max(least, ...moments.map((m) => m[name]));
    const y = (m: Moment) => (TALL - EDGE - (m[name] / most) * (TALL - 2 * EDGE)).toFixed(1);
    return [moments.map((m, i) => `${i ? "L" : "M"}${x(m)} ${y(m)}`).join(""), down];
  });
}
