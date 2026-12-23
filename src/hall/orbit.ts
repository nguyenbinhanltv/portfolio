/**
 * The visitor's own turn around the system, on top of the shot the page asked for. It has weight:
 * it follows the hand, glides on when let go, and returns once the page moves to another shot.
 */

/** Dragging across the whole width asks for this many degrees. */
const SWEEP = 80;
/** Dragging over the whole height raises the eye by this many metres. */
const CLIMB = 7;
/** On small screens the camera stands outside of the hall, and the wall is only open on this side. */
export const FARTHEST = 33;
/** The eye stays above the water and below the lamp ring, in metres. */
const HEIGHTS = [0.8, 6.2] as const;
/** Per second. The picture keeps up with the hand, but does not shake with it. */
const FOLLOW = 16;
/** Per second. A throw has lost most of its speed after half a second. */
const FRICTION = 3.4;
/** Per second. About a second and a half for the way back. */
const RETURN = 2.4;
/** A shot this many degrees from the one that was turned is another shot. */
const ANOTHER = 1;

/** Share of the way that moves one to one with the hand. The rest is a spring. */
const FREE = 0.7;

/** One to one at first, then harder and harder to move, and never past the end. */
export function resist(asked: number, room: number): number {
  const free = Math.max(0, room) * FREE;
  const over = Math.abs(asked) - free;
  if (over <= 0) return asked;
  const spring = Math.max(0, room) - free;
  return Math.sign(asked) * (free + (spring && spring * (1 - Math.exp(-over / spring))));
}

/** How far beyond the end a hand may ask, so that turning back answers at once. */
const reach = (room: number) => Math.max(0, room) * 1.3;

/** From this turn on the camera walks in the hall, before the fins and over the plants. In degrees. */
const LEAVES = 30;
const WALKS = 62;
/** Metres from the middle and over the floor, and how many degrees more the lens takes in for that. */
const PATH = { back: 10.4, height: 2.3, wider: 5 };

/** Between the fins there is only room for a camera at the front. Everywhere else it comes closer. */
export function walkAround<T extends { back: number; fov: number }>(
  pose: T,
  turn: number,
  height: number,
): { back: number; fov: number; height: number } {
  const t = Math.min(
    1,
    Math.max(0, (Math.abs(180 - ((((turn + 180) % 360) + 360) % 360)) - LEAVES) / (WALKS - LEAVES)),
  );
  const way = t * t * (3 - 2 * t);
  const closer = Math.max(0, pose.back - PATH.back) * way;
  // Close to a service the camera is over the water, where nothing stands in its way.
  const outside = Math.min(1, Math.max(0, (pose.back - 7) / 2));
  return {
    back: pose.back - closer,
    fov: pose.fov + (closer > 0 ? PATH.wider * way : 0),
    height: height + Math.max(0, PATH.height - height) * way * outside,
  };
}

const clamp = (v: number, least: number, most: number) => Math.min(most, Math.max(least, v));

export class Orbit {
  /** Degrees and metres to add to the shot. */
  turn = 0;
  height = 0;

  private held = false;
  private asked = { turn: 0, height: 0 };
  private before = 0;
  /** Degrees a second. */
  private speed = 0;
  /** The turn of the shot that the visitor took hold of. */
  private from: number | undefined;

  constructor(private readonly reducedMotion: boolean) {}

  grab(): void {
    this.held = true;
    this.speed = 0;
    this.before = this.asked.turn;
    this.from = undefined;
  }

  /** Moves by shares of the screen. The room goes with the hand, so the camera goes against it. */
  drag(x: number, y: number): void {
    this.asked.turn -= x * SWEEP;
    this.asked.height += y * CLIMB;
  }

  release(): void {
    this.held = false;
  }

  /** The camera has gone somewhere else, and starts there as if nobody had touched it. */
  forget(): void {
    this.asked = { turn: 0, height: 0 };
    this.turn = this.height = this.speed = this.before = 0;
    this.from = undefined;
  }

  /** One step to the side, for the keyboard. */
  nudge(degrees: number): void {
    this.from = undefined;
    this.asked.turn += degrees;
  }

  /** On a wide screen there is no end: `around` lets the visitor walk the whole circle. */
  step(
    dt: number,
    shot: { turn: number; height: number },
    around = false,
    [lowest, highest]: readonly [number, number] = HEIGHTS,
  ): void {
    const { asked } = this;
    this.from ??= shot.turn;
    if (this.held) {
      const now = (asked.turn - this.before) / dt;
      this.speed += (now - this.speed) * (1 - Math.exp(-dt * 20));
      this.before = asked.turn;
      this.from = shot.turn;
    } else if (Math.abs(shot.turn - this.from) > ANOTHER) {
      // Without motion the camera cuts in the dark, and this goes with it.
      const stays = this.reducedMotion ? 0 : Math.exp(-dt * RETURN);
      asked.turn *= stays;
      asked.height *= stays;
      this.speed = 0;
    } else if (!this.reducedMotion) {
      asked.turn += this.speed * dt;
      this.speed *= Math.exp(-dt * FRICTION);
    }

    if (around) {
      // The way back is never longer than half a circle.
      const circles = Math.round(asked.turn / 360) * 360;
      asked.turn -= circles;
      this.before -= circles;
      this.turn -= circles;
    }
    const [left, right] = [FARTHEST + shot.turn, FARTHEST - shot.turn];
    const [down, up] = [shot.height - lowest, highest - shot.height];
    if (!around) asked.turn = clamp(asked.turn, -reach(left), reach(right));
    asked.height = clamp(asked.height, -reach(down), reach(up));
    const side = asked.turn < 0 ? left : right;
    const level = asked.height < 0 ? down : up;
    const ease = this.reducedMotion ? 1 : 1 - Math.exp(-dt * FOLLOW);
    this.turn += ((around ? asked.turn : resist(asked.turn, side)) - this.turn) * ease;
    this.height += (resist(asked.height, level) - this.height) * ease;
  }
}
