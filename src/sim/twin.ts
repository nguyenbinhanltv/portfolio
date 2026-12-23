import type { SystemDef } from "../content/types";
import { advance, STEP, toggleBypass, type Controls, type World } from "./engine";

/** Seconds after which a comparison ends, even if the other system never gets back on its feet. */
const LONGEST = 30;
/** With this little left of a difference in the share of answers, nobody can tell the two apart. */
const ALIKE = 0.005;

/** The queue that keeps the work for this service while it is down, if there is one. */
export function keeperOf({ def, nodes }: World, id: string): string | undefined {
  const isQueue = (from: string) => def.nodes.some((n) => n.id === from && n.kind === "queue");
  return def.links.find((l) => l.to === id && isQueue(l.from) && !nodes[l.from]!.bypassed)?.from;
}

const isUp = ({ def, nodes }: World) => def.nodes.every((n) => nodes[n.id]!.down <= 0);
/** How the services of a system are connected, as one word. */
const wiring = (def: SystemDef, nodes: World["nodes"], but: string) =>
  def.nodes
    .filter((n) => n.id !== but)
    .map(({ id }) => {
      const s = nodes[id]!;
      return Number(s.bypassed) + Number(s.backoff) + Number(s.breaker) + Number(s.fallback);
    })
    .join("");

/**
 * The same system under the same load and with the same outage, but without one of its queues. It runs
 * beside the real one from the moment of the outage until nothing sets the two apart any more.
 */
export class Twin {
  readonly world: World;
  private seconds = 0;
  private readonly wired: string;

  constructor(
    private readonly real: World,
    readonly queue: string,
  ) {
    const { nodes, flow, refused } = real;
    this.world = { ...real, nodes: structuredClone(nodes), flow: [...flow], refused: [...refused] };
    toggleBypass(this.world, queue);
    this.wired = wiring(real.def, nodes, queue);
  }

  step(controls: Controls, seconds: number): void {
    this.seconds += seconds;
    for (const { id } of this.real.def.nodes) this.follow(id);
    advance(this.world, controls, seconds);
  }

  /** What a visitor does to a service of the real system happens here as well. */
  private follow(id: string): void {
    const [real, own] = [this.real.nodes[id]!, this.world.nodes[id]!];
    // One that was run over by waiting calls has an outage of its own.
    if (own.overrun > 0 || real.overrun > 0) return;
    // It may have fewer instances, but it loses one as well.
    own.hurt = own.instances > 1 ? real.hurt : 0;
    own.which = Math.min(own.instances - 1, real.which);
    if (own.hurt > 0) own.cold[own.which] = real.cold[real.which]!;
    own.standby = real.standby;
    own.lost = real.lost;
    // The end of an outage comes with a step of its own.
    own.down = real.down > 0 ? real.down : own.down > 0 ? STEP / 2 : 0;
  }

  /** Whether there is nothing left to compare. */
  get over(): boolean {
    const { real, world, queue } = this;
    // Somebody took the real queue out as well, or connected something else in a new way.
    if (real.nodes[queue]!.bypassed || wiring(real.def, real.nodes, queue) !== this.wired)
      return true;
    if (!isUp(real)) return false;
    if (this.seconds > LONGEST) return true;
    return isUp(world) && world.nodes[queue]!.again < 0.1 && world.success > real.success - ALIKE;
  }
}
