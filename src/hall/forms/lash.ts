/** The whip of Whipcode: a rope that hangs from the hand of the dev, and follows a visitor's. */
import { ARM, atRest, FLOOR, HAND, LASH, LINK, SHOULDER } from "./loop";

/** The face of the robot. */
export const FACE = [1.2, 1.62] as const;
/** Metres per second of the hand toward the robot that throw the whip, and metres it has to go. */
const [FLICK, RUN] = [4, 0.3];
/** Seconds of one step, and until it can be thrown again. */
const STEP = 1 / 240;
const AGAIN = 0.3;
/** Seconds that a throw may take, how hard it pulls, and what it loses in each step. */
const [FLIES, PULL, DRAG] = [0.4, (11 * STEP) ** 2, 0.982];
/** Metres that the middle of the whip flies above the line to the robot. */
const ARCH = 0.6;
/** What gravity adds in one step. Less than on earth, or a rope of light looks heavy. */
const FALLS = 7 * STEP * STEP;
/** Seconds in which a whip that nobody holds goes back into its loop. */
const COILS = 0.4;
const LOOP = atRest();

export type Spot = readonly [x: number, y: number];

/** The hand can go as far as the arm is long. */
export function inReach([x, y]: Spot): Spot {
  const [dx, dy] = [x - SHOULDER[0], y - SHOULDER[1]];
  const k = Math.min(1, ARM / (Math.hypot(dx, dy) || 1));
  return [SHOULDER[0] + dx * k, Math.max(SHOULDER[1] + dy * k, 0.3)];
}

/** Where the hand is `at` seconds into a swing: up and back, forward in a flick, and down again. */
const SWING: readonly [at: number, x: number, y: number][] = [
  [0, HAND[0], HAND[1]],
  [0.3, -2.5, 1.86],
  [0.42, -2.44, 1.94],
  [0.54, -0.8, 1.86],
  [0.85, -0.95, 1.7],
  [1.15, -0.95, 1.5],
  [1.7, HAND[0], HAND[1]],
];
export const SWINGS = SWING.at(-1)![0];
export function swingAt(t: number): Spot {
  const next = SWING.findIndex(([at]) => at > t);
  if (next < 1) return HAND;
  const [a, b] = [SWING[next - 1]!, SWING[next]!];
  const way = (t - a[0]) / (b[0] - a[0]);
  const e = way * way * (3 - 2 * way);
  return inReach([a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e]);
}

export class Lash {
  readonly at = atRest();
  private readonly was = atRest();
  private readonly hand: [number, number] = [HAND[0], HAND[1]];
  private left = 0;
  private quiet = 0;
  /** Metres that the hand went forward without a stop. */
  private ran = 0;
  /** Seconds into a swing of its own, and into a throw. Undefined while there is none. */
  private swung: number | undefined;
  private thrown: number | undefined;

  get swinging(): boolean {
    return this.swung !== undefined;
  }
  /** The dev cracks it, without a hand of the visitor. */
  swing(): void {
    this.swung ??= 0;
  }
  /** Somebody takes the hand. */
  take(): void {
    this.swung = undefined;
  }

  /** Where it cracked last. */
  struck: Spot = FACE;

  /** Moves the hand there within `dt` seconds, and all that hangs from it. True if it cracked. */
  step(dt: number, goal: Spot): boolean {
    const { at, was, hand } = this;
    const home = Math.hypot(hand[0] - HAND[0], hand[1] - HAND[1]) < 0.01;
    if (goal === HAND && home && !this.swinging && this.thrown === undefined) {
      const share = 1 - Math.exp(-dt / COILS);
      LOOP.forEach((v, i) => (was[i] = at[i]! += (v - at[i]!) * share));
      return false;
    }
    this.left = Math.min(this.left + dt, 0.05);
    const steps = Math.floor(this.left / STEP);
    const from: Spot = [hand[0], hand[1]];
    let cracked = false;
    for (let s = 1; s <= steps; s++) {
      this.left -= STEP;
      this.quiet -= STEP;
      const before = hand[0];
      // In steps of its own, a swing is the same on every screen.
      if (this.swung !== undefined && (this.swung += STEP) > SWINGS) this.swung = undefined;
      const there = this.swung === undefined ? undefined : swingAt(this.swung);
      for (let k = 0; k < 2; k++)
        hand[k] = there ? there[k]! : from[k]! + ((goal[k]! - from[k]!) * s) / steps;
      const went = hand[0] - before;
      this.ran = went > 0 ? this.ran + went : 0;
      if (went / STEP > FLICK && this.ran > RUN && this.quiet <= 0) this.thrown ??= 0;
      this.fall();
      if (this.thrown !== undefined && this.fly((this.thrown += STEP))) cracked = true;
      this.hold();
    }
    return cracked;
  }

  /** Every point goes on as it went, and a little further down. */
  private fall(): void {
    const { at, was } = this;
    for (let i = 1; i < LASH; i++) {
      const [x, y] = [at[i * 2]!, at[i * 2 + 1]!];
      const keep = this.thrown !== undefined ? DRAG : y <= FLOOR + 0.004 ? 0.93 : 0.9985;
      at[i * 2] = x + (x - was[i * 2]!) * keep;
      at[i * 2 + 1] = y + (y - was[i * 2 + 1]!) * keep - FALLS;
      was[i * 2] = x;
      was[i * 2 + 1] = y;
    }
  }

  /**
   * A real whip takes years to learn. Here a flick is enough: it is drawn to a line from the hand to the
   * robot, the tip last. True when it gets there.
   */
  private fly(t: number): boolean {
    const { at, hand } = this;
    const [dx, dy] = [FACE[0] - hand[0], FACE[1] - hand[1]];
    const far = Math.hypot(dx, dy);
    const arch = ARCH * Math.max(0, 1 - t / 0.2);
    for (let i = 1; i < LASH; i++) {
      const s = i / (LASH - 1);
      const x = hand[0] + (dx / far) * LINK * i;
      const y = hand[1] + (dy / far) * LINK * i + arch * Math.sin(Math.PI * s);
      at[i * 2]! += (x - at[i * 2]!) * PULL;
      at[i * 2 + 1]! += (y - at[i * 2 + 1]!) * PULL;
    }
    const [x, y] = at.subarray(-2) as unknown as [number, number];
    if (x < FACE[0] && t < FLIES) return false;
    this.struck = [x, y];
    this.thrown = undefined;
    this.quiet = AGAIN;
    return true;
  }

  /** Brings neighbours back to one link from each other. */
  private hold(): void {
    const { at, hand } = this;
    at[0] = hand[0];
    at[1] = hand[1];
    for (let turn = 0; turn < 14; turn++)
      for (let i = 0; i < LASH - 1; i++) {
        const [a, b] = [i * 2, i * 2 + 2];
        const [dx, dy] = [at[b]! - at[a]!, at[b + 1]! - at[a + 1]!];
        const far = Math.hypot(dx, dy) || 1e-6;
        // It gets thinner toward the tip, so a wave on its way there gets faster.
        const [light, lighter] = [i ? 1 + i * 0.09 : 0, 1 + (i + 1) * 0.09];
        const k = (far - LINK) / far / (light + lighter);
        at[a]! += dx * k * light;
        at[a + 1]! += dy * k * light;
        at[b]! -= dx * k * lighter;
        at[b + 1]! -= dy * k * lighter;
      }
    for (let i = 1; i < LASH; i++) at[i * 2 + 1] = Math.max(at[i * 2 + 1]!, FLOOR);
  }
}
