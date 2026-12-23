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
/** How closely time follows a hand on the timeline, and how fast rain and sparks may run then. */
const GRIP = 11;
const FASTEST = 4;
/** Close enough to the place where the hand let go, in seconds. */
const THERE = 0.04;
/** How quickly the pace changes, and how much quicker when a hand stops it. */
const EASE = 6;
const HALT = 3;

/** How fast an outage is shown at this moment of it. 1 is as it was. */
export function paceAt({ falls, returns }: Incident, at: number): number {
  const near = (event: number, { before, after }: { before: number; after: number }) =>
    at > event - before && at < event + after;
  const fall = falls.findIndex((f) => near(f.at, FALL));
  if (fall >= 0) return fall === 0 ? FALL.pace : NEXT_FALL;
  if (returns.some((r) => near(r.at, RETURN))) return RETURN.pace;
  return at > falls[0]!.at && at < (returns.at(-1)?.at ?? 0) ? OUT : USUAL;
}

/** Shows an outage again in the world where it happened. The present waits, and comes back exactly. */
export class Replay {
  /** How fast time runs. Below 0 it runs back. */
  tempo = 1;
  /** Seconds into the outage. */
  at: number;
  over = false;
  /** Whether a hand on the hall makes time stand still, to walk around this moment. */
  still = false;

  private readonly present: Bookmark;
  private back = 0;
  private fallen = 0;
  /** The moment that a hand on the timeline points at. */
  private wanted: number | undefined;
  private letGo = false;

  constructor(
    readonly incident: Incident,
    private readonly world: World,
    now: Settings,
  ) {
    this.present = new Bookmark(world, now);
    this.at = incident.seconds;
  }

  /** Whether time follows a hand, or stands still for one. */
  get held(): boolean {
    return this.still || this.wanted !== undefined;
  }

  /** A hand takes the timeline here. Time goes there, either way, and waits. */
  seek(at: number): void {
    this.wanted = Math.min(this.incident.seconds, Math.max(0, at));
    this.letGo = false;
    if (this.back >= REWIND + PAUSE) return;
    // It did not wait for the beginning. What lies behind has fallen already.
    this.back = REWIND + PAUSE;
    this.fallen = this.incident.falls.filter((f) => f.at <= this.at).length;
  }

  /** The hand lets go. Once time has arrived there, it runs on. */
  release(): void {
    this.letGo = true;
  }

  /** Moves on by real seconds. Says how the controls stood, and calls `onFall` for what falls. */
  step(seconds: number, onFall: (id: string) => void): Settings {
    const { incident, world } = this;
    const stands = this.still && this.wanted === undefined;
    if (stands) this.turn(0, seconds * HALT);
    if (this.back < REWIND + PAUSE) {
      if (stands) return incident.show(this.at, world);
      this.back += seconds;
      const way = Math.min(1, this.back / REWIND);
      this.at = incident.seconds * (1 - way * way * (3 - 2 * way));
      this.turn(way < 1 ? BACKWARD : 0, seconds);
      return incident.show(this.at, world);
    }
    if (this.wanted !== undefined) this.follow(this.wanted, seconds);
    else if (!stands) {
      this.turn(paceAt(incident, this.at), seconds);
      this.at += seconds * Math.max(0, this.tempo);
      if (this.at >= incident.seconds) this.over = true;
    }
    const settings = incident.show(this.at, world);
    const { falls } = incident;
    while (this.fallen > 0 && falls[this.fallen - 1]!.at > this.at) this.fallen--;
    for (; falls[this.fallen]?.at! <= this.at; this.fallen++) onFall(falls[this.fallen]!.id);
    return settings;
  }

  private follow(wanted: number, seconds: number): void {
    const step = (wanted - this.at) * (1 - Math.exp(-seconds * GRIP));
    this.at += step;
    this.tempo = Math.min(FASTEST, Math.max(-FASTEST, step / seconds));
    if (this.letGo && Math.abs(wanted - this.at) < THERE) this.wanted = undefined;
  }

  private turn(goal: number, seconds: number): void {
    this.tempo += (goal - this.tempo) * (1 - Math.exp(-seconds * EASE));
  }

  /** Puts the present back. */
  end(): Settings {
    return this.present.restore();
  }
}
