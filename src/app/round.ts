import {
  advance,
  type Controls,
  createWorld,
  hasStandby,
  JOBS_PER_UNIT,
  OUTAGE_SECONDS,
  type World,
} from "../sim/engine";

/** The rules of the challenge: so many hits, so many seconds from the first one, and this much to do. */
export const HITS = 3;
export const SECONDS = 30;
export const RULES: Controls = { load: 6, autoscale: true, limit: false };

/** Seconds that a store lies there before its standby takes over. */
const TAKEOVER = 1;
/** Seconds until the system has as many instances as it needs for this load. */
const SETTLES = 20;
/** From this share on nobody notices that something was wrong. */
const WELL = 0.998;

/** What a hit does to the system that stands in the hall. */
export interface Fists {
  /** Takes one instance, or the whole service if that was the last. Calls the standby of a store. */
  strike(id: string): void;
  /** Leaves a queue out. */
  cut(id: string): void;
}

/** One go at the challenge, from the first hit until all is well again or the time is up. */
export class Round {
  hits = HITS;
  left = SECONDS;
  /** Claims that came in since the first hit, and those of them that failed. */
  came = 0;
  failed = 0;

  constructor(
    private readonly world: World,
    private readonly fists: Fists,
  ) {
    // Everybody finds the same system: well, and used to the load.
    const fresh = createWorld(world.def);
    for (let i = 0; i < SETTLES; i++) advance(fresh, RULES, 1);
    const { nodes, ...rest } = fresh;
    for (const id in nodes) Object.assign(world.nodes[id]!, nodes[id]);
    Object.assign(world, rest);
  }

  get begun(): boolean {
    return this.hits < HITS;
  }

  get over(): boolean {
    if (this.left <= 0) return true;
    const { nodes, success } = this.world;
    const calm = Object.values(nodes).every((s) => s.down <= 0 && s.hurt <= 0 && s.again < 0.1);
    return this.hits === 0 && calm && success > WELL;
  }

  /** Whether that was a hit. What is down already, or stands before the system, costs none. */
  hit(id: string): boolean {
    const { def, nodes } = this.world;
    const { kind } = def.nodes.find((n) => n.id === id)!;
    const { down, bypassed } = nodes[id]!;
    if (this.over || !this.hits || down > 0 || bypassed) return false;
    if (kind === "client" || kind === "device") return false;
    if (kind === "queue") this.fists.cut(id);
    else this.fists.strike(id);
    this.hits--;
    return true;
  }

  step(seconds: number): void {
    const { def, nodes, success } = this.world;
    if (!this.begun || this.over) return;
    this.left = Math.max(0, this.left - seconds);
    const came = RULES.load * JOBS_PER_UNIT * seconds;
    this.came += came;
    this.failed += came * (1 - success);
    for (const { id } of def.nodes)
      if (hasStandby(this.world, id) && nodes[id]!.down <= OUTAGE_SECONDS - TAKEOVER)
        this.fists.strike(id);
  }
}

/** Below this, single hits did little. Above the other one, hardly more is possible. */
const [LITTLE, MUCH] = [100, 600];
const number = new Intl.NumberFormat("en");

/** How it went. `goal` is what somebody else has done. */
export function verdict(round: Pick<Round, "failed" | "came">, goal = 0): string {
  const failed = Math.round(round.failed);
  const all = `of *${number.format(Math.round(round.came))}* claims failed.`;
  const said = failed ? `*${number.format(failed)}* ${all}` : "*No claim* failed.";
  if (goal && failed > goal) return `${said} You did more than *${number.format(goal)}*.`;
  if (failed < LITTLE) return `${said} One hit is not enough here. Try two on the same part.`;
  if (goal) return `${said} *${number.format(goal)}* still stands.`;
  return failed < MUCH
    ? `${said} There is a way to do more.`
    : `${said} That is about as far as ${HITS} hits go.`;
}
