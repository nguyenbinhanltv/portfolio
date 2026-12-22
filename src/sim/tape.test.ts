import { describe, expect, it } from "vitest";
import { findSystem } from "../content/systems";
import { advance, createWorld, nextConnection, OUTAGE_SECONDS, step, toggleOutage } from "./engine";
import { paceAt, Replay } from "./replay";
import { Bookmark, LEAD, SETTLED, Tape, type Settings } from "./tape";

const usual: Settings = { load: 6, autoscale: true, limit: false };

function setUp(slug = "warranty") {
  const world = createWorld(findSystem(slug));
  const tape = new Tape(world);
  const run = (seconds: number, now = usual) => {
    for (let t = 0; t < seconds; t += 1 / 60) {
      step(world, now);
      tape.record(1 / 60, now);
    }
  };
  return { world, tape, run };
}
const copy = <T>(value: T): T => structuredClone(value);

describe("the tape", () => {
  it("keeps every number of the simulation", () => {
    const { world, run } = setUp();
    run(3);
    nextConnection(world, "bull");
    toggleOutage(world, "work");
    run(2, { ...usual, limit: true });
    const before = copy({ ...world, def: 0 });
    const bookmark = new Bookmark(world, { load: 6.5, autoscale: false, limit: true });
    nextConnection(world, "bull");
    nextConnection(world, "bull");
    advance(world, { load: 2, autoscale: true }, 1);
    expect({ ...world, def: 0 }).not.toEqual(before);
    expect(bookmark.restore()).toEqual({ load: 6.5, autoscale: false, limit: true });
    expect({ ...world, def: 0 }).toEqual(before);
  });

  it("offers an outage once all has been well for a while", () => {
    const { world, tape, run } = setUp();
    run(8);
    toggleOutage(world, "work");
    run(OUTAGE_SECONDS + SETTLED - 0.3);
    expect(tape.incident).toBeUndefined();
    run(0.6);
    const { falls, returns, seconds } = tape.incident!;
    expect(falls.map((f) => f.id)).toEqual(["work"]);
    expect(falls[0]!.at).toBeCloseTo(LEAD, 0);
    expect(returns[0]! - falls[0]!.at).toBeCloseTo(OUTAGE_SECONDS, 0);
    expect(seconds).toBeCloseTo(LEAD + OUTAGE_SECONDS + SETTLED, 0);
    // Any moment of it is a sound world, with the service down in the middle.
    expect(tape.incident!.show(0.5, world)).toEqual(usual);
    expect(world.nodes.work!.down).toBe(0);
    tape.incident!.show(LEAD + 2, world);
    expect(world.nodes.work!.down).toBeCloseTo(OUTAGE_SECONDS - 2, 0);
    expect(world.nodes.api!.instances).toBeGreaterThan(0);
  });

  it("keeps a storm of calls together, with every fall in it", () => {
    const { world, tape, run } = setUp();
    nextConnection(world, "bull");
    run(4);
    toggleOutage(world, "work");
    run(35);
    expect(tape.incident!.falls.length).toBeGreaterThan(1);
  });

  it("does not offer what fell before anybody looked", () => {
    const world = createWorld(findSystem("warranty"));
    for (const n of Object.values(world.nodes)) n.down = 1;
    const tape = new Tape(world);
    for (let t = 0; t < 8; t += 1 / 60) {
      step(world, usual);
      tape.record(1 / 60, usual);
    }
    expect(tape.incident).toBeUndefined();
  });

  it("forgets how an endless outage began, and never grows", () => {
    const { world, tape, run } = setUp();
    toggleOutage(world, "work");
    world.nodes.work!.down = 60;
    run(60 + SETTLED + 1);
    expect(tape.incident).toBeUndefined();
  });
});

describe("the replay", () => {
  const outage = () => {
    const all = setUp();
    all.run(5);
    toggleOutage(all.world, "work");
    all.run(OUTAGE_SECONDS + SETTLED + 6);
    return all;
  };

  it("runs back, shows the fall slowly, and returns to the present", () => {
    const { world, tape } = outage();
    const now = copy({ ...world, def: 0 });
    const replay = new Replay(tape.incident!, world, usual);
    const fell: string[] = [];
    let [lowest, slowest, took, waiting] = [1, 1, 0, 0];
    while (!replay.over && took < 60) {
      replay.step(1 / 60, (id) => fell.push(id));
      took += 1 / 60;
      lowest = Math.min(lowest, replay.tempo);
      if (fell.length && slowest > 0.5) slowest = replay.tempo;
      if (world.nodes.work!.down > 0) waiting = Math.max(waiting, world.nodes.bull!.queued);
    }
    expect(fell).toEqual(["work"]);
    expect(lowest).toBeLessThan(-2);
    expect(slowest).toBeLessThan(0.5);
    expect(waiting).toBeGreaterThan(1);
    // Long enough to see, short enough to stay.
    expect(took).toBeGreaterThan(8);
    expect(took).toBeLessThan(16);
    expect(replay.end()).toEqual(usual);
    expect({ ...world, def: 0 }).toEqual(now);
  });

  it("can be left at any moment", () => {
    const { world, tape } = outage();
    const now = copy({ ...world, def: 0 });
    const replay = new Replay(tape.incident!, world, usual);
    for (let t = 0; t < 4; t += 1 / 60) replay.step(1 / 60, () => {});
    expect({ ...world, def: 0 }).not.toEqual(now);
    replay.end();
    expect({ ...world, def: 0 }).toEqual(now);
  });

  it("hurries through the wait", () => {
    const { tape } = outage();
    const { falls, returns } = tape.incident!;
    expect(paceAt(tape.incident!, falls[0]!.at + 4)).toBeGreaterThan(1.5);
    expect(paceAt(tape.incident!, returns[0]! + 0.5)).toBeLessThan(1);
  });
});
