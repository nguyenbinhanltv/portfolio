/**
 * What happens when a part of a system fails, part by part: what catches it, and how much work is lost. The
 * numbers come from the simulation that runs in the hall, so a click on a row shows what the row says.
 */
import { SEEN_FALLING, STANDARD } from "../app/scene";
import { several, Story } from "../app/story";
import {
  advance,
  canLose,
  createWorld,
  failOver,
  hasStandby,
  loseOne,
  STEP,
  toggleOutage,
} from "../sim/engine";
import { keeperOf } from "../sim/twin";
import type { Break, SystemDef } from "./types";

export interface Loss {
  breaks: Break;
  /** The part, and how much of it falls if there are several of it. */
  part: string;
  caught: string;
  /** Percent of the work that failed from the start of the outage until all was well again. */
  lost: number;
}

/** Every number is for this load, with autoscaling and without a rate limit. */
export const LOAD = STANDARD.load;
/** Seconds until a system is used to its load, and after which every outage is over. */
const [SETTLES, OVER] = [20, 60];
/** Percent below which nobody would speak of work that is lost, and from which on it hurts. */
export const [HARDLY, HURTS] = [1, 10];

function lose(def: SystemDef, [way, id]: Break): Loss {
  const controls = { load: LOAD, autoscale: true, limit: false };
  const world = createWorld(def);
  advance(world, controls, SETTLES);
  const { label } = def.nodes.find((n) => n.id === id)!;
  const { instances } = world.nodes[id]!;
  const queue = keeperOf(world, id);

  const story = new Story(world, controls, "Click");
  story.stage([way, id]);
  if (way === "one") loseOne(world, id);
  else toggleOutage(world, id);
  let lost: number | undefined;
  for (let at = 0; at < OVER && lost === undefined; at += STEP) {
    if (way === "standby" && at >= SEEN_FALLING) failOver(world, id);
    advance(world, controls, STEP);
    if (story.step(controls, STEP)?.phase === "over") lost = story.lost;
  }
  if (lost === undefined) throw new Error(`${def.slug}: the outage of ${label} does not end`);

  const its = several(label) ? "Their" : "Its";
  const all = instances === 2 ? "both" : `all ${instances}`;
  return {
    breaks: [way, id],
    part: instances === 1 ? label : `${label}, ${way === "one" ? `one of ${instances}` : all}`,
    caught:
      way === "one"
        ? "Another instance"
        : way === "standby"
          ? `${its} standby`
          : queue
            ? // What visitors send past the queue is lost.
              lost < HARDLY
              ? `${its} queue`
              : "Partly a queue"
            : lost < HARDLY
              ? "A short wait"
              : "Nothing",
    lost: lost < 0.1 ? 0 : Math.max(HARDLY / 2, Math.round(lost)),
  };
}

/** One row for everything that can fail, and two for a service with several instances. */
export function lossesOf(def: SystemDef): Loss[] {
  return def.nodes.flatMap(({ id, kind }) => {
    if (kind === "client" || kind === "device" || kind === "queue") return [];
    const world = createWorld(def);
    advance(world, { load: LOAD, autoscale: true, limit: false }, SETTLES);
    const ways: Break[] = [];
    if (canLose(world, id)) ways.push(["one", id]);
    toggleOutage(world, id);
    ways.push([hasStandby(world, id) ? "standby" : "all", id]);
    return ways.map((way) => lose(def, way));
  });
}
