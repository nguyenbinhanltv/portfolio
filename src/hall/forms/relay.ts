import type { FormName } from "./registry";
import type { Cut } from "./worker";

const FLIGHT_SECONDS = 1.5;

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
  private wanted: FormName | undefined;
  private next: Cut | undefined;

  constructor(
    private readonly order: (name: FormName) => void,
    private readonly place: (slot: 0 | 1, cut: Cut) => void,
  ) {}

  want(name: FormName): void {
    if (name === this.wanted) return;
    this.wanted = name;
    this.next = undefined;
    if (name !== this.shown?.name) this.order(name);
  }

  deliver(cut: Cut): void {
    // Something else may have been asked for since.
    if (cut.name === this.wanted && cut.name !== this.shown?.name) this.next = cut;
  }

  /** `cutTo` skips the flight, for dots nobody sees and for visitors who asked for less motion. */
  step(seconds: number, cutTo: boolean): void {
    const goal = this.front;
    if (this.swap !== goal) {
      const hurry = this.wanted === this.shown?.name ? 1 : 2;
      const way = cutTo ? 1 : (seconds / FLIGHT_SECONDS) * hurry;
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
