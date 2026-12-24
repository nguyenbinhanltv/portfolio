/** What all projects were built with, for the list of the work: who used it, and for what. */
import { nameOf } from "../app/scene";
import { toolOf } from "./compare";
import { systems } from "./systems";
import { toolsOf } from "./tools";

/** In one project: the parts that light up, a sentence, and the name that the sentence has for it. */
export type Use = [nodes: string, line: string, said: string];
export interface Used {
  id: string;
  name: string;
  /** By the name of the project. */
  by: Record<string, Use>;
}

/** The name inside of the sentence. "self-hosted Kubernetes" is only "Kubernetes" there. */
const saidIn = (line: string, name: string) =>
  [`AWS ${name}`, name].find((said) => line.includes(said)) ?? name.split(" ").at(-1)!;

const found = new Map<string, Used>();
for (const system of systems)
  for (const { name: written, nodes, line } of toolsOf(system)) {
    const { name } = toolOf(written);
    const used = found.get(name) ?? { id: nameOf(name), name, by: {} };
    used.by[system.slug] = [nodes.join(" "), line, saidIn(line, written)];
    found.set(name, used);
  }

/** What stands in the most projects comes first. */
export const stack: Used[] = [...found.values()].sort(
  (a, b) => Object.keys(b.by).length - Object.keys(a.by).length,
);
/** So many are always in view. The others were used in one project each. */
export const COMMON = stack.filter(({ by }) => Object.keys(by).length > 1).length;
