/** Load made by hand: it climbs while a screen is held, and falls back once it is let go. */

/** The most the slider goes to, and seconds to get there from an idle system. */
const MOST = 10;
const CLIMB = 4.5;
/** Seconds in which two thirds of the way back are done. */
const SETTLE = 1.3;

/** The same steps as the slider. */
const stepped = (load: number) => Math.round(load * 2) / 2;

export class Pour {
  /** The load it began with and goes back to. Nothing while nobody pours. */
  rest: number | undefined;
  private level = 0;
  private held = false;

  begin(load: number): void {
    // Held again before it has settled: the load it goes back to stays the same.
    this.rest ??= load;
    this.level = Math.max(this.level, load);
    this.held = true;
  }

  end(): void {
    this.held = false;
  }

  /** The visitor chose a load in another way. That one stays. */
  cancel(): void {
    this.rest = undefined;
    this.level = 0;
    this.held = false;
  }

  /** The load now. Nothing when it is not made by hand. */
  step(seconds: number): number | undefined {
    const { rest } = this;
    if (rest === undefined) return undefined;
    if (this.held) {
      this.level = Math.min(MOST, this.level + (seconds * MOST) / CLIMB);
    } else {
      this.level = rest + (this.level - rest) * Math.exp(-seconds / SETTLE);
      if (stepped(this.level) === rest) this.cancel();
    }
    return this.rest === undefined ? rest : stepped(this.level);
  }
}
