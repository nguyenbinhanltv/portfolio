import type { Break } from "../content/types";
import {
  type Controls,
  fallbackOf,
  hasStandby,
  JOBS_PER_UNIT,
  type NodeState,
  type World,
} from "../sim/engine";

/** What is happening in the hall, in words for somebody who has never looked inside a system. */
export interface Line {
  text: string;
  /** What to try next. */
  next?: string | undefined;
}
export interface News extends Line {
  /** The same key means that it is still the same news. */
  key: string;
  /** Whether something is down, coming back, or everything is over and there is only a result. */
  phase: "down" | "up" | "over";
  /** Whether it stays until somebody does something about it. */
  stays?: boolean;
}

/** Below this share of success, work clearly fails. Above the other one, the system is well again. */
const [FAILS, WELL] = [0.97, 0.995];
/** Seconds that a line stays for each of its words, and on top of that. A result stays longer. */
const [PER_WORD, READING, REST] = [0.24, 0.8, 2.5];
/** Seconds before the end of an outage in which it is too late for another line about it. */
const ENDING = 1.5;
/** Seconds after which nobody waits any longer for the last jobs to be done. */
const PATIENCE = 12;
/** What is down for less than this is only waking up. */
const WAKING = 3;
/** Seconds in which a control has to rest before it counts. */
const QUIET = 0.6;
/** Seconds without any change after which the effect of a control can be judged, and the longest wait. */
const [EFFECT, LONGEST] = [2, 14];
/** The same while work fails and nobody will start more instances. */
const HOPELESS = 1.5;
/** Steps on the scale of the load that make a difference. */
const MORE = 1.5;
/** So many waiting jobs are worth a word. */
const MANY = 50;

/** Whether there are several of them, as far as grammar goes. */
export const several = (label: string) => /s$/.test(label) && !/Redis$/.test(label);
const capital = (text: string) => text[0]!.toUpperCase() + text.slice(1);
/** Rounded, because nobody needs the last digit of a sentence. */
const time = (s: number) =>
  s < 0.1
    ? `${Math.round(s * 1000)} ms`
    : s < 1
      ? `${Math.round(s * 100)}0 ms`
      : `${Math.round(s)} s`;
/** The same for a share of the work. */
const percent = (share: number) =>
  share < 0.2 ? Math.round(share * 100) : Math.round(share * 20) * 5;
export const readingTime = ({ text }: Line) => READING + PER_WORD * text.split(" ").length;

/** Something that went down, until everything is as it was. */
interface Outage {
  id: string;
  /** What came in and what of it failed, and what waited before. */
  came: number;
  failed: number;
  waited: number;
  /** Whether only one instance fell, and whether a standby took over. */
  one: boolean;
  saved: boolean;
  /** Seconds since it is back. */
  back: number;
}
/** More to do, or other controls, until it shows what comes of it. */
interface Pressure {
  cause: string;
  /** Whether the visitor turned a switch, instead of raising the load. */
  turned: boolean;
  age: number;
  /** Seconds in which nothing has changed, and how things were at their start. */
  steady: number;
  /** Seconds in which work has failed. */
  failing: number;
  /** How many instances there were before, and are now. */
  before: number;
  instances: number;
  success: number;
  latency: number;
  judged: boolean;
}

/**
 * Watches a system and tells what happens to it: what fell, who notices, and how it goes on. It only says
 * what the simulation does, and `story.test.ts` compares the two.
 */
export class Story {
  private outage: Outage | undefined;
  private pressure: Pressure | undefined;
  /** A queue that was just left out, or got another connection. */
  private wiring: string | undefined;
  private shown: (News & { age: number }) | undefined;
  private readonly wires = new Map<string, string>();
  private readonly down = new Set<string>();
  private readonly hurt = new Set<string>();
  private set: Controls;
  private settled: Controls;
  private rested = 0;
  /** What the button on the page broke. A hand can do the same, and not every visitor knows that. */
  private staged: Break | undefined;

  constructor(
    private readonly world: World,
    /** How the controls stood before anybody touched them. */
    start: Controls,
    /** What a visitor does to a shape. */
    private readonly press: "Click" | "Tap",
  ) {
    this.set = this.settled = { ...start };
  }

  /** The button on the page breaks this. */
  stage(broken: Break): void {
    this.staged = broken;
  }

  /** What there is to say now, or nothing while all is well. */
  step(controls: Controls, dt: number): News | undefined {
    const acted = this.notice(controls, dt);
    const news = this.news();
    const { shown } = this;
    if (shown) shown.age += dt;
    if (!news) this.shown = undefined;
    else if (!shown || news.key !== shown.key) {
      // What has stopped being true goes at once. Everything else stays until it has been read.
      const wrong =
        shown?.phase !== news.phase && (shown?.phase === "down" || news.phase === "down");
      const ending = news.phase === "down" && this.left < ENDING;
      if (acted || wrong || (!ending && shown!.age >= readingTime(shown!)))
        this.shown = { ...news, age: 0 };
    } else if (shown.phase === "over" && !shown.stays && shown.age >= readingTime(shown) + REST) {
      this.outage = this.pressure = this.wiring = this.shown = this.staged = undefined;
    }
    return this.shown;
  }

  /** The share of the work that has failed since the outage began, in percent. */
  get lost(): number {
    const { came, failed } = this.outage ?? { came: 0, failed: 0 };
    return came > 0 ? (100 * failed) / came : 0;
  }

  /** Looks for what has changed. Returns whether somebody did something. */
  private notice(controls: Controls, dt: number): boolean {
    const { def, nodes, success, latency, waiting, instances } = this.world;
    let acted = false;
    const begin = (id: string, one: boolean) => {
      const { came, failed, waited } = this.outage ?? { came: 0, failed: 0, waited: waiting };
      this.outage = { id, came, failed, waited, one, saved: false, back: 0 };
      this.pressure = this.wiring = undefined;
      acted = true;
    };
    for (const { id } of def.nodes) {
      const s = nodes[id]!;
      const isDown = s.down > 0 && Number.isFinite(s.down);
      // What the waiting calls run over is still the same outage.
      const falls = isDown && !this.down.has(id) && (s.down > WAKING || s.standby > 0);
      if (falls && s.overrun === 0) begin(id, false);
      if (isDown) this.down.add(id);
      else this.down.delete(id);
      if (s.hurt > 0 && !this.hurt.has(id) && !isDown) begin(id, true);
      if (s.hurt > 0) this.hurt.add(id);
      else this.hurt.delete(id);

      const wire = [s.bypassed, s.backoff, s.breaker, s.fallback].map(Number).join("");
      if (wire === (this.wires.get(id) ?? "0000")) continue;
      this.wires.set(id, wire);
      if (this.outage) continue;
      this.wiring = id;
      this.pressure = undefined;
      acted = true;
    }

    if (this.outage) {
      const { outage } = this;
      const s = nodes[outage.id]!;
      outage.came += controls.load * dt;
      outage.failed += controls.load * (1 - success) * dt;
      if (s.standby > 0 && !outage.saved) outage.saved = acted = true;
      const other = [...this.down].at(-1);
      if (other && s.down <= 0) Object.assign(outage, { id: other, one: false, saved: false });
      outage.back = s.down > 0 || s.hurt > 0 ? 0 : outage.back + dt;
    }
    return this.noticeControls(controls, dt, { success, latency, instances }) || acted;
  }

  private noticeControls(
    controls: Controls,
    dt: number,
    now: Pick<Pressure, "instances" | "success" | "latency">,
  ): boolean {
    const same = (["load", "autoscale", "limit"] as const).every(
      (k) => controls[k] === this.set[k],
    );
    this.rested = same ? this.rested + dt : 0;
    this.set = { ...controls };
    const p = this.pressure;
    if (p) {
      const moved =
        now.instances !== p.instances ||
        Math.abs(now.success - p.success) > 0.01 ||
        Math.abs(now.latency - p.latency) > 0.005 + 0.05 * p.latency;
      if (moved) Object.assign(p, now, { steady: 0 });
      else p.steady += dt;
      p.age += dt;
      p.failing = now.success < FAILS && !controls.autoscale ? p.failing + dt : 0;
      p.judged ||= p.steady >= EFFECT || p.age >= LONGEST || p.failing >= HOPELESS;
    }
    if (this.rested < QUIET) return false;
    const { load, autoscale, limit } = this.settled;
    // While something is down, that is the news.
    const free = !this.outage;
    const more = free && controls.load - load >= MORE;
    const scaled = free && controls.autoscale !== autoscale;
    const limited = free && controls.limit !== limit;
    const less = controls.load < load;
    if (less) this.pressure = undefined;
    if (more || scaled || limited || less || !free) this.settled = { ...controls };
    if (!more && !scaled && !limited) return less;
    const start = `${controls.load}× the load. `;
    const scales = "Autoscale adds instances where work piles up.";
    const limits = "The rate limit turns away what would be too much.";
    const cause = more
      ? start +
        (controls.limit ? limits : controls.autoscale ? scales : "Nobody starts more instances.")
      : limited
        ? controls.limit
          ? limits
          : "Without the rate limit, everybody gets in."
        : controls.autoscale
          ? scales
          : "Without Autoscale, nobody starts more instances.";
    const fresh = { age: 0, steady: 0, failing: 0, judged: false, before: now.instances };
    this.pressure = { cause, turned: !more, ...fresh, ...now };
    this.wiring = undefined;
    return true;
  }

  /** Seconds until what is down comes back. */
  private get left(): number {
    const { nodes } = this.world;
    return this.outage ? nodes[this.outage.id]!.down : 0;
  }

  private news(): News | undefined {
    if (this.outage) return this.ofOutage(this.outage);
    if (this.wiring) return this.ofWiring(this.wiring);
    if (this.pressure) return this.ofPressure(this.pressure);
    return undefined;
  }

  private ofOutage({ id, waited, one, saved, back }: Outage): News {
    const { def, nodes, sync, success, waiting } = this.world;
    const s = nodes[id]!;
    const { label, kind } = def.nodes.find((n) => n.id === id)!;
    const all = def.work;
    const many = several(label);
    const [are, it] = many ? ["are", "them"] : ["is", "it"];
    const visitor = kind === "client" || kind === "device";
    const waitedFor = sync[def.nodes.findIndex((n) => n.id === id)];
    const queue = this.queueOf(id);

    if (s.down > 0) {
      const falls = `${label} ${are} down`;
      const down = (key: string, text: string, next?: string): News => {
        return { phase: "down", key: `${key} ${id}`, text, next };
      };
      // The button lets a store fall first, and only then calls for the standby.
      const [way, broken] = this.staged ?? [];
      if (s.standby > 0 || (way === "standby" && broken === id))
        return down("standby", `${falls}. ${many ? "Their" : "Its"} standby takes over.`);
      if (s.overrun > 0)
        return down("again", `${label} came back, and the calls that had waited ran ${it} over.`);
      if (visitor) return down("door", `${falls}. Nothing new comes in from there.`);
      if (queue && queue.served > 0) {
        const store = this.labelOf(this.storeFor(id));
        return down("stand-in", `${falls}. ${store} answers instead, with what it knew last.`);
      }
      if (queue && queue.open > 0)
        return down(
          "open",
          `${falls}. The breaker is open, so calls fail at once and nobody waits.`,
        );
      const next =
        hasStandby(this.world, id) && !this.staged
          ? `${this.press} ${it} again for ${many ? "their" : "its"} standby.`
          : undefined;
      if (waitedFor)
        return success < FAILS
          ? down("fails", `${falls}, and ${all} start to fail.`, next)
          : down("waits", `${falls}. ${capital(all)} that need ${it} have to wait.`, next);
      if (success < FAILS)
        return down(
          "full",
          `${falls}, and there is no more room to wait. Some jobs are lost.`,
          next,
        );
      const where = queue ? "in the queue" : `for ${it}`;
      return down(
        "holds",
        `${falls}. ${capital(all)} still go through, and jobs wait ${where}.`,
        next,
      );
    }
    if (one && s.hurt > 0) {
      const others = s.instances === 2 ? "The other one takes" : "The others take";
      const text = `One of ${s.instances} ${label} instances is gone. ${others} its work.`;
      return { phase: "down", key: `one ${id}`, text };
    }

    const jobs = Math.round((waiting - waited) * JOBS_PER_UNIT);
    const late = waiting > waited + 0.5 || success < WELL;
    if (!one && !saved && late && back < PATIENCE) {
      const goes =
        waitedFor || visitor || jobs <= 5
          ? `${all} get through again`
          : `catch${many ? "" : "es"} up on ${jobs} jobs`;
      const text = `${label} ${are} back, and ${goes}.`;
      return { phase: "up", key: `back ${id}`, text };
    }
    const over = one
      ? "A new instance is up."
      : saved
        ? "The standby has taken over."
        : late
          ? `${label} ${are} back.`
          : "Back to normal.";
    const share = this.lost;
    const verdict =
      share < 0.1
        ? `No ${all.replace(/s$/, "")} failed.`
        : share < 1
          ? `Hardly any ${all} failed.`
          : `${share > 99 ? "All" : `${Math.round(share)}% of`} ${all} failed meanwhile.`;
    const next = this.staged ? `Now ${this.press.toLowerCase()} a shape yourself.` : undefined;
    return { phase: "over", key: `over ${id}`, text: `${over} ${verdict}`, next };
  }

  private ofWiring(id: string): News {
    const { def, nodes } = this.world;
    const s = nodes[id]!;
    const reader = this.labelOf(def.links.find((l) => l.from === id)?.to);
    const text = s.fallback
      ? `${this.labelOf(this.storeFor(id))} now answers when ${reader} cannot.`
      : s.breaker
        ? "A circuit breaker now stops calls that would fail anyway."
        : s.backoff
          ? "Callers now wait longer after each try that failed."
          : s.bypassed
            ? `Without the queue, ${def.work} wait for ${reader}.`
            : `The queue is back, and ${def.work} do not wait for ${reader}.`;
    return { phase: "over", key: `wire ${id} ${text}`, text, next: `Now take ${reader} down.` };
  }

  private ofPressure(pressure: Pressure): News {
    const { cause, judged, turned } = pressure;
    if (!judged) return { phase: "up", key: cause, text: cause };
    // These only change when something has moved, so a text with them stands still as well.
    const { success, latency, before, instances } = pressure;
    const { def, waiting, share } = this.world;
    const { load, autoscale, limit } = this.set;
    const all = def.work;
    const failed = percent(1 - success);
    const jobs = Math.round(waiting) * JOBS_PER_UNIT;
    const away = !!limit && (share ?? 1) < 0.99;
    const help = !autoscale ? "Try Autoscale." : !limit ? "Try the rate limit." : undefined;
    const over = (text: string, next?: string): News => {
      return { phase: "over", key: `judged ${cause}`, text, next };
    };
    const bad = (text: string, next?: string): News => {
      return { phase: "over", key: `judged ${text}`, text, next, stays: true };
    };
    if (failed >= 2)
      return away
        ? bad(
            `${failed}% of ${all} are turned away. The rest get through.`,
            autoscale ? undefined : help,
          )
        : bad(`Too much for ${instances} instances: ${failed}% of ${all} fail.`, help);
    if (jobs >= MANY)
      return over(
        `Answers take ${time(latency)}, but ${jobs} jobs wait.`,
        autoscale ? undefined : help,
      );
    if (latency > 0.4) return bad(`Nothing fails, but answers now take ${time(latency)}.`, help);
    return over(
      instances === before
        ? `${instances} instances are enough. Answers take ${time(latency)}.`
        : `${instances} instances now, and answers take ${time(latency)}.`,
      turned && load < 5 ? "Now raise the load." : undefined,
    );
  }

  /** The queue in front of a node, if there is one. */
  private queueOf(id: string): NodeState | undefined {
    const { def, nodes } = this.world;
    const from = def.links.filter((l) => l.to === id).map((l) => l.from);
    const queue = def.nodes.find((n) => n.kind === "queue" && from.includes(n.id));
    return queue && nodes[queue.id];
  }

  /** The store that whoever writes to this queue writes to as well. For a reader, that of its queue. */
  private storeFor(id: string): string | undefined {
    const { def } = this.world;
    const isQueue = (of: string) => def.nodes.some((n) => n.id === of && n.kind === "queue");
    const queue = isQueue(id) ? id : def.links.find((l) => l.to === id && isQueue(l.from))?.from;
    return queue && fallbackOf(def, queue);
  }

  private labelOf(id: string | undefined): string {
    return this.world.def.nodes.find((n) => n.id === id)?.label ?? "";
  }
}
