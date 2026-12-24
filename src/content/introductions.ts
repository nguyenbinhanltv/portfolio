import { several } from "../app/story";
import { diagrams } from "./diagram";
import { lossesOf } from "./losses";
import type { NodeKind, SystemDef } from "./types";

/**
 * What a part of a system says about itself when somebody points at it: what it is made with, if the diagram
 * knows that, what happens when it fails, and what a press does, or holding it. The second comes from the same simulation as
 * the table on the page of the project.
 */
export type Introduction = [made: string, safe: string, press: string];

const CAUGHT: [caught: RegExp, then: (its: string) => string][] = [
  [/^Another instance$/, () => "another takes over"],
  [/standby$/, (its) => `${its} standby takes over`],
  [/queue$/, () => "work waits in the queue"],
  [/^A short wait$/, (its) => `calls wait until ${its === "their" ? "they are" : "it is"} back`],
];

const PRESS: Partial<Record<NodeKind, string>> = {
  client: "ride along, hold for a crowd",
  device: "ride along, hold for a crowd",
  queue: "go without it, hold to look in",
};

/** The diagram has no word for these two, and they do nothing else that could be told. From tools.ts. */
const ALSO: Record<string, string> = { book: "React, Angular", cab: "Telemetry over 4G" };

export function introductionsOf(def: SystemDef): Record<string, Introduction> {
  const losses = lossesOf(def);
  return Object.fromEntries(
    def.nodes.map(({ id, kind, label }): [string, Introduction] => {
      const made = diagrams[def.slug]!.with[id] ?? ALSO[id] ?? "";
      const press = PRESS[kind] ?? "break it, hold to look in";
      if (kind === "client" || kind === "device") return [id, [made, "", press]];
      if (kind === "queue") return [id, [made, "Keeps work safe while others are away.", press]];
      // A service with several instances mostly loses one of them, and that comes first in the table.
      const { breaks, caught } = losses.find((l) => l.breaks[1] === id)!;
      const many = several(label);
      const then = CAUGHT.find(([by]) => by.test(caught));
      if (!then) throw new Error(`${def.slug}: nothing to say about ${label}, "${caught}"`);
      const falls = breaks[0] === "one" ? "one fails" : many ? "they fail" : "it fails";
      return [id, [made, `If ${falls}, ${then[1](many ? "their" : "its")}.`, press]];
    }),
  );
}
