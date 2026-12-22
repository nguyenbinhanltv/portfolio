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
export const NAMES_WAIT = 2.2;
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
