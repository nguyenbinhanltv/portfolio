/**
 * A small queueing model of a system under load. Pure and deterministic: no DOM, no clock, no
 * randomness, so the hall, the tests and any future tool all see the same behaviour.
 */
import type { SystemDef, SystemLink, SystemNode } from "../content/types";

export interface NodeState {
  queued: number;
  instances: number;
  /** Seconds until the node comes back. 0 means it is up. */
  down: number;
  /** Seconds until the one instance that was lost is replaced, and its place in the stack. */
  hurt: number;
  which: number;
  /** For each instance there may be: seconds until it has warmed up. A new one starts cold. */
  cold: number[];
  /** Seconds a new arrival would wait. */
  wait: number;
  /** Work finished per second. */
  throughput: number;
  hotFor: number;
  coldFor: number;
  /** A queue that is left out. Whoever sent it work now calls the service behind it, and waits. */
  bypassed: boolean;
  /** Whether callers wait longer after every failed try, instead of asking again and again. */
  backoff: boolean;
  /** Seconds between their last try and the next, and how many of them are left. */
  pause: number;
  next: number;
  /** Whether a circuit breaker guards the direct call that took the place of the queue. */
  breaker: boolean;
  /** Whether the caller falls back on a store, while the breaker keeps it from the service. */
  fallback: boolean;
  /** Answers per second that come from there, and how many seconds old they are. */
  served: number;
  age: number;
  /** Seconds that a store has had more to do than it can, because it answers for a service. */
  strain: number;
  /** Seconds until the breaker lets a call through again. 0 means it is closed. */
  open: number;
  /** Seconds the direct calls have been failing. */
  failing: number;
  /** Failed direct calls that will be tried again. */
  again: number;
  /** The most of them that may wait at a time. 0 means there is no limit. */
  budget: number;
  /** Calls per second that are over it. They are given up at once. */
  shed: number;
  /** Times in a row that a service came back and was run over by the calls that had waited for it. */
  overrun: number;
  /** Seconds until the first copy is repaired, while a standby works for it. Below 0 both are down. */
  standby: number;
  /** Seconds of writes that the standby of a store does not have yet. */
  lag: number;
  /** The same at the moment it took over, for as long as it works. */
  lost: number;
}

export interface World {
  def: SystemDef;
  nodes: Record<string, NodeState>;
  /** For each node: does the visitor wait for it? For each link: is it left for later? */
  sync: boolean[];
  later: boolean[];
  /** The links with a gate for a rate limit: from the visitors straight into a service. */
  doors: boolean[];
  /** Work each node gets for one unit of load: what came through a gate, and what did not. */
  gated: number[];
  free: number[];
  /** Work per second along each link, in the order of def.links. */
  flow: number[];
  /** The share of requests that a rate limit lets in. Nothing without one. */
  share: number | undefined;
  /** Work per second that the gate of each link turns away. */
  refused: number[];
  /** Smoothed share of work that was not dropped, 0 to 1. */
  success: number;
  /** Smoothed response time of the synchronous path, in seconds. */
  latency: number;
  waiting: number;
  instances: number;
}

export interface Controls {
  load: number;
  autoscale: boolean;
  /** Turns away what the system cannot take right now. */
  limit?: boolean;
}

/** One unit of simulated work stands for ten jobs on screen. */
export const JOBS_PER_UNIT = 10;

export const STEP = 1 / 60;
export const OUTAGE_SECONDS = 9;
/** Seconds until a lost instance is replaced. For the first few nobody has noticed, and calls still go there. */
export const REPLACE_SECONDS = 7;
export const NOTICE = 0.3;
/** Seconds before the end in which the new one already works, while calls turn to it again. */
export const WARM = 0.7;
/** Seconds until a new instance is as quick as the others, and the share of their pace it starts with. */
export const COLD_SECONDS = 5;
const COLD_PACE = 0.5;
/** Seconds its first answers take: nothing is compiled, cached or connected yet. */
const COLD_ANSWER = 0.18;
/** Seconds after which a caller asks a second instance as well, if the first one has not answered yet. */
export const HEDGE_AFTER = 0.03;
/** A standby has a copy of everything, and only has to take over. */
export const FAILOVER_SECONDS = 1.6;
/** The standby writes with one hand: this share of what the first copy can take. Above it, it falls behind. */
const COPY = 0.5;
/** Seconds that a write is on its way to the standby, on a good day and at the very worst. */
export const TRANSIT = 0.05;
export const MOST_LAG = 4;
/** Seconds of writes it makes up for in one second, at best. */
const CATCH_UP = 3;
/** Seconds in which the standby makes room, once the first copy is repaired. */
export const HANDOVER = 1.6;
/** Before that, its log can be read again. Seconds in which the standby gets what it never had. */
export const RESTORE = 2.8;
const WAKE_GAP = 0.3;
/** Above this wait a node counts as overloaded. */
export const OVERLOAD_WAIT = 0.25;

const QUEUE_LIMIT = 200;
const SERVICE_LIMIT = 8;
/** A direct call to a service that is down fails after this many seconds. */
export const TIMEOUT = 3;
/** What a store has to do for one answer in place of a service: it puts together what was ready before. */
const REBUILD = 3.5;
/** Seconds that a store can stand more than it can do. */
export const GIVES_WAY = 2.5;
/** Calls have to fail for this many seconds before a breaker opens. */
export const TRIP = 1;
/** An open breaker tries one call after this many seconds. */
export const RETRY = 3;
/** Seconds after which two in three callers stop trying again. Less each time they are let down. */
const PATIENCE = [6, 2, 1];
/** Seconds between two tries of the same call. */
const TRY_EVERY = 2;
/** Seconds until callers who back off try once more. Each time it takes twice as long. */
export const FIRST_PAUSE = 1;
export const LONGEST_PAUSE = 8;
/** None of them comes at the same moment: seconds in which most have found their turn. */
const SPREAD = 2.5;
/** They only get in while the service has this share of its time left, or they wait once more. */
const SPARE = 0.95;
/** Seconds in which most of the waiting calls reach a service that is back. */
const RUSH = 0.5;
/** With this many seconds of work before the door, a service that has just started falls again. */
const FLOOD = 2;
/** Seconds until then, and seconds until it is back once more. */
const HOLDS = 0.7;
export const OVERRUN_SECONDS = 4;
const MOST_OVERRUNS = 2;
/** What a service that is not busy adds to the response time. */
export const HOP_SECONDS = 0.018;
/** A rate limit lets in as much as keeps every service that visitors wait for this busy. */
const LET_IN = 0.9;
const SCALE_UP_AFTER = 1.2;
const SCALE_DOWN_AFTER = 5;

type Out = { link: SystemLink; index: number; reader: SystemNode }[][];
const plans = new WeakMap<SystemDef, Out>();

/** The links that leave each node. */
function planOf(def: SystemDef): Out {
  let plan = plans.get(def);
  if (!plan) {
    plan = def.nodes.map((n) =>
      def.links
        .map((link, index) => ({ link, index, reader: def.nodes.find((r) => r.id === link.to)! }))
        .filter((o) => o.link.from === n.id),
    );
    plans.set(def, plan);
  }
  return plan;
}

const isVisitor = (n: SystemNode | undefined) => n?.kind === "client" || n?.kind === "device";

type Coupling = Pick<World, "sync" | "later" | "doors" | "gated" | "free">;

/** Works out who waits for whom. Without its queue, everything up to the next queue is waited for. */
function couple(def: SystemDef, without: ReadonlySet<string>): Coupling {
  const queues = new Set(def.nodes.filter((n) => n.kind === "queue").map((n) => n.id));
  const direct = new Set<string>();
  const later = def.links.map(({ from, to, async }) => {
    const waits = without.has(to) || (direct.has(from) && !queues.has(to));
    if (waits) direct.add(to);
    return !!async && !waits;
  });
  const reached = new Set(def.links.filter((_, i) => !later[i]).map((l) => l.to));
  const sync = def.nodes.map((n) => reached.has(n.id) && !without.has(n.id) && !isVisitor(n));

  const find = (id: string) => def.nodes.findIndex((n) => n.id === id);
  const doors = def.links.map(
    ({ from, to }, i) => !later[i] && !queues.has(to) && isVisitor(def.nodes[find(from)]),
  );
  const gated = def.nodes.map(() => 0);
  const free = def.nodes.map((n) => def.entry[n.id] ?? 0);
  def.nodes.forEach((n, i) =>
    def.links.forEach(({ from, to, share }, k) => {
      if (from !== n.id) return;
      const j = find(to);
      gated[j]! += (gated[i]! + (doors[k] ? free[i]! : 0)) * share;
      if (!doors[k]) free[j]! += free[i]! * share;
    }),
  );
  return { sync, later, doors, gated, free };
}

/** The share of requests that a rate limit lets in at this load. */
function admitted(world: World, load: number): number {
  const { def, nodes, sync, gated, free } = world;
  let share = 1;
  if (load <= 0) return share;
  def.nodes.forEach((n, i) => {
    if (!sync[i] || !gated[i]) return;
    let [behind, past] = [gated[i]!, free[i]!];
    // A store that answers for a service needs room for that as well.
    def.nodes.forEach((queue, j) => {
      if (nodes[queue.id]!.age <= 0 || fallbackOf(def, queue.id) !== n.id) return;
      behind += gated[j]! * REBUILD;
      past += free[j]! * REBUILD;
    });
    const room = (LET_IN * power(nodes[n.id]!) * n.capacity) / load - past;
    share = Math.min(share, Math.max(0, room / behind));
  });
  return share;
}

/** The share of its full pace at which an instance works, `cold` seconds before it is warm. */
export const paceOf = (cold: number): number => 1 - ((1 - COLD_PACE) * cold) / COLD_SECONDS;

/** What the instances of a service can do together, in instances that are warm. */
export function power(s: Pick<NodeState, "instances" | "hurt" | "cold">): number {
  let all = running(s);
  for (const cold of s.cold) if (cold > 0) all -= 1 - paceOf(cold);
  return all;
}

/** Seconds that an answer takes longer in an instance that will be warm in `cold` seconds. */
const longerIn = (cold: number): number => ((COLD_ANSWER - HOP_SECONDS) * cold) / COLD_SECONDS;

/** Whether calls to this instance take so long that a second one, asked later, answers first. */
export const isBeaten = (cold: number): boolean => longerIn(cold) > HEDGE_AFTER;

/** The instances that work. One of them may be lost, while its place in the stack is kept. */
export const running = ({ instances, hurt }: Pick<NodeState, "instances" | "hurt">): number =>
  instances - Number(hurt > WARM);

const freshNode = (n: SystemNode): NodeState => ({
  queued: 0,
  instances: n.min,
  down: 0,
  hurt: 0,
  which: 0,
  cold: Array.from({ length: n.max }, () => 0),
  wait: 0,
  throughput: 0,
  hotFor: 0,
  coldFor: 0,
  bypassed: false,
  backoff: false,
  pause: 0,
  next: 0,
  breaker: false,
  fallback: false,
  served: 0,
  age: 0,
  strain: 0,
  open: 0,
  failing: 0,
  again: 0,
  budget: 0,
  shed: 0,
  overrun: 0,
  standby: 0,
  lag: n.kind === "store" ? TRANSIT : 0,
  lost: 0,
});

export function createWorld(def: SystemDef): World {
  return {
    def,
    nodes: Object.fromEntries(def.nodes.map((n) => [n.id, freshNode(n)])),
    ...couple(def, new Set()),
    flow: def.links.map(() => 0),
    share: undefined,
    refused: def.links.map(() => 0),
    success: 1,
    latency: 0,
    waiting: 0,
    instances: def.nodes.reduce((sum, n) => sum + n.min, 0),
  };
}

/** Takes a node down, or brings it back at the next step if it is already down. */
export function toggleOutage(world: World, id: string): void {
  const node = world.nodes[id];
  if (!node) return;
  const falls = node.down <= 0;
  node.down = falls ? OUTAGE_SECONDS : STEP / 2;
  node.overrun = node.strain = 0;
  // The first copy is still being repaired, so there is no other one left.
  if (falls && node.standby > 0) node.standby = -1;
}

/** Whether this service can lose one instance and go on. */
export function canLose({ def, nodes }: World, id: string): boolean {
  const { down, hurt, instances } = nodes[id]!;
  const { kind } = def.nodes.find((n) => n.id === id)!;
  return kind === "service" && down <= 0 && hurt === 0 && instances > 1;
}

/** Takes one instance of a service away. The others do its work until there is a new one. */
export function loseOne(world: World, id: string, which?: number): void {
  if (!canLose(world, id)) return;
  const node = world.nodes[id]!;
  const last = node.instances - 1;
  node.hurt = REPLACE_SECONDS;
  // One from the middle, if nobody says which: that shows best that the others stay.
  node.which = Math.min(last, Math.max(0, which ?? Math.floor(last / 2)));
  node.cold[node.which] = 0;
}

/** Seconds of repair that a helping hand adds to every second. */
const HASTE = 3;

/** Whether a hand can help with the repair. What is down for good cannot be repaired. */
export const canMend = ({ down, standby }: Pick<NodeState, "down" | "standby">): boolean =>
  down > 0 && standby <= 0 && Number.isFinite(down);

/** Brings a node back sooner, for as long as somebody helps. */
export function hasten(world: World, id: string, seconds: number): void {
  const node = world.nodes[id];
  // The end comes with the next step, as always.
  if (node && canMend(node)) node.down = Math.max(STEP / 2, node.down - seconds * HASTE);
}

/** Seconds that the outage of a node lasts from start to end. */
export const outageOf = ({ overrun }: Pick<NodeState, "overrun">): number =>
  overrun > 0 ? OVERRUN_SECONDS : OUTAGE_SECONDS;

/** Only what holds data has a standby, and only one. */
export function hasStandby(world: World, id: string): boolean {
  const { kind } = world.def.nodes.find((n) => n.id === id)!;
  const { down, standby } = world.nodes[id]!;
  return kind === "store" && standby === 0 && down > FAILOVER_SECONDS && Number.isFinite(down);
}

/** Lets the standby of a store take over. The first copy still needs its time. */
export function failOver(world: World, id: string): void {
  if (!hasStandby(world, id)) return;
  const node = world.nodes[id]!;
  node.standby = node.down;
  node.down = FAILOVER_SECONDS;
  node.lost = node.lag;
}

/** Works out again who waits for whom, after a queue was left out or put back. */
export function recouple(world: World): void {
  const without = world.def.nodes.map((n) => n.id).filter((id) => world.nodes[id]!.bypassed);
  Object.assign(world, couple(world.def, new Set(without)));
}

/** Leaves a queue out, or puts it back empty. */
export function toggleBypass(world: World, id: string): void {
  const queue = world.nodes[id];
  if (!queue) return;
  queue.bypassed = !queue.bypassed;
  queue.backoff = queue.breaker = queue.fallback = false;
  queue.queued = queue.open = queue.failing = queue.again = queue.served = queue.age = 0;
  queue.pause = queue.next = queue.budget = queue.shed = 0;
  recouple(world);
}

/**
 * The store that still has the last answers of the service behind this queue, if whoever calls it
 * writes to one. A battery cabinet, for example, does not.
 */
export function fallbackOf({ nodes, links }: SystemDef, queue: string): string | undefined {
  const caller = links.find((l) => l.to === queue)?.from;
  const isStore = (id: string) => nodes.some((n) => n.id === id && n.kind === "store");
  return links.find((l) => l.from === caller && isStore(l.to))?.to;
}

/**
 * The ways to connect two services, one after another: with a queue, with a direct call, with callers
 * that back off, behind a circuit breaker, and with the last answers from a store on top of that.
 */
export function nextConnection(world: World, id: string): void {
  const queue = world.nodes[id];
  if (!queue) return;
  queue.budget = 0;
  if (queue.bypassed && !queue.backoff && !queue.breaker) queue.backoff = true;
  else if (queue.bypassed && !queue.breaker) queue.breaker = true;
  else if (queue.breaker && !queue.fallback && fallbackOf(world.def, id)) queue.fallback = true;
  else toggleBypass(world, id);
}

/**
 * Opens once calls have failed for a while, so that callers hear at once that nobody is there. Every few
 * seconds one call may try, and if it gets through, so does everyone.
 */
function guard(s: NodeState, gone: boolean, dt: number): void {
  if (s.open > 0) {
    s.open -= dt;
    if (s.open <= 0) s.open = gone ? RETRY : 0;
    return;
  }
  s.failing = gone ? s.failing + dt : 0;
  if (s.failing < TRIP) return;
  s.open = RETRY;
  s.failing = 0;
}

/**
 * The same callers, but each waits twice as long after every try, and a random bit on top. The service
 * comes back to a few of them at a time, as many as it has room for.
 */
function backOff(s: NodeState, reader: NodeState, capacity: number, dt: number): void {
  s.again *= Math.exp(-dt / PATIENCE[0]!);
  s.failing = 0;
  if (reader.down > 0) {
    s.again += s.throughput * dt;
    s.next -= dt;
    if (s.next > 0) return;
    s.pause = s.pause > 0 ? Math.min(LONGEST_PAUSE, s.pause * 2) : FIRST_PAUSE;
    s.next = s.pause;
    return;
  }
  s.next = 0;
  const room = Math.max(0, SPARE * power(reader) * capacity - s.throughput) * dt;
  const turn = Math.min(room, s.again * (1 - Math.exp(-dt / SPREAD)));
  s.again -= turn;
  reader.queued += turn;
  if (s.again <= 0.1) reader.overrun = s.pause = s.next = 0;
}

/** Seconds in which a hand squeezes the calls that wait to a third, and the fewest it leaves. */
const SQUEEZE = 1.1;
const LEAST = 0.5;

/** Whether a budget would change anything: calls wait, and nothing else holds them back. */
export const canSqueeze = (s: NodeState): boolean =>
  s.bypassed && !s.backoff && !s.breaker && s.again > 0.1;

/** Gives the calls that wait for another try a budget, and makes it smaller for as long as this goes on. */
export function squeeze(world: World, queue: string, seconds: number): void {
  const s = world.nodes[queue]!;
  if (!canSqueeze(s)) return;
  const now = s.budget > 0 ? Math.min(s.budget, Math.max(s.again, LEAST)) : s.again;
  s.budget = Math.max(LEAST, now * Math.exp(-seconds / SQUEEZE));
}

/** How many calls a service that has just started can take on top without falling again. */
const bears = (instances: number, capacity: number) => FLOOD * instances * capacity;

/** The biggest budget that does no harm once the service behind this queue is back. */
export function carries({ nodes, links }: SystemDef, queue: string): number {
  const reader = nodes.find((n) => n.id === links.find((l) => l.from === queue)!.to)!;
  return bears(reader.min, reader.capacity);
}

/** What is over the budget is given up at once. */
function shed(s: NodeState, dt: number): void {
  const over = s.budget > 0 ? Math.max(0, s.again - s.budget) : 0;
  s.again -= over;
  s.shed = over / dt;
}

/** Tries per second of the calls that wait at this place for another go. */
const triesOf = ({ again, pause }: NodeState) => again / (pause || TRY_EVERY);

/**
 * Without a breaker every caller whose call failed tries again. While the service is down they pile up
 * at its door, and once it is back they all come in together. If they are too many, it falls again.
 */
function retry(s: NodeState, reader: NodeState, capacity: number, dt: number): void {
  s.shed = 0;
  if (s.breaker) {
    // Told at once that nobody is there, the callers stop.
    s.again *= Math.exp(-dt / 0.35);
    s.pause = s.next = 0;
    return;
  }
  if (s.backoff) return backOff(s, reader, capacity, dt);
  s.pause = s.next = 0;
  s.again *= Math.exp(-dt / PATIENCE[reader.overrun]!);
  if (reader.down > 0) {
    s.again += s.throughput * dt;
    shed(s, dt);
    s.failing = 0;
    return;
  }
  // Seconds since it came back, while the calls still press.
  s.failing = s.again > 0.1 ? s.failing + dt : 0;
  const most = bears(power(reader), capacity);
  // Within a small budget nothing piles up: what finds the door full is given up, not tried again.
  const pressing = (!s.budget || s.budget > most) && s.again + reader.queued > most;
  if (pressing && s.failing > HOLDS && reader.overrun < MOST_OVERRUNS) {
    reader.overrun++;
    reader.down = OVERRUN_SECONDS;
    s.again += reader.queued;
    reader.queued = 0;
    return;
  }
  const room = Math.max(0, SERVICE_LIMIT * 0.9 - reader.queued);
  const rush = Math.min(room, s.again * (1 - Math.exp(-dt / RUSH)));
  s.again -= rush;
  reader.queued += rush;
  if (s.again <= 0.1) reader.overrun = 0;
}

/**
 * How far the standby is behind. It stands still while nothing is written, and what is missing when the
 * standby takes over stays missing until the log of the first copy can be read. See `repair`.
 */
function copy(s: NodeState, most: number, dt: number): void {
  if (s.down > 0 || s.standby !== 0) return;
  const pace = s.throughput > 0 ? 1 - (COPY * most) / s.throughput : -CATCH_UP;
  s.lag = Math.min(MOST_LAG, Math.max(TRANSIT, s.lag + Math.max(pace, -CATCH_UP) * dt));
}

/** What happens to a store that answers for a service: too much of it, and there are two outages. */
function bear(s: NodeState, helping: boolean, tooMuch: boolean, dt: number): void {
  if (s.down > 0) return;
  if (!helping) s.overrun = 0;
  const hot = helping && tooMuch && s.queued > 0;
  s.strain = Math.max(0, s.strain + (hot ? dt : -2 * dt));
  if (s.strain < GIVES_WAY) return;
  s.strain = s.queued = 0;
  s.overrun++;
  s.down = OVERRUN_SECONDS;
  // The first copy is still being repaired, so there is no other one left.
  if (s.standby > 0) s.standby = -1;
}

/** The last steps of a repair: the lost writes are read from the log of the first copy, then it is back. */
function repair(s: NodeState, dt: number): void {
  s.standby = Math.max(0, s.standby - dt);
  const left = s.standby - HANDOVER;
  if (left < RESTORE) s.lag -= (s.lag - TRANSIT) * (left > 0 ? dt / (left + dt) : 1);
  if (s.standby === 0) s.lost = 0;
}

/** Takes everything down for good, until `wake`. */
export function shutDown(world: World): void {
  for (const n of world.def.nodes)
    Object.assign(world.nodes[n.id]!, { down: Infinity, standby: 0, lost: 0, hurt: 0 });
}

/** Brings a system back from `shutDown`, one node after another, without the work that piled up. */
export function wake(world: World): void {
  world.def.nodes.forEach((n, i) => {
    const s = world.nodes[n.id]!;
    s.queued = s.strain = 0;
    s.down = 0.3 + i * WAKE_GAP;
  });
}

/** Seconds that cold instances add to the average answer. Whoever meets one waits, asks another, and goes on. */
function extraOf(s: NodeState): number {
  let extra = 0;
  for (const cold of s.cold) if (cold > 0) extra += Math.min(HEDGE_AFTER, longerIn(cold));
  return extra / s.instances;
}

export const isOverloaded = (s: NodeState) => s.down <= 0 && s.wait > OVERLOAD_WAIT;

export function step(world: World, { load, autoscale, limit }: Controls, dt = STEP): void {
  const { def, nodes, doors, sync, gated, free } = world;
  const plan = planOf(def);
  world.share = limit ? admitted(world, load) : undefined;
  const share = world.share ?? 1;
  const arriving: Record<string, number> = {};
  for (const n of def.nodes) {
    arriving[n.id] = (def.entry[n.id] ?? 0) * load;
    nodes[n.id]!.served = 0;
  }

  let dropped = 0;
  /** Answers per second that each store gives in place of a service. */
  const helping: Record<string, number> = {};
  /** Work that cannot get past this queue. It is lost, unless a store answers in place of the service. */
  const refuse = (queue: string, rate: number) => {
    const s = nodes[queue]!;
    const store = s.fallback ? fallbackOf(def, queue)! : undefined;
    if (store === undefined || nodes[store]!.down > 0) {
      dropped += rate * dt;
      return;
    }
    s.served += rate;
    // The store works for it. What comes after a timeout may miss its turn in this step.
    arriving[store]! += rate * REBUILD;
    helping[store] = (helping[store] ?? 0) + rate;
  };
  let latency = 0;
  let waiting = 0;
  let instances = 0;
  /** Direct calls fail, by timeout or at once. Nobody waits for the service that is down on top. */
  let failing = false;

  def.nodes.forEach((n, i) => {
    const s = nodes[n.id]!;
    const rate = arriving[n.id]!;
    const out = plan[i]!;

    if (s.down > 0) {
      s.down -= dt;
      if (s.down <= 0) {
        s.down = 0;
        s.instances = n.min;
        // They all start anew, but nothing is let in before they are ready.
        s.cold.fill(0);
        // The one that was lost before the outage is new as well, unless it was a very short one.
        if (n.min < 2 || s.which >= n.min) s.hurt = 0;
        if (s.standby < 0) {
          s.standby = s.lost = 0;
          s.lag = TRANSIT;
        }
      }
    }
    if (s.standby > 0) repair(s, dt);
    // What visitors sent to it before somebody noticed is lost. A queue hands the job out again.
    if (s.hurt > REPLACE_SECONDS - NOTICE && s.down === 0 && sync[i])
      dropped += (rate * dt) / s.instances;
    if (s.hurt > WARM && s.hurt - dt <= WARM) s.cold[s.which] = COLD_SECONDS + dt;
    s.hurt = Math.max(0, s.hurt - dt);
    for (let k = 0; k < n.max; k++) if (s.cold[k]! > 0) s.cold[k] = Math.max(0, s.cold[k]! - dt);

    // A queue keeps its jobs while whoever reads it is down or behind.
    const isQueue = n.kind === "queue";
    const held =
      isQueue &&
      !s.bypassed &&
      out.some(({ link }) => nodes[link.to]!.down > 0 || nodes[link.to]!.queued > 1);
    // Nobody keeps the work of a caller who has no queue: while the service is down, it is lost.
    const gone = s.bypassed && out.some(({ link }) => nodes[link.to]!.down > 0);
    if (s.breaker) guard(s, gone, dt);
    // The last good answer is from the moment before the calls began to fail.
    s.age = s.fallback && (gone || s.open > 0) ? s.age + dt : 0;
    // Behind an open breaker nobody waits for the timeout.
    const lost = gone && s.open === 0;
    const most = s.bypassed ? Infinity : power(s) * n.capacity;
    const capacity = s.down > 0 || held ? 0 : most;

    s.queued += rate * dt;
    const done = Math.min(s.queued, capacity * dt);
    s.queued -= done;
    const limit = isQueue ? QUEUE_LIMIT : SERVICE_LIMIT;
    if (s.queued > limit) {
      // The answers that take the most work are the first to be given up.
      dropped += (s.queued - limit) / (helping[n.id] ? REBUILD : 1);
      s.queued = limit;
    }
    if (s.queued < 1e-9) s.queued = 0;

    s.throughput = done / dt;
    if (n.kind === "store") {
      copy(s, most, dt);
      bear(s, !!helping[n.id], rate > most, dt);
    }
    if (lost) s.wait = TIMEOUT;
    else if (isQueue) s.wait = s.queued / n.capacity;
    else if (capacity) s.wait = s.queued / capacity;
    else s.wait = s.queued ? 3 : 0;

    const utilisation = capacity ? rate / capacity : 1.5;
    // Behind a gate nothing ever gets hot. What counts is what would have come, or it never scales.
    const short = share < 1 && sync[i] && load * (gated[i]! + free[i]!) > LET_IN * most;
    s.hotFor = (short || s.wait > OVERLOAD_WAIT) && s.down === 0 ? s.hotFor + dt : 0;
    s.coldFor = utilisation < 0.35 && s.queued === 0 ? s.coldFor + dt : 0;
    if (autoscale && s.hotFor > SCALE_UP_AFTER && s.instances < n.max) {
      s.cold[s.instances++] = COLD_SECONDS;
      s.hotFor = 0;
    }
    if (autoscale && s.coldFor > SCALE_DOWN_AFTER && s.instances > n.min && s.hurt === 0) {
      s.cold[--s.instances] = 0;
      s.coldFor = 0;
    }

    // Each request counts once, no matter how many services it would have asked.
    if (share < 1 && out.some((o) => doors[o.index])) dropped += s.throughput * (1 - share) * dt;

    for (const { link, index, reader } of out) {
      const asked = s.throughput * link.share;
      const flow = doors[index] ? asked * share : asked;
      world.refused[index] = asked - flow;
      // An open breaker turns the call away before it leaves the caller.
      const refused = nodes[link.to]!.open > 0;
      if (s.bypassed) retry(s, nodes[link.to]!, reader.capacity, dt);
      // Every try is traffic.
      world.flow[index] = refused ? 0 : flow + triesOf(nodes[link.to]!) + triesOf(s);
      if (refused) refuse(link.to, flow);
      else if (gone && nodes[link.to]!.down > 0) refuse(n.id, flow);
      else arriving[link.to]! += flow;
    }

    if (gone) failing = true;
    if (lost) latency += TIMEOUT;
    else if (sync[i] && !(failing && s.down > 0))
      latency += HOP_SECONDS + Math.min(s.wait, 3) + extraOf(s);
    waiting += s.queued;
    if (s.down <= 0 && !s.bypassed) instances += running(s);
  });

  const ease = Math.min(1, dt * 1.5);
  const ok = load > 0 ? 1 - Math.min(1, dropped / (load * dt)) : 1;
  world.success += (ok - world.success) * ease;
  world.latency += (latency - world.latency) * ease;
  world.waiting = waiting;
  world.instances = instances;
}

/** Advances by real time in fixed steps, so a slow frame cannot change the outcome. */
export function advance(world: World, controls: Controls, seconds: number): void {
  for (let left = Math.min(seconds, 1); left > 1e-4; left -= STEP) {
    step(world, controls, Math.min(left, STEP));
  }
}
