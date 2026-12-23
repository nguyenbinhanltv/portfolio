import type { FormName } from "./registry";
import type { Cut } from "./worker";

const FLIGHT_SECONDS = 1.5;
/** For what a visitor draws. The hand should see what it did. */
const DRAWN_SECONDS = 0.6;

type Wish = Pick<Cut, "name" | "art">;
const same = (a: Wish | undefined, b: Wish | undefined) => a?.name === b?.name && a?.art === b?.art;

/**
 * Two places on the GPU hold a form each, and the dots fly from one to the other. This decides which
 * form goes where and when. The last wish wins: a flight that is no longer wanted ends sooner.
 */
export class Relay {
  /** 0: the dots stand in the first place. 1: in the second. */
  swap = 0;
  /** The form that stands, or that the dots are flying to. */
  shown: Cut | undefined;
  private front: 0 | 1 = 0;
  private wanted: Wish | undefined;
  private next: Cut | undefined;

  constructor(
    private readonly order: (name: FormName, art?: string) => void,
    private readonly place: (slot: 0 | 1, cut: Cut) => void,
  ) {}

  want(name: FormName, art?: string): void {
    const wish = { name, art };
    if (same(wish, this.wanted)) return;
    this.wanted = wish;
    this.next = undefined;
    if (!same(wish, this.shown)) this.order(name, art);
  }

  deliver(cut: Cut): void {
    // Something else may have been asked for since.
    if (same(cut, this.wanted) && !same(cut, this.shown)) this.next = cut;
  }

  /** `cutTo` skips the flight, for dots nobody sees and for visitors who asked for less motion. */
  step(seconds: number, cutTo: boolean): void {
    const goal = this.front;
    if (this.swap !== goal) {
      const hurry = same(this.wanted, this.shown) ? 1 : 2;
      const flight = this.shown?.art ? DRAWN_SECONDS : FLIGHT_SECONDS;
      const way = cutTo ? 1 : (seconds / flight) * hurry;
      this.swap = goal ? Math.min(1, this.swap + way) : Math.max(0, this.swap - way);
      return;
    }
    if (!this.next) return;
    // The first form has nowhere to fly from.
    const back = this.shown ? ((1 - this.front) as 0 | 1) : this.front;
    this.place(back, this.next);
    this.front = back;
    this.shown = this.next;
    this.next = undefined;
    if (cutTo) this.swap = back;
  }
}
