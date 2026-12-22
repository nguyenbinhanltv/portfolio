import type { NodeState } from "../sim/engine";
import { mendedOf } from "./outline";

/** Shares of a shape that can go up, or back down, in one second. */
const UP = 1.5;
const FULL = 2;
const DOWN = 2.5;
/** Only what lies on the water can be picked up from there. */
const LANDED = 0.9;

/**
 * How much of a fallen shape a hand has put back into its outline, 0 to 1. The dots go there from the
 * lowest to the highest. What is up there stays when the hand lets go, and once the service is back,
 * the others follow in the same way.
 */
export class Mend {
  level = 0;

  /** `fallen`: how far the shape lies on the water. Says whether it still does, although it is back. */
  step(
    dt: number,
    s: Pick<NodeState, "down" | "standby" | "overrun">,
    held: boolean,
    fallen: number,
  ): boolean {
    if (s.down <= 0) {
      if (this.level > 0) this.level = Math.min(1, this.level + dt * FULL);
      if (this.level < 1) return this.level > 0;
      // Everything stands where it would without a hand.
      if (fallen < 0.02) this.level = 0;
      return false;
    }
    // A standby comes into this place, and after another fall the work begins again.
    const most = s.standby > 0 ? 0 : mendedOf(s);
    if (this.level > most) this.level = Math.max(most, this.level - dt * DOWN);
    else if (held && fallen > LANDED) this.level = Math.min(most, this.level + dt * UP);
    return false;
  }
}
