/** Milliseconds. A picture in which nothing but dust and water moves needs no more than 60 a second. */
const CALM_MS = 1000 / 60;
/** While nobody looks this is enough. Water and dust are slow. */
const UNWATCHED_MS = 1000 / 30;
/** Milliseconds without any sign of the visitor: with another window in front, and with this one. */
const AWAY_MS = 3000;
const IDLE_MS = 90_000;
/** Ticks of a screen come a little early or late. */
const JITTER_MS = 1;
/** Milliseconds of full rate after the last movement, so a slow hand does not switch back and forth. */
const LINGER_MS = 600;

/**
 * Decides which ticks of the screen get a new picture. Screens with 120 or more a second ask for
 * twice the work of the usual 60, which only shows while the camera moves. At rest every tick that
 * can wait is left out, and a screen that ticks up to 100 times a second never notices.
 */
export class Pace {
  private tick = -Infinity;
  private drawn = -Infinity;
  private until = -Infinity;

  /**
   * Whether to draw at this time in milliseconds. `moving` tells about the picture before, `watched`
   * whether somebody is likely to look at it.
   */
  due(now: number, moving: boolean, watched = true): boolean {
    const gap = now - this.tick;
    this.tick = now;
    if (moving) this.until = now + LINGER_MS;
    // Leaves this tick out only if the next one still comes in time.
    const canWait = now - this.drawn + gap <= (watched ? CALM_MS : UNWATCHED_MS) + JITTER_MS;
    if (now > this.until && canWait) return false;
    this.drawn = now;
    return true;
  }
}

/** Guesses from their hands whether a visitor is still there. */
export class Attention {
  private last = 0;

  notice(now: number): void {
    this.last = now;
  }

  /** `focused` says whether what they type goes to this window. */
  on(now: number, focused: boolean): boolean {
    return now - this.last < (focused ? IDLE_MS : AWAY_MS);
  }
}
