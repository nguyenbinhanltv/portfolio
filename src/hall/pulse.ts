import type { SystemDef } from "../content/types";
import type { World } from "../sim/engine";
import { type Course, type Heart, spread } from "./heart";
import type { Uniforms } from "./uniforms";

/** Beats a second at a load of 1, and for each step more: one in 3.6 seconds, up to one a second. */
const CALM = 0.28;
const HASTE = 0.08;
/** How strong it is, next to 1 for the first pulse after a large outage. */
const FAINT = 0.46;
const STRONG = 0.78;
/** The share by which the light of the system on the hall swells with it. */
const SWELLS = 0.12;
/** Seconds to come back after trouble, and to die away when trouble begins. */
const RETURNS = 1.6;
const STOPS = 0.18;

/** Where nothing guards a call, one beat in three does not get through. */
const LOSES = 3;

/** Beats a second. `load` runs from 1 to 10. */
export const rateAt = (load: number): number => CALM + HASTE * (Math.max(load, 1) - 1);

/** The service in the middle of things: the one with the most connections. The first of them wins. */
export function hubOf(def: SystemDef): number {
  const count = def.nodes.map(
    ({ id }) => def.links.filter(({ from, to }) => from === id || to === id).length,
  );
  return count.indexOf(Math.max(...count));
}

/** Nothing lies on the water, and no breaker keeps anybody out. */
const well = ({ def, nodes }: World): boolean =>
  def.nodes.every(({ id }) => nodes[id]!.down <= 0 && nodes[id]!.open <= 0);

/**
 * The resting pulse. While all is well a faint beat runs from the busiest crossing through the whole
 * system, quicker under load, and the light on the walls swells with it. In trouble it stops. It is
 * back once the first pulse after the outage is through, see heart.ts.
 *
 * Where a queue is left out it stumbles: it is held up, goes on weaker, and now and then it dies there.
 * So a weak place can be seen before anything has failed.
 */
export class Pulse {
  /** The share of the way from one beat to the next. */
  private phase = 0;
  /** How much of it there is, 0 to 1. */
  private level = 0;
  /** The number of the beat that began last. */
  private count = 0;
  private course: Course | undefined;
  /** The weak place in which a beat is stuck that will not get through. */
  private dying: number | undefined;
  /** The number of the last one that did not. */
  private died = -1;

  constructor(
    private readonly uniforms: Pick<Uniforms, "uBeat" | "uReach" | "uEnds" | "uC">,
    private readonly heart: Pick<Heart, "busy" | "beating">,
  ) {}

  /** Another system hangs in the hall. */
  clear(): void {
    this.level = 0;
    this.dying = undefined;
  }

  /**
   * `seen` is false while the system is not there, or not itself. Calls `onBeat` with the number of the
   * service in which each beat begins, and its strength, and `onLoss` with that of the place where one
   * dies. Returns how bright the hall is with it.
   */
  step(
    dt: number,
    world: World,
    load: number,
    seen: boolean,
    onBeat: (hub: number, power: number) => void,
    onLoss: (at: number) => void,
  ): number {
    const { uBeat } = this.uniforms;
    const goal = Number(seen && !this.heart.busy && well(world));
    if (this.level === 0) {
      if (goal === 0) return 1;
      // The first one comes after a moment of quiet.
      this.phase = 0.5;
      this.plan(world);
    }
    const way = dt / (goal ? RETURNS : STOPS);
    this.level = Math.min(1, Math.max(0, this.level + (goal ? way : -way)));
    // The first pulse after an outage has the word.
    if (this.heart.beating) {
      this.level = 0;
      return 1;
    }
    const rate = rateAt(load);
    const power = this.level * (FAINT + (STRONG - FAINT) * Math.min(1, (load - 1) / 9));
    this.phase += dt * rate;
    if (this.phase >= 1) {
      this.phase %= 1;
      this.count++;
      // The window may have another shape by now, and with it the system.
      this.plan(world);
      if (goal) onBeat(hubOf(world.def), power);
    }
    uBeat.value.set(this.phase / rate, power, power > 0 ? 1 / rate : 0);
    const since = this.phase / rate;
    this.lose(since, 1 / rate, onLoss);
    return 1 + SWELLS * power * 2 * Math.min(1, since / 0.1) * Math.exp(-3.2 * since);
  }

  private plan(world: World): void {
    this.course = spread(this.uniforms, world, hubOf(world.def));
  }

  /**
   * Lets a beat end where it does not get through. Each shape and each connection changes only when the
   * next beat is there, because by then the one before has faded.
   */
  private lose(since: number, every: number, onLoss: (i: number) => void): void {
    const { reach, leaves, force, behind, enters } = this.course!;
    const { uReach, uEnds } = this.uniforms;
    // The number of the beat that was here last.
    const latest = (then: number) => this.count - Math.ceil((then - since) / every);
    const left = (i: number, then: number) => {
      const lost = behind[i]!.some((k) => uReach.value[k]!.w >= 1);
      return lost && latest(then) % LOSES === LOSES - 1 ? 0 : force[i]!;
    };
    reach.forEach((then, i) => {
      const at = uReach.value[i]!;
      at.y = left(i, then);
      if (at.w < 1 || at.y > 0 || latest(then) === this.died) return;
      this.died = latest(then);
      this.dying = i;
    });
    enters.forEach((i, k) => (uEnds.value[k]!.z = left(i, leaves[i]!)));
    // It has been stuck there for as long as it could be.
    const i = this.dying;
    if (i === undefined || (since - leaves[i]! + every) % every > every / 2) return;
    this.dying = undefined;
    onLoss(i);
  }
}
