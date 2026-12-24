/**
 * Writes down what happened in an outage: how long, who noticed, what held, and what to do next. Every
 * number comes from the log of the simulation. How it would have gone without a queue is simulated as well.
 */
import {
  advance,
  createWorld,
  FAILOVER_SECONDS,
  STEP,
  toggleBypass,
  toggleOutage,
} from "../sim/engine";
import { DOWN, type Outage, SAVED, SHORT, UP } from "./log";
import { several } from "./story";

export interface Report {
  over: boolean;
  /** What was down, and for how long. */
  what: string;
  /** The same in short, for the chart. */
  down: string;
  /** What visitors noticed. */
  effect: string;
  facts: { name: string; value: string; bad?: boolean }[];
  /** Seconds since the fall. */
  events: { at: number; text: string }[];
  /** Only once it is over. */
  verdict?: { held: boolean; text: string };
  next?: string;
  /** The store whose standby would have helped. */
  remedy?: string;
}

/** Below the first share work clearly fails, above the second one it does not. */
const [FAILS, WELL] = [0.97, 0.995];
/** So many waiting jobs are worth a line, and so many are worth an alert. */
const [SOME, MANY] = [5, 25];
/** Numbers that somebody would set an alert to. */
const ROUND = [10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000];
/** Seconds until a system is used to its load. */
const SETTLES = 20;

const capital = (text: string) => text[0]!.toUpperCase() + text.slice(1);
export const seconds = (s: number) =>
  Math.round(s) === 1 ? "1 second" : `${Math.max(1, Math.round(s))} seconds`;
const listed = (names: string[]) =>
  names.length < 2 ? names.join() : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;

/** The share of the work that failed, in percent. */
export const lostIn = ({ came, failed }: Outage) => (came > 0 ? (100 * failed) / came : 0);

/** Every time that a part changed, with what it was before. */
function changesOf({ moments, def }: Outage) {
  return moments.flatMap((moment, i) => {
    const before = moments[i - 1]?.states;
    return def.nodes.flatMap(({ id, label }, n) => {
      const [was, is] = [before?.[n] ?? UP, moment.states[n]!];
      return was === is ? [] : [{ at: moment.at, moment, id, label, was, is }];
    });
  });
}

/** The same outage in the same system without the queue that kept the work. Returns what is lost, in percent. */
export function lostWithout(outage: Outage, queue: string): number {
  const { def, began, moments, autoscale, limit } = outage;
  const world = createWorld(def);
  const start = moments.find((m) => m.at >= began)!;
  advance(world, { load: start.load, autoscale, limit }, SETTLES);
  toggleBypass(world, queue);
  const changes = changesOf(outage).filter(({ was, is }) => was >= DOWN !== is >= DOWN);
  const end = outage.ended ?? moments.at(-1)!.at;
  let [came, failed, load] = [0, 0, start.load];
  for (let at = began; at < end; at += STEP) {
    while (changes[0] && changes[0].at <= at) {
      const { id, is } = changes.shift()!;
      if (world.nodes[id]!.down > 0 !== is >= DOWN) toggleOutage(world, id);
    }
    load = moments.findLast((m) => m.at <= at)?.load ?? load;
    advance(world, { load, autoscale, limit }, STEP);
    came += load * STEP;
    failed += load * (1 - world.success) * STEP;
  }
  return came > 0 ? (100 * failed) / came : 0;
}

export function reportOf(outage: Outage): Report {
  const { def, began, ended, moments } = outage;
  const all = def.work;
  const over = ended !== undefined;
  const during = moments.filter((m) => m.at >= began);
  const now = during.at(-1)!;
  const changes = changesOf(outage);
  const label = (id: string | undefined) => def.nodes.find((n) => n.id === id)?.label ?? "";
  const first = changes[0]!;
  const fallen = [...new Set(changes.filter((c) => c.is > UP).map((c) => c.id))];
  const one = changes.every((c) => c.is < DOWN);
  const saved = changes.some((c) => c.is === SAVED);
  const index = def.nodes.findIndex((n) => n.id === first.id);

  // How long the parts were away, and what that meant for the visitors.
  const away = during.filter((m) => m.states.some((state) => state > UP));
  const lasted = (during.find((m) => m.at > away.at(-1)!.at)?.at ?? now.at) - began;
  const gone = now.states.some((state) => state > UP);
  const many = fallen.length > 1 || several(first.label);
  const names = listed(fallen.map(label));
  const were = gone ? (many ? "are" : "is") : many ? "were" : "was";
  const what = one
    ? `One instance of ${names} ${gone ? "is" : "was"} gone${gone ? "" : ` for ${seconds(lasted)}`}.`
    : `${names} ${were} down${gone ? "" : ` for ${seconds(lasted)}`}.`;
  const lost = lostIn(outage);
  const share = `${lost > 99 ? "All" : `${Math.round(lost)}% of`} ${all}`;
  const effect =
    lost < 0.1
      ? `No ${all.replace(/s$/, "")} ${over ? "failed" : "has failed so far"}.`
      : lost < 1
        ? `Hardly any ${all} failed${over ? "" : " so far"}.`
        : `${share} failed${over ? "" : " so far"}.`;

  const before = moments[0]!;
  const most = (name: "waiting" | "latency" | "instances") =>
    during.reduce((a, b) => (b[name] > a[name] ? b : a));
  const [queued, slowest, widest] = [most("waiting"), most("latency"), most("instances")];
  const peak = Math.round(queued.waiting);
  const facts: Report["facts"] = [
    { name: one ? "Short for" : "Down for", value: `${Math.max(1, Math.round(lasted))} s` },
    {
      name: `${capital(all)} lost`,
      value: lost < 0.1 ? "None" : lost < 1 ? "< 1%" : `${Math.round(lost)}%`,
      bad: lost >= 1,
    },
    { name: "Jobs waiting", value: peak >= SOME ? `up to ${peak}` : "None" },
    {
      name: "Slowest answer",
      value:
        slowest.latency < 1
          ? `${Math.round(slowest.latency * 1000)} ms`
          : `${slowest.latency.toFixed(1)} s`,
      bad: slowest.latency > 1.5,
    },
  ];

  const events: Report["events"] = [];
  const tell = (at: number, text: string) => events.push({ at: at - began, text });
  for (const { at, moment, label: name, was, is } of changes) {
    const [are, their] = several(name) ? ["are", "their"] : ["is", "its"];
    if (is === SHORT && was === UP) tell(at, `One instance of ${name} is gone. The rest go on.`);
    else if (is === DOWN) tell(at, `${name} ${are} down.`);
    else if (is === SAVED)
      tell(
        at,
        was === UP ? `${name} ${are} down. The standby takes over.` : "The standby takes over.",
      );
    else if (is === UP && was === SHORT) tell(at, `A new instance of ${name} is up.`);
    else if (is === UP && was === SAVED) tell(at, `${name} ${are} back, on ${their} standby.`);
    else if (is === UP) {
      const jobs = Math.round(moment.waiting - before.waiting);
      tell(at, `${name} ${are} back${jobs >= SOME ? `, with ${jobs} jobs to catch up on` : ""}.`);
    }
  }
  const failing = during.find((m) => m.success < FAILS);
  if (failing) {
    tell(failing.at, one ? `Some ${all} fail.` : `${capital(all)} start to fail.`);
    const lastly = during.findLast((m) => m.success < FAILS)!;
    const well = during.find((m) => m.at > lastly.at && m.success >= WELL);
    if (well) tell(well.at, `${capital(all)} get through again.`);
  }
  const waits = during.find((m) => m.waiting - before.waiting >= SOME);
  if (waits) {
    const text = outage.keeper
      ? "Jobs collect in the queue."
      : `${capital(all)} wait for an answer.`;
    tell(waits.at, text);
  }
  const added = widest.instances - before.instances;
  const more = during.find((m) => m.instances > before.instances);
  if (more)
    tell(more.at, `Autoscale adds ${added > 1 ? `instances, ${added} in all` : "an instance"}.`);
  if (over) tell(ended, "Back to normal.");
  events.sort((a, b) => a.at - b.at);

  const down = `${names} ${one ? "short of one" : "down"}`;
  const report: Report = { over, what, down, effect, facts, events };
  if (!over) return report;

  // What held, or did not, and what follows from it.
  const { keeper } = outage;
  const instances = instancesOf(outage, index);
  const store = def.nodes[index]!.kind === "store" ? first.label : undefined;
  const standby = changes.find((c) => c.is === SAVED);
  if (one) {
    const others = instances > 2 ? "The others" : "The other one";
    const late = lost < 0.1 ? "" : " Only calls that had already gone to the lost one failed.";
    report.verdict = { held: true, text: `${others} took over at once.${late}` };
    report.next = "Nothing. This is what a second instance is for.";
  } else if (standby) {
    const called = Math.round(standby.at - began);
    const has = `${standby.label} ${several(standby.label) ? "have" : "has"}`;
    const ready = `ready in ${seconds(FAILOVER_SECONDS)}`;
    report.verdict = { held: true, text: `${has} a standby with a copy of everything, ${ready}.` };
    report.next =
      called >= 1
        ? `Let it switch by itself. ${capital(seconds(called))} went by before anybody called it.`
        : "Practise this switch before it is needed.";
  } else if (keeper && lost < 1) {
    const without = Math.round(lostWithout(outage, keeper));
    const saved = without < 1 ? "" : ` Without it, ${without}% of ${all} would have failed.`;
    report.verdict = { held: true, text: `The queue kept the work.${saved}` };
    const alert = peak < MANY ? undefined : ROUND.findLast((n) => n <= peak / 2);
    const reached = alert && during.find((m) => m.waiting >= alert);
    report.next = reached
      ? `Set an alert at ${alert} waiting jobs. Here it would have rung after ${seconds(reached.at - began)}.`
      : "Set an alert for jobs that wait while nobody takes them.";
  } else {
    const held = lost < 1;
    const text = held
      ? `It was short enough: ${all} waited for ${names}, and went on.`
      : keeper
        ? `The queue kept some of the work, but not all ${all} go through it.`
        : `${capital(all)} wait for ${names}, and nothing stood in for ${several(names) ? "them" : "it"}.`;
    report.verdict = { held, text };
    if (store) {
      report.remedy = store;
      report.next = `Let the standby take over. It is ready in ${seconds(FAILOVER_SECONDS)}, instead of ${Math.round(lasted)}.`;
    } else
      report.next =
        instances > 1
          ? `Keep the ${instances} instances of ${first.label} apart, so that they never fall together.`
          : `Run a second instance of ${first.label}.`;
  }
  return report;
}

/** How many instances a part has under the load before the outage. */
function instancesOf({ def, moments, autoscale, limit }: Outage, index: number): number {
  const world = createWorld(def);
  advance(world, { load: moments[0]!.load, autoscale, limit }, SETTLES);
  return world.nodes[def.nodes[index]!.id]!.instances;
}

/** The report as words, for a chat or a ticket. */
export function textOf(report: Report, title: string, address: string): string {
  const { what, effect, facts, events, verdict, next } = report;
  return [
    `Incident report, ${title} (simulated)`,
    `${what} ${effect}`,
    facts.map(({ name, value }) => `${name}: ${value}`).join("\n"),
    `Timeline\n${events.map(({ at, text }) => `${clock(at)}  ${text}`).join("\n")}`,
    verdict && `${heading(verdict)}\n${verdict.text}`,
    next && `Next\n${next}`,
    address,
  ]
    .filter(Boolean)
    .join("\n\n");
}
export const heading = ({ held }: { held: boolean }) => (held ? "What held" : "What did not hold");
export const clock = (at: number) => {
  const s = Math.round(at);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
