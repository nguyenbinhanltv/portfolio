import type { SystemDef } from "../content/types";
import type { World } from "../sim/engine";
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

/** For the dots of a shape, `far` metres from its middle. */
export const WAKES_GLSL = /* glsl */ `
float wakes(float reach, float far) { return beatAt(reach + far * ${(1 / FILLS).toFixed(3)}); }`;

/** For the dots of a connection: the pulse may come in from either end, or from both. */
export const ALONG_GLSL = /* glsl */ `
float along(vec2 ends, vec3 a, vec3 b, float t) {
  float whole = distance(a, b) * ${(ARC / TRAVELS).toFixed(4)};
  return beatAt(min(ends.x + t * whole, ends.y + (1. - t) * whole));
}`;

interface Place {
  x: number;
  y: number;
  z: number;
}

/** Seconds until the pulse from one shape is at each of them, and the shape it comes from. */
export function journey(
  def: SystemDef,
  places: readonly Place[],
  first: number,
): { reach: number[]; from: number[] } {
  const order = new Map(def.nodes.map((n, i) => [n.id, i]));
  const reach = def.nodes.map((_, i) => (i === first ? 0 : Infinity));
  const from = def.nodes.map(() => -1);
  // As often as the longest way has steps. Answers go back along a connection, so the pulse may too.
  for (let round = 1; round < def.nodes.length; round++)
    for (const link of def.links) {
      const [a, b] = [order.get(link.from)!, order.get(link.to)!];
      const [p, q] = [places[a]!, places[b]!];
      const way = (Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z) * ARC) / TRAVELS;
      for (const [here, there] of [
        [a, b],
        [b, a],
      ] as const)
        if (reach[here]! + way < reach[there]!) {
          reach[there] = reach[here]! + way;
          from[there] = here;
        }
    }
  return { reach, from };
}

/** Tells the shaders when a pulse from this shape is at each other one. */
export function spread(
  { uReach, uEnds, uC }: Pick<Uniforms, "uReach" | "uEnds" | "uC">,
  def: SystemDef,
  first: number,
): { reach: number[]; from: number[] } {
  const { reach, from } = journey(def, uC.value, first);
  reach.forEach((then, i) => (uReach.value[i] = then));
  uEnds.value.forEach((ends, k) => {
    const link = def.links[k];
    const when = (id: string) => reach[def.nodes.findIndex((n) => n.id === id)]!;
    if (link) ends.set(when(link.from), when(link.to));
    else ends.set(99, 99);
  });
  return { reach, from };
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
        def,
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

  private plan(def: SystemDef, first: number): void {
    const { reach, from } = spread(this.uniforms, def, first);
    def.nodes.forEach(({ id }, i) => this.reach.set(id, reach[i]!));
    this.lasts = Math.max(...reach);
    this.way = [];
    for (let i = reach.indexOf(this.lasts); i >= 0; i = from[i]!) this.way.unshift(i);
  }

  /** Takes the light along, and lets it go out where the way ends. */
  private carry(power: number): void {
    const { way, since, lasts, fire } = this;
    const { uReach, uC } = this.uniforms;
    const [reach, places] = [uReach.value, uC.value];
    const next = way.findIndex((i) => reach[i]! > since);
    const to = way.at(next)!;
    const from = way[Math.max(0, (next < 0 ? way.length : next) - 1)]!;
    const share = next < 0 ? 1 : (since - reach[from]!) / (reach[to]! - reach[from]!);
    fire.at.lerpVectors(places[from]!, places[to]!, share);
    fire.power = power * Math.min(1, since / 0.08) * Math.exp(-3 * Math.max(0, since - lasts));
  }
}
