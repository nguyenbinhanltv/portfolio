import type { SystemDef } from "../content/types";
import type { NodeState, World } from "../sim/engine";
import type { Incident } from "../sim/tape";
import { type Fire, newFire } from "./blaze";
import { enough } from "./whirl";
import type { Uniforms } from "./uniforms";

/** Metres a second along the connections. A system is crossed in about a second and a half. */
const TRAVELS = 5.6;
/** The connections hang in an arc, a little longer than the straight way. */
const ARC = 1.04;
/** Metres a second from the middle of a shape to its skin. */
const FILLS = 2.6;
/** Seconds from the first beat to the second, softer one. */
const SECOND = 0.34;
/** Seconds after the last service is back until the pulse starts. By then it hangs over the water. */
export const BEGINS = 1.35;
/** Seconds in which a shape still glows after the pulse has come by. */
const FADES = 1;
/** How much is left of the pulse after an outage of a single service. */
const SOFT = 0.55;
/** Seconds that a pulse is held up where a queue is left out and nothing guards the call. */
const HOLD = 0.55;
/** The share of its strength that it loses there. */
const COSTS = 0.5;

/**
 * Needs `uBeat`: seconds since the pulse started, its strength, and seconds until the next one, or 0
 * if it is the only one. `t`: when it comes by here.
 */
export const HEART_GLSL = /* glsl */ `
uniform vec3 uBeat;
float beatAt(float t) {
  float first = uBeat.x - t;
  if (uBeat.z > 0.) first = mod(first, uBeat.z);
  vec2 since = vec2(first, first - ${SECOND.toFixed(2)});
  vec2 glow = smoothstep(vec2(0.), vec2(.06), since) * exp(-5.5 * max(since, 0.));
  return uBeat.y * (glow.x + .6 * glow.y);
}`;

/**
 * For the dots of a shape, `far` metres from its middle, and for those of a cable in place of a queue,
 * `s` metres behind the middle toward the service. `reach` is one of `uReach`, see uniforms.ts.
 */
export const WAKES_GLSL = /* glsl */ `
float wakes(vec4 reach, float far) { return reach.y * beatAt(reach.x + far * ${(1 / FILLS).toFixed(3)}); }
float passing(vec4 reach, float s) {
  float way = reach.z < 0. ? -s : s;
  return (way > 0. ? reach.y : 1.) * beatAt(reach.x + way * ${(ARC / TRAVELS).toFixed(4)} + (way > 0. ? abs(reach.z) : 0.));
}
// How hot the middle of the cable gets while a pulse is stuck there: x the glow, y 1 if it dies there.
vec2 stuck(vec4 reach) {
  if (reach.w <= 0.) return vec2(0.);
  float hold = max(abs(reach.z), .01), since = uBeat.x - reach.x;
  if (uBeat.z > 0.) since = mod(since, uBeat.z);
  float dies = step(reach.y, 0.), rise = clamp(since / hold, 0., 1.);
  return vec2(step(0., since) * rise * rise * exp(-mix(9., 3.5, dies) * max(since - hold, 0.)) * reach.w, dies);
}`;

/** For the dots of a connection: the pulse may come in from either end. */
export const ALONG_GLSL = /* glsl */ `
float along(vec3 ends, vec3 a, vec3 b, float t) {
  float whole = distance(a, b) * ${(ARC / TRAVELS).toFixed(4)};
  return ends.z * beatAt(min(ends.x + t * whole, ends.y + (1. - t) * whole));
}`;

interface Place {
  x: number;
  y: number;
  z: number;
}

/**
 * How weak the way through a queue is: 1 where a bare call has taken its place, less if the callers
 * back off, and 0 with the queue or a breaker.
 */
export const weakness = (s: Pick<NodeState, "bypassed" | "backoff" | "breaker">): number =>
  !s.bypassed || s.breaker ? 0 : s.backoff ? 0.5 : 1;

/**
 * Seconds until the pulse from one shape is at each of them, and the shape it comes from. `holds`: how
 * long it is held up in each.
 */
export function journey(
  def: SystemDef,
  places: readonly Place[],
  first: number,
  holds: readonly number[] = [],
): { reach: number[]; from: number[] } {
  const order = new Map(def.nodes.map((n, i) => [n.id, i]));
  const reach = def.nodes.map((_, i) => (i === first ? 0 : Infinity));
  const from = def.nodes.map(() => -1);
  const ways = def.links.map((link) => {
    const [a, b] = [order.get(link.from)!, order.get(link.to)!];
    const [p, q] = [places[a]!, places[b]!];
    return [a, b, (Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z) * ARC) / TRAVELS] as const;
  });
  // First the way that work takes. Only whoever is not on it hears of the pulse against the stream, as
  // of an answer. Otherwise it would steal around a weak place, and into a service from behind.
  for (const against of [false, true]) {
    const settled = reach.map((then) => against && then < Infinity);
    // As often as the longest way has steps.
    for (let round = 1; round < def.nodes.length; round++)
      for (const [a, b, way] of ways)
        for (const [here, there] of against
          ? [[a, b] as const, [b, a] as const]
          : [[a, b] as const]) {
          const then = reach[here]! + (holds[here] ?? 0) + way;
          if (settled[there] || then >= reach[there]!) continue;
          reach[there] = then;
          from[there] = here;
        }
  }
  return { reach, from };
}

export interface Course {
  /** Seconds until the pulse is at each shape, and until it goes on from there. */
  reach: number[];
  leaves: number[];
  /** The shape from which it comes to each one, or -1. */
  from: number[];
  /** How strong it still is behind each one. */
  force: number[];
  /** The weak places on the way to each shape, itself included. */
  behind: number[][];
  /** The end of each connection from which the pulse comes in. */
  enters: number[];
}

/** Tells the shaders when a pulse from this shape is at each other one, and how much of it. */
export function spread(
  { uReach, uEnds, uC }: Pick<Uniforms, "uReach" | "uEnds" | "uC">,
  { def, nodes }: Pick<World, "def" | "nodes">,
  first: number,
): Course {
  const weak = def.nodes.map(({ id }) => weakness(nodes[id]!));
  const holds = weak.map((w) => w * HOLD);
  const { reach, from } = journey(def, uC.value, first, holds);
  const leaves = reach.map((then, i) => then + holds[i]!);
  const behind = def.nodes.map((_, i) => {
    const found: number[] = [];
    for (let at = i; at >= 0; at = from[at]!) if (weak[at]! > 0) found.push(at);
    return found;
  });
  const force = behind.map((all) => all.reduce((left, i) => left * (1 - COSTS * weak[i]!), 1));
  const order = new Map(def.nodes.map((n, i) => [n.id, i]));
  def.nodes.forEach(({ id }, i) => {
    // The call may also run the other way, from the service to whoever sends it work.
    const back =
      from[i]! >= 0 && !def.links.some((l) => l.to === id && order.get(l.from) === from[i]);
    uReach.value[i]!.set(reach[i]!, force[i]!, back ? -holds[i]! : holds[i]!, weak[i]!);
  });
  const enters: number[] = [];
  uEnds.value.forEach((ends, k) => {
    const link = def.links[k];
    if (!link) return void ends.set(99, 99, 0);
    const [a, b] = [order.get(link.from)!, order.get(link.to)!];
    const i = (enters[k] = from[a] === b ? b : a);
    ends.set(i === a ? leaves[a]! : 99, i === b ? leaves[b]! : 99, force[i]!);
  });
  return { reach, leaves, from, force, behind, enters };
}

interface Change {
  id: string;
  /** Seconds. */
  at: number;
}

/** A moment of an outage that is over. */
interface Past {
  incident: Pick<Incident, "falls" | "returns">;
  at: number;
}

export interface Recovery {
  /** All that fell since everything was well. */
  fallen: ReadonlySet<string>;
  /** Who was back first and stayed, and when the last one was. Undefined while something lies there. */
  whole?: { first: string; at: number };
}

/** What became of the last outage up to this moment. Undefined if there was none. */
export function recoveryAt(
  falls: readonly Change[],
  returns: readonly Change[],
  at: number,
): Recovery | undefined {
  const changes = [
    ...falls.map((f) => ({ ...f, up: false })),
    ...returns.map((r) => ({ ...r, up: true })),
  ]
    .filter((c) => c.at <= at)
    .sort((a, b) => a.at - b.at || +a.up - +b.up);
  const [down, fallen] = [new Set<string>(), new Set<string>()];
  let back: string[] = [];
  let end = 0;
  for (const { id, at: then, up } of changes) {
    if (up) {
      down.delete(id);
      back.push(id);
      end = then;
      continue;
    }
    if (down.size === 0) {
      fallen.clear();
      back = [];
    }
    down.add(id);
    fallen.add(id);
    back = back.filter((b) => b !== id);
  }
  if (fallen.size === 0) return undefined;
  return { fallen, ...(down.size === 0 && { whole: { first: back[0]!, at: end } }) };
}

/**
 * The first heartbeat after an outage. What comes back hangs in the dark until everything is up. Then
 * a pulse runs from the service that was back first along every connection, and wakes what it meets.
 */
export class Heart {
  /** The light that runs with the pulse, on its longest way. */
  readonly fire: Fire = { ...newFire(), pace: 16 };
  /** Whether it is on its way. */
  beating = false;
  private readonly falls: Change[] = [];
  private readonly returns: Change[] = [];
  private readonly down = new Set<string>();
  /** Seconds that the hall has seen this system. */
  private clock = 0;
  private now: Recovery | undefined;
  /** Seconds since the pulse started. Below 0 it has not yet. */
  private since = -Infinity;
  private readonly reach = new Map<string, number>();
  /** The shapes on its longest way. */
  private way: number[] = [];
  private lasts = 0;
  /** The outage that was shown again in the last frame. */
  private shown: Past | undefined;

  constructor(private readonly uniforms: Pick<Uniforms, "uBeat" | "uReach" | "uEnds" | "uC">) {
    this.fire.tint.set(0.36, 0.57, 0.84);
  }

  /** Another system hangs in the hall. */
  clear(): void {
    this.rest();
    this.down.clear();
    this.reach.clear();
    this.shown = undefined;
  }

  /** All is well, and nothing glows. */
  private rest(): void {
    this.falls.length = this.returns.length = 0;
    this.now = undefined;
    this.since = -Infinity;
    this.quiet();
  }

  private quiet(): void {
    // Otherwise it is the pulse of a system at rest.
    if (this.beating) this.uniforms.uBeat.value.set(0, 0, 0);
    this.beating = false;
    this.fire.power = 0;
  }

  /** The present is back. A pulse that was on its way in the replay still runs to its end. */
  private leave({ incident, at }: Past): void {
    if (this.falls.length > 0) return;
    if (!this.beating) return this.rest();
    this.falls.push(...incident.falls);
    this.returns.push(...incident.returns);
    this.clock = at;
  }

  /** Whether an outage is not over yet, or is shown again. */
  get busy(): boolean {
    return this.falls.length > 0 || this.shown !== undefined;
  }

  /** Whether this one is back, but the pulse has not been there yet. */
  asleep(id: string): boolean {
    if (!this.now?.fallen.has(id)) return false;
    return !(this.since >= (this.reach.get(id) ?? Infinity));
  }

  /**
   * `past` is set while an outage is shown again. Calls `onWake` for each shape as the pulse comes by,
   * and says whether that was the last one after most of the system had fallen.
   */
  step(
    dt: number,
    world: World,
    past: Past | undefined,
    onWake: (i: number, power: number) => void,
  ): boolean {
    const { def } = world;
    if (!past) {
      if (this.shown) this.leave(this.shown);
      this.watch(dt, world);
    }
    this.shown = past;
    // Most of the time all is well.
    if (!past && this.falls.length === 0) return false;
    const at = past ? past.at : this.clock;
    const [falls, returns] = past
      ? [past.incident.falls, past.incident.returns]
      : [this.falls, this.returns];
    this.now = recoveryAt(falls, returns, at);
    const { uBeat } = this.uniforms;
    const before = this.since;
    const whole = this.now?.whole;
    this.since = whole ? at - whole.at - BEGINS : -Infinity;
    if (!whole || this.since < 0) {
      this.quiet();
      return false;
    }
    if (before < 0 || past)
      this.plan(
        world,
        def.nodes.findIndex((n) => n.id === whole.first),
      );
    if (this.since > this.lasts + SECOND + FADES) {
      if (!past) this.rest();
      else this.quiet();
      return false;
    }
    const big = this.now!.fallen.size >= enough(def);
    const power = big ? 1 : SOFT;
    uBeat.value.set(this.since, power, 0);
    this.beating = true;
    this.carry(power);
    const from = Math.max(before, -1e-6);
    def.nodes.forEach(({ id }, i) => {
      const then = this.reach.get(id)!;
      if (from < then && then <= this.since) onWake(i, power);
    });
    return big && from < this.lasts && this.lasts <= this.since;
  }

  /** Notes what falls and what comes back. */
  private watch(dt: number, { def, nodes }: World): void {
    this.clock += dt;
    for (const { id } of def.nodes) {
      const gone = nodes[id]!.down > 0;
      if (gone === this.down.has(id)) continue;
      if (gone) this.down.add(id);
      else this.down.delete(id);
      (gone ? this.falls : this.returns).push({ id, at: this.clock });
    }
  }

  private plan(world: World, first: number): void {
    const { reach, from } = spread(this.uniforms, world, first);
    world.def.nodes.forEach(({ id }, i) => this.reach.set(id, reach[i]!));
    this.lasts = Math.max(...reach);
    this.way = [];
    for (let i = reach.indexOf(this.lasts); i >= 0; i = from[i]!) this.way.unshift(i);
  }

  /** Takes the light along, and lets it go out where the way ends. */
  private carry(power: number): void {
    const { way, since, lasts, fire } = this;
    const { uReach, uC } = this.uniforms;
    const [reach, places] = [uReach.value, uC.value];
    const next = way.findIndex((i) => reach[i]!.x > since);
    const to = way.at(next)!;
    const from = way[Math.max(0, (next < 0 ? way.length : next) - 1)]!;
    // It waits where the pulse is held up.
    const [starts, ends] = [reach[from]!.x + Math.abs(reach[from]!.z), reach[to]!.x];
    const share = next < 0 ? 1 : Math.max(0, (since - starts) / (ends - starts));
    fire.at.lerpVectors(places[from]!, places[to]!, share);
    fire.power = power * Math.min(1, since / 0.08) * Math.exp(-3 * Math.max(0, since - lasts));
  }
}
