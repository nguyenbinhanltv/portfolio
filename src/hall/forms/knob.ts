/** The one thing a visitor can turn on a form. */
export interface Knob {
  label: string;
  /** What each position says, from left to right. */
  stops: readonly string[];
  /** The stop it stands at until someone takes it. The last one, if nothing else is said. */
  rest?: number;
  /** Seconds for one round. The form then moves by itself until someone takes the knob. */
  plays?: number;
}

/** Where a form starts: at the first frame, at its finest, or where it says. */
export const restOf = (knob: Knob | undefined) =>
  !knob || knob.plays ? 0 : (knob.rest ?? knob.stops.length - 1) / (knob.stops.length - 1);

/** Moves the knob of one form, 0 to 1. `held` is the stop a visitor chose. */
export function turn(
  now: number,
  knob: Knob | undefined,
  held: number | undefined,
  dt: number,
): number {
  if (!knob) return 0;
  if (knob.plays) {
    if (held === undefined) return (now + dt / knob.plays) % 1;
    // A loop has no ends: from the last frame to the first is one step.
    const way = ((held / knob.stops.length - now + 1.5) % 1) - 0.5;
    return (now + way * (1 - Math.exp(-dt * 14)) + 1) % 1;
  }
  const goal = held === undefined ? restOf(knob) : held / (knob.stops.length - 1);
  return now + (goal - now) * (1 - Math.exp(-dt * 5));
}

/** The stop that a place between 0 and 1 belongs to. */
export const stopAt = (now: number, { stops, plays }: Knob) =>
  plays ? Math.round(now * stops.length) % stops.length : Math.round(now * (stops.length - 1));
