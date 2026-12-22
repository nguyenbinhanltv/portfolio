import type { World } from "./engine";
import { Bookmark, type Incident, type Settings } from "./tape";

/** Seconds to run back to the beginning. */
export const REWIND = 2;
/** How fast time runs meanwhile, for rain, sparks and water. */
const BACKWARD = -3;
/** Seconds of standstill before it runs forward again. */
const PAUSE = 0.25;
/** Slow motion around the first fall, seconds before and after, and how slow. */
const FALL = { before: 0.2, after: 0.8, pace: 0.28 };
/** Later falls are only a little slower. */
const NEXT_FALL = 0.6;
/** So is the way back up. */
const RETURN = { before: 0.1, after: 1.5, pace: 0.7 };
/** Waiting for a service is the dull part. */
const OUT = 2;
const USUAL = 1.1;
/** How quickly the pace changes. */
const EASE = 6;

/** How fast an outage is shown at this moment of it. 1 is as it was. */
export function paceAt({ falls, returns }: Incident, at: number): number {
  const near = (event: number, { before, after }: { before: number; after: number }) =>
    at > event - before && at < event + after;
  const fall = falls.findIndex((f) => near(f.at, FALL));
  if (fall >= 0) return fall === 0 ? FALL.pace : NEXT_FALL;
  if (returns.some((r) => near(r, RETURN))) return RETURN.pace;
  return at > falls[0]!.at && at < (returns.at(-1) ?? 0) ? OUT : USUAL;
}

/** Shows an outage again in the world where it happened. The present waits, and comes back exactly. */
export class Replay {
  /** How fast time runs. Below 0 it runs back. */
  tempo = 1;
  /** Seconds into the outage. */
  at: number;
  over = false;

  private readonly present: Bookmark;
  private back = 0;
  private fallen = 0;

  constructor(
    readonly incident: Incident,
    private readonly world: World,
    now: Settings,
  ) {
    this.present = new Bookmark(world, now);
    this.at = incident.seconds;
  }

  /** Moves on by real seconds. Says how the controls stood, and calls `onFall` for what falls. */
  step(seconds: number, onFall: (id: string) => void): Settings {
    const { incident, world } = this;
    if (this.back < REWIND + PAUSE) {
      this.back += seconds;
      const way = Math.min(1, this.back / REWIND);
      this.at = incident.seconds * (1 - way * way * (3 - 2 * way));
      this.turn(way < 1 ? BACKWARD : 0, seconds);
      return incident.show(this.at, world);
    }
    this.turn(paceAt(incident, this.at), seconds);
    this.at += seconds * Math.max(0, this.tempo);
    if (this.at >= incident.seconds) this.over = true;
    const settings = incident.show(this.at, world);
    for (; incident.falls[this.fallen]?.at! <= this.at; this.fallen++)
      onFall(incident.falls[this.fallen]!.id);
    return settings;
  }

  private turn(goal: number, seconds: number): void {
    this.tempo += (goal - this.tempo) * (1 - Math.exp(-seconds * EASE));
  }

  /** Puts the present back. */
  end(): Settings {
    return this.present.restore();
  }
}
