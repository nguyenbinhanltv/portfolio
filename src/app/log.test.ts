import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import type { Break } from "../content/types";
import { advance, createWorld, failOver, loseOne, STEP, toggleOutage } from "../sim/engine";
import { lostIn, lostWithout, reportOf } from "./incident";
import { DOWN, linesOf, Log } from "./log";
import { SEEN_FALLING, STANDARD } from "./scene";
import { Story } from "./story";

const controls = (load: number) => ({ load, autoscale: true, limit: false });

/** Breaks a system and waits until its report is written. */
function happen(slug: string, [way, id]: Break, load = STANDARD.load, stop = Infinity) {
  const world = createWorld(systems.find((s) => s.slug === slug)!);
  const log = new Log(world);
  const story = new Story(world, controls(load), "Click");
  const run = (seconds: number, done = () => false) => {
    for (let t = 0; t < seconds && !done(); t += STEP) {
      advance(world, controls(load), STEP);
      log.record(controls(load), STEP);
      const news = story.step(controls(load), STEP);
      if (news?.phase === "over") told ??= { text: news.text, lost: story.lost };
    }
  };
  let told: { text: string; lost: number } | undefined;
  run(20);
  expect(log.outage).toBeUndefined();
  told = undefined;
  story.stage([way, id]);
  if (way === "one") loseOne(world, id);
  else toggleOutage(world, id);
  if (way === "standby") {
    run(SEEN_FALLING);
    failOver(world, id);
  }
  run(Math.min(stop, 60), () => log.outage?.ended !== undefined);
  if (stop === Infinity) run(5);
  return { world, log, outage: log.outage!, told: () => told };
}
const every = systems.flatMap(({ slug, breaks }) => breaks.map((b) => [slug, ...b] as const));

describe("the report of an outage", () => {
  it.each(every)("says the same as the words over the controls: %s, %s of %s", (slug, way, id) => {
    const { outage, told } = happen(slug, [way, id]);
    const report = reportOf(outage);
    expect(report.over).toBe(true);
    expect(told()!.text.replace(" meanwhile", "")).toContain(report.effect);
    expect(Math.abs(lostIn(outage) - told()!.lost)).toBeLessThan(1);
    expect(report.events[0]!.at).toBeCloseTo(0, 1);
    expect(report.events.at(-1)!.text).toBe("Back to normal.");
    expect(report.verdict).toBeDefined();
    expect(report.next).toBeDefined();
    console.log(slug, way, id, JSON.stringify(report, null, 1));
  });

  it.each([4, 8])("counts what the words count, also at %s times the load", (load) => {
    for (const { slug, breaks } of systems)
      for (const broken of breaks) {
        const { outage, told } = happen(slug, broken, load);
        const [report, words] = [reportOf(outage).effect, told()!.text.replace(" meanwhile", "")];
        const share = (text: string) => Number(/(\d+)%/.exec(text)?.[1] ?? 0);
        expect(Math.abs(share(report) - share(words)), `${slug} ${broken}: ${report}`).toBeLessThan(
          2,
        );
      }
  });

  it("knows what the queue was good for", () => {
    const { outage } = happen("warranty", ["all", "work"]);
    expect(outage.keeper).toBe("bull");
    expect(lostIn(outage)).toBeLessThan(0.1);
    expect(lostWithout(outage, "bull")).toBeGreaterThan(20);
    expect(reportOf(outage).verdict!.text).toContain("Without it");
  });

  it("offers the standby to whoever let the store lie there", () => {
    const report = reportOf(happen("warranty", ["all", "pg"]).outage);
    expect(report.remedy).toBe("PostgreSQL");
    expect(report.verdict!.held).toBe(false);
    expect(report.facts[1]!.bad).toBe(true);
  });

  it("is written while it goes on", () => {
    const { outage } = happen("warranty", ["all", "work"], 2, 4);
    const report = reportOf(outage);
    expect(outage.ended).toBeUndefined();
    expect(report.over).toBe(false);
    expect(report.what).toBe("Workers are down.");
    expect(report.effect).toBe("No claim has failed so far.");
    expect(report.next).toBeUndefined();
  });
});

describe("the lines beside the numbers", () => {
  it("show the last twenty seconds, and in red when something was down", () => {
    const { log } = happen("warranty", ["all", "work"], 2, 5);
    const lines = linesOf(log);
    expect(lines).toHaveLength(4);
    for (const [line, down] of lines) {
      const xs = [...line.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) =>
        m.slice(1).map(Number),
      );
      expect(xs.at(-1)![0]).toBeGreaterThan(98);
      expect(Math.min(...xs.map(([x]) => x!))).toBeGreaterThan(-5);
      expect(xs.every(([, y]) => y! >= 0 && y! <= 20)).toBe(true);
      expect(down).not.toBe("");
    }
    expect(log.moments.at(-1)!.states.some((s) => s >= DOWN)).toBe(true);
    expect(log.moments.length).toBeLessThan(100);
  });

  it("stay flat, without red, while all is well", () => {
    const world = createWorld(systems[0]!);
    const log = new Log(world);
    for (let t = 0; t < 30; t += STEP) {
      advance(world, controls(2), STEP);
      log.record(controls(2), STEP);
    }
    expect(linesOf(log).every(([, down]) => down === "")).toBe(true);
    expect(log.outage).toBeUndefined();
  });
});
