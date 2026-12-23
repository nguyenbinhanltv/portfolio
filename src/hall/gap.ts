import { type NodeState, REPLACE_SECONDS, WARM } from "../sim/engine";

/**
 * One instance of a stack is lost: its layer falls into the basin, the others stay where they are, and
 * thin lines keep its place until a new one has climbed into it. All of it follows from the seconds that
 * are left, so in a replay it runs both ways and stands still with everything else.
 */
export interface Gap {
  /** How far it has fallen, 0 to 1. It is 0 again once the new one works. */
  fall: number;
  /** How far the new one has climbed out of the water. */
  climb: number;
  /** How many of its calls have turned to the others. */
  shift: number;
  /** How much of its outline is to be seen, and the share of it that is drawn out. */
  seen: number;
  drawn: number;
}

/** Seconds of the climb, and seconds in which the calls turn away. */
const CLIMB = 2.1;
const TURN = 0.5;
/** Calls run on into the empty place for this many seconds, until somebody has noticed. */
const BLIND = 0.35;

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

const NONE: Gap = { fall: 0, climb: 0, shift: 0, seen: 0, drawn: 0 };

/** `still`: nothing flies. The new one is just there again. */
export function gapOf({ hurt }: Pick<NodeState, "hurt">, still = false): Gap {
  if (hurt <= 0) return NONE;
  const since = REPLACE_SECONDS - hurt;
  const back = smooth(hurt / WARM);
  const climb = still ? 0 : Math.min(1, Math.max(0, 1 - (hurt - WARM) / CLIMB));
  const fall = 1 - Math.exp(-3 * since);
  return {
    fall: Math.min(fall, back),
    climb,
    shift: Math.min(smooth((since - BLIND) / TURN), back),
    seen: smooth((fall - 0.15) / 0.45) * (still ? back : 1 - smooth((climb - 0.7) / 0.3)),
    drawn: Math.min(1, since / (REPLACE_SECONDS - WARM - CLIMB * 0.35)),
  };
}
