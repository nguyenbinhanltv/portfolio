import type { World } from "../sim/engine";
import type { Pose } from "./shots";

/**
 * The first shot for a visitor whose address tells of an outage. The camera starts close to the
 * service it is about, sees it fall, and backs off until the whole system is in the picture.
 */

/** How much more than the shape is in the picture, against looking into it. */
export const SPACE = 1.75;
/** Seconds that the camera stays after the fall began. Most of the way down takes one. */
const STAYS = 0.7;
/** Seconds to back off. The spring of the camera adds about half a second. */
const BACKS_OFF = 3.4;
/** Seconds until the other services are far enough away for their names. */
const NAMES_WAIT = 2.2;
/**
 * Seconds for the eye to follow the shape down, how much of the way it goes, and the most in metres:
 * looking down further, the shapes in front would stand in the way.
 */
const DROPS = 0.9;
const FOLLOWS = 0.45;
const DEEPEST = 1.15;

const KEYS = ["turn", "height", "back", "look", "fov", "shift", "lift", "pan"] as const;
const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

/** `seconds` since the service fell, below 0 while it still stands. */
export function arriveAt(close: Pose, whole: Pose, seconds: number): Pose {
  const way = smooth((seconds - STAYS) / BACKS_OFF);
  const pose = { ...close };
  for (const k of KEYS) pose[k] += (whole[k] - close[k]) * way;
  const down = Math.min(DEEPEST, close.look * FOLLOWS);
  pose.look -= down * smooth(seconds / DROPS) * (1 - way);
  return pose;
}

export const arrived = (seconds: number) => seconds > STAYS + BACKS_OFF;

/**
 * One outage can bring on another one: a store that answers for the service runs hot. The camera swings
 * over to it on its way out, waits until it is decided, and only then shows the whole system.
 */

/** Its neighbours stay in the picture: the way the answers take is part of the story. */
export const SPACE_NEXT = 2.35;
/** Strain from which on it is worth a look. Below, it often cools down by itself. */
const TROUBLE = 0.25;
/** Seconds to swing over. The store gives way about two seconds after the camera sets off. */
const SWINGS = 1.5;
/** Seconds to stay after it fell, or after it was saved. */
const LINGERS = 1.3;

/** The second trouble: which one, since when the camera is on its way, and since when it is over. */
export interface Next {
  id: string;
  seconds: number;
  over: number;
}

/** The store that is about to give way, if there is one besides the service this began with. */
export function troubled(world: World, first: string): string | undefined {
  return world.def.nodes.find((n) => n.id !== first && world.nodes[n.id]!.strain > TROUBLE)?.id;
}

/** It counts as over once the store lies down, or has nothing to bear any more. */
export function follow(next: Next, world: World, dt: number): void {
  next.seconds += dt;
  const { strain, down } = world.nodes[next.id]!;
  if (next.over > 0 || down > 0 || strain === 0) next.over += dt;
}

/** The one whose name alone is in the picture. The others stand too close, or behind the title. */
export function subjectOf(first: string, seconds: number, next?: Next): string | undefined {
  if (!next || next.seconds < SWINGS / 3) return seconds < NAMES_WAIT ? first : undefined;
  return next.over < LINGERS + NAMES_WAIT ? next.id : undefined;
}

/** What the lens is on. Nothing in particular any more once the camera backs off. */
export function focusOf(first: string, seconds: number, next?: Next): string | undefined {
  // It leaves the first one together with the camera.
  if (next && next.seconds > SWINGS / 3) return next.over < LINGERS ? next.id : undefined;
  return next || seconds < STAYS ? first : undefined;
}

/** `from` is where the camera would be without it. */
export function swingTo(from: Pose, close: Pose, whole: Pose, next: Next): Pose {
  const over = smooth(next.seconds / SWINGS);
  const out = smooth((next.over - LINGERS) / BACKS_OFF);
  const pose = { ...from };
  for (const k of KEYS) {
    const near = from[k] + (close[k] - from[k]) * over;
    pose[k] = near + (whole[k] - near) * out;
  }
  return pose;
}

export const settled = (next: Next) => next.over > LINGERS + BACKS_OFF;
