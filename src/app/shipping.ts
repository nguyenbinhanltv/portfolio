/** What happens to a version between the script and the players, second by second. The page only shows it. */
import { CHECKS, END, HALF, LIES, NUMBERS, START, THEIRS } from "../hall/forms/stops";

/** Seconds until the box moves, from one check to the next, that a check takes, and through the air. */
const [WAIT, WALK, CHECK, FLY] = [0.35, 0.5, 0.75, 0.8];
/** The same from check to check when nobody looks. */
const RUN = 0.26;
/** Seconds in which a gate falls or rises, and in which the players look up. */
const [FALL, JOY] = [0.14, 0.7];
/** How high the box flies over the straight way, and how high the players jump. */
const [ARC, JUMP] = [0.35, 0.16];

/** The version on the belt: the check that its fault fails, if it has one, and whether anybody looks. */
export interface Shipment {
  fault?: number | undefined;
  skip?: boolean | undefined;
}
export type Outcome = "passed" | "stopped" | "leaked";

const soft = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};
/** A box waits in front of the gate, which hangs at the far end of a check. */
const seat = (i: number) => CHECKS[i]! + HALF - 0.23;
/** When the box is at a check, and when it leaves again. */
const arrives = (i: number, skip?: boolean) =>
  WAIT + (skip ? (i + 1) * RUN : (i + 1) * WALK + i * CHECK);
const leaves = (i: number, skip?: boolean) => arrives(i, skip) + (skip ? 0 : CHECK);

export const outcomeOf = ({ fault, skip }: Shipment): Outcome =>
  fault === undefined ? "passed" : skip ? "leaked" : "stopped";

/** Seconds until it is decided. */
export function lasts({ fault, skip }: Shipment): number {
  if (fault !== undefined && !skip) return leaves(fault);
  return leaves(CHECKS.length - 1, skip) + WALK + FLY;
}

/** The check that looks at the box now, if any. */
export function checking(t: number, { fault, skip }: Shipment): number | undefined {
  if (skip) return undefined;
  const last = fault ?? CHECKS.length - 1;
  for (let i = 0; i <= last; i++) if (t >= arrives(i) - WALK / 2 && t < leaves(i)) return i;
  return undefined;
}

/** Everything that the shader needs, see SHIP_GLSL. */
export function shipped(
  t: number,
  shipment: Shipment,
  out: Float32Array = new Float32Array(NUMBERS),
): Float32Array {
  const { fault, skip } = shipment;
  const bad = fault !== undefined;
  const end = lasts(shipment);
  const stopped = outcomeOf(shipment) === "stopped";
  const last = stopped ? fault! : CHECKS.length - 1;
  // Along the belt, from seat to seat.
  let [x, y, tilt] = [START as number, LIES, 0];
  for (let i = 0; i <= last; i++) {
    const from = i ? seat(i - 1) : START;
    const starts = i ? leaves(i - 1, skip) : WAIT;
    if (t >= starts) x = from + (seat(i) - from) * soft((t - starts) / (arrives(i, skip) - starts));
  }
  if (!stopped) {
    const off = leaves(last, skip);
    if (t > off) x = seat(last) + (END - 0.1 - seat(last)) * soft((t - off) / WALK);
    // From the end of the belt to the players.
    const s = soft((t - off - WALK) / FLY);
    if (s > 0) {
      x += (THEIRS[0] - x) * s;
      y += (THEIRS[1] - y) * s + ARC * 4 * s * (1 - s);
      tilt = -Math.PI * 2 * s;
    }
  } else if (t > end) {
    // It bumps against the gate.
    const since = t - end;
    tilt = 0.16 * Math.exp(-since * 5) * Math.sin(since * 26);
  }
  out.set([x, y, tilt, bad ? 1 : 0]);
  for (let i = 0; i < CHECKS.length; i++) {
    const [comes, goes] = [arrives(i, skip) - WALK / 2, leaves(i, skip)];
    const no = stopped && i === fault;
    // Down while it looks. Up again once it is content, so nobody who skips it sees it move.
    const down = skip
      ? 0
      : soft((t - comes) / FALL) * (no ? 1 : 1 - soft((t - goes + FALL) / FALL));
    const seen = skip || i > last ? 0 : t > goes ? 1 : t > comes ? 0.5 + 0.5 * Math.sin(t * 22) : 0;
    out[4 + i] = i > last ? 0 : down;
    out[8 + i] = no && t >= goes ? -1 : seen;
  }
  const there = stopped ? 0 : soft((t - end + 0.2) / 0.2);
  const joy = Math.min(1, Math.max(0, (t - end) / JOY));
  // The old version makes room, and the new one takes its place.
  out.set(
    [1 - there, stopped || bad ? 0 : JUMP * 4 * joy * (1 - joy), bad && there >= 1 ? 1 : 0, 1],
    12,
  );
  return out;
}

/** Before anything was sent: a version waits on the belt. */
export const waiting = (): Float32Array => shipped(0, {});
