import type { Stop } from "../content/visit";

/** What has to happen now: another room, another sentence, or nothing more. */
export type Turn = "room" | "sentence" | "over";

/** Seconds that the visit waits for a room. One that does not come is not worth more. */
const LATE = 8;

/** The clock of the visit: which room, which of its sentences, and for how long already. */
export class Walk {
  at = 0;
  line = 0;
  private spent = 0;

  constructor(readonly stops: readonly Stop[]) {}

  get stop(): Stop {
    return this.stops[this.at]!;
  }
  get text(): string {
    return this.stop.says[this.line]![0];
  }

  /** Nothing happens in a room before the visitor is in there. */
  step(seconds: number, there = true): Turn | undefined {
    this.spent += seconds;
    const [, needed] = this.stop.says[this.line]!;
    if (this.spent < needed || (!there && this.spent < needed + LATE)) return undefined;
    this.spent = 0;
    if (this.line === this.stop.says.length - 1) return this.next();
    this.line++;
    return "sentence";
  }

  /** On to the next room, whatever is left to say in this one. */
  next(): Turn {
    if (this.at === this.stops.length - 1) return "over";
    this.at++;
    this.line = 0;
    this.spent = 0;
    return "room";
  }

  /** How much of a room is over, 0 to 1. */
  share(i: number): number {
    if (i !== this.at) return i < this.at ? 1 : 0;
    const all = this.stop.says.map(([, seconds]) => seconds);
    const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
    return Math.min(1, (sum(all.slice(0, this.line)) + this.spent) / sum(all));
  }
}
