import { describe, expect, it } from "vitest";
import { find } from "../app/find";
import { nameOf } from "../app/scene";
import { hurts } from "../app/trial";
import { placesOf } from "./places";
import { problemPlaces, problems } from "./problems";
import { systems } from "./systems";

const words = (text: string) => (text.toLowerCase().match(/[a-z0-9]+/g) ?? []) as string[];
/** Words that only hold a sentence together. */
const SMALL = new Set("a an and the they them in on of to from so do not one own".split(" "));

describe("the problems", () => {
  it("lead to a step or to the drill of their project", () => {
    for (const { to, system } of problems) {
      const [page, hash] = to.split("#") as [string, string];
      expect(page).toBe(`work/${system.slug}/`);
      const steps = system.steps.map(({ name }) => nameOf(name));
      if (!steps.includes(hash)) expect(hash).toMatch(/^load=\d+(&down=[a-z-]+)?$/);
    }
    expect(new Set(problems.map(({ to }) => to)).size).toBe(problems.length);
  });

  it("are solved with nothing that the project does not say there", () => {
    for (const { solved, source, problem } of problems) {
      const said = new Set(words(source.join(" ")));
      const missing = words(solved).filter((w) => !SMALL.has(w) && !said.has(w));
      expect(missing, problem).toEqual([]);
    }
  });

  it("come from every project, and light parts that it has", () => {
    expect(new Set(problems.map(({ system }) => system.slug)).size).toBe(systems.length);
    for (const { nodes, system } of problems)
      for (const id of nodes) expect(system.nodes.map((n) => n.id)).toContain(id);
  });

  it("can be tried where the simulation tells a clear difference", () => {
    const trials = problems.flatMap(({ trial, problem }) => (trial ? [{ problem, ...trial }] : []));
    expect(trials.length).toBeGreaterThanOrEqual(4);
    for (const { problem, measure, sides } of trials) {
      const [without, that] = sides;
      expect([without!.way, that!.way], problem).toEqual(["without", "with"]);
      expect(hurts(without!.value, measure) && !hurts(that!.value, measure), problem).toBe(true);
      if (measure === "fails") {
        expect(without!.value, problem).toBeGreaterThan(20);
        expect(that!.value, problem).toBeLessThan(0.5);
      } else expect(without!.value / that!.value, problem).toBeGreaterThan(5);
    }
  });

  it("change one thing only between the two ways, and name a part that the system has", () => {
    for (const { trial, system } of problems) {
      if (!trial) continue;
      const [without, that] = trial.sides.map(({ scene }) => scene);
      expect([...that!.bypass, that!.autoscale]).toEqual([true]);
      expect(without!.bypass.length + Number(!without!.autoscale)).toBe(1);
      expect({ ...without, bypass: [], autoscale: true }).toEqual(that);
      const names = system.nodes.map(({ label }) => nameOf(label));
      for (const name of [...without!.bypass, ...without!.down]) expect(names).toContain(name);
      const work = system.work.replace(/s$/, "");
      expect(trial.about.toLowerCase()).toMatch(new RegExp(`${work}|answer`));
    }
  });

  it("say the load that is set, and keep their words short", () => {
    for (const { trial } of problems)
      for (const { scene, says, name } of trial?.sides ?? []) {
        const load = /(\d+)× load/.exec(trial!.about)?.[1];
        expect(scene.load).toBe(Number(load ?? 2));
        expect(says.length).toBeLessThanOrEqual(80);
        expect(name.split(" ").length).toBeLessThanOrEqual(3);
      }
  });

  it("have addresses of their own", () => {
    expect(new Set(problems.map(({ id }) => id)).size).toBe(problems.length);
    for (const { id } of problems) expect(id).toMatch(/^[a-z-]+$/);
  });

  it("are short enough to read at a glance", () => {
    for (const { problem, solved } of problems) {
      expect(problem.length).toBeLessThanOrEqual(22);
      expect(solved.length).toBeLessThanOrEqual(80);
    }
  });

  it("are found in the search, by their name and in other words", () => {
    const all = [...placesOf([], []).flatMap((g) => g.places), ...problemPlaces];
    const first = (typed: string) => find(all, typed).found[0]?.place.to;
    expect(first("double booking")).toBe("work/dashcam/#a-lock-on-every-slot");
    expect(first("outage")).toMatch(/^work\/pinbus\/#load/);
    expect(first("slow export")).toBe("work/warranty/#heavy-work-leaves-the-request");
  });
});
