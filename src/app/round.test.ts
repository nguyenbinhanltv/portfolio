import { describe, expect, it } from "vitest";
import { findSystem } from "../content/systems";
import {
  createWorld,
  failOver,
  hasStandby,
  loseOne,
  canLose,
  nextConnection,
  STEP,
  step,
  toggleOutage,
  type World,
} from "../sim/engine";
import { HITS, Round, RULES, SECONDS, verdict } from "./round";

/** The same as src/app/main.ts does on the page, without the hall. */
const fistsOn = (world: World) => ({
  strike: (id: string) =>
    canLose(world, id)
      ? loseOne(world, id)
      : hasStandby(world, id)
        ? failOver(world, id)
        : toggleOutage(world, id),
  cut: (id: string) => nextConnection(world, id),
});
const start = () => {
  const world = createWorld(findSystem("warranty"));
  return { world, round: new Round(world, fistsOn(world)) };
};
/** Plays one round with hits at these seconds. */
function play(...hits: [at: number, id: string][]) {
  const { world, round } = start();
  let next = 0;
  for (let t = 0; t < 60 && !round.over; t += STEP) {
    while (next < hits.length && hits[next]![0] <= t) round.hit(hits[next++]![1]);
    step(world, RULES);
    round.step(STEP);
  }
  return round;
}
const PARTS = ["api", "sock", "bull", "work", "pg", "s3"];

describe("the challenge", () => {
  it("starts with a system that copes with the load", () => {
    const { world, round } = start();
    for (let t = 0; t < 20; t += STEP) step(world, RULES);
    expect(world.success).toBeGreaterThan(0.999);
    expect(round.begun).toBe(false);
    expect(round.left).toBe(SECONDS);
  });

  it("does not run before the first hit", () => {
    const { round } = start();
    round.step(5);
    expect(round.left).toBe(SECONDS);
    expect(round.came).toBe(0);
  });

  it.each(PARTS)("loses hardly anything to a single hit on %s", (id) => {
    const { failed, came } = play([0, id]);
    expect(failed / came).toBeLessThan(0.06);
    expect(verdict({ failed, came })).toContain("One hit is not enough");
  });

  it("rewards two hits on what every claim needs", () => {
    expect(play([0, "api"], [1, "api"]).failed).toBeGreaterThan(400);
    // The second one has to come after the standby has taken over, and before the first copy is back.
    expect(play([0, "pg"], [3, "pg"]).failed).toBeGreaterThan(400);
  });

  it("shows what the queue is for", () => {
    const [kept, cut] = [
      play([0, "work"], [0.5, "work"]),
      play([0, "bull"], [1, "work"], [1.5, "work"]),
    ].map(({ failed }) => failed);
    expect(kept).toBeLessThan(1);
    expect(cut).toBeGreaterThan(300);
  });

  it("costs no hit to press what is down, what was cut, or the visitors", () => {
    const { world, round } = start();
    expect(round.hit("portal")).toBe(false);
    expect(round.hit("pg")).toBe(true);
    expect(round.hit("pg")).toBe(false);
    expect(round.hit("bull")).toBe(true);
    expect(round.hit("bull")).toBe(false);
    expect(round.hits).toBe(HITS - 2);
    expect(world.nodes.bull!.backoff).toBe(false);
  });

  it("ends soon when nothing is left to happen, and after 30 seconds at the latest", () => {
    const soon = play([0, "s3"], [0, "sock"], [0, "work"]);
    expect(soon.over).toBe(true);
    expect(soon.left).toBeGreaterThan(10);
    expect(play([0, "s3"]).left).toBe(0);
    expect(soon.hit("api")).toBe(false);
  });

  it("knows how far three hits go", () => {
    // The best that a long search has found, with the right timing: 663.
    const best = play([0, "pg"], [2.7, "pg"], [12, "pg"]);
    expect(verdict(best)).toContain("as far as 3 hits go");
    let seed = 7;
    const random = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
    for (let i = 0; i < 80; i++) {
      const hits = Array.from({ length: HITS }, (): [number, string] => [
        random(24) / 2,
        PARTS[random(6)]!,
      ]);
      hits.sort((a, b) => a[0] - b[0]);
      expect(play(...hits).failed).toBeLessThan(best.failed);
    }
  });
});

describe("the verdict", () => {
  const of = (failed: number, goal?: number) => verdict({ failed, came: 1800.4 }, goal);
  it("counts in whole claims", () => {
    expect(of(0.3)).toMatch(/^\*No claim\* failed\./);
    expect(of(482.6)).toBe("*483* of *1,800* claims failed. There is a way to do more.");
  });
  it("compares with what somebody else has done", () => {
    expect(of(482.6, 412)).toContain("You did more than *412*.");
    expect(of(300, 412)).toContain("*412* still stands.");
    expect(of(5, 412)).toContain("Try two on the same part.");
  });
});
