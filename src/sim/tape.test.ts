import { describe, expect, it } from "vitest";
import { findSystem } from "../content/systems";
import {
  advance,
  createWorld,
  failOver,
  nextConnection,
  OUTAGE_SECONDS,
  step,
  toggleOutage,
  TRANSIT,
} from "./engine";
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

  it("shows a repair behind a standby to its end", () => {
    const { world, tape, run } = setUp();
    const busy = { ...usual, load: 9 };
    run(10, busy);
    toggleOutage(world, "pg");
    run(1, busy);
    failOver(world, "pg");
    run(6, busy);
    // All is up, but the first copy is not back yet.
    expect(world.nodes.pg).toMatchObject({ down: 0 });
    expect(tape.incident).toBeUndefined();
    run(2.5, busy);
    const { seconds } = tape.incident!;
    tape.incident!.show(LEAD + 4, world);
    expect(world.nodes.pg!.lag).toBe(world.nodes.pg!.lost);
    tape.incident!.show(seconds, world);
    expect(world.nodes.pg).toMatchObject({ standby: 0, lost: 0 });
    expect(world.nodes.pg!.lag).toBeLessThan(TRANSIT * 4);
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
    expect(returns[0]!.at - falls[0]!.at).toBeCloseTo(OUTAGE_SECONDS, 0);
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
    expect(paceAt(tape.incident!, returns[0]!.at + 0.5)).toBeLessThan(1);
  });

  it("knows how long a service has lain there, and how long it has been back", () => {
    const { incident } = outage().tape;
    const [fall, back] = [incident!.falls[0]!.at, incident!.returns[0]!.at];
    expect(incident!.fateOf("work", fall - 0.1)).toBeUndefined();
    expect(incident!.fateOf("api", back)).toBeUndefined();
    const down = incident!.fateOf("work", fall + 2)!;
    expect(down.lay).toBeCloseTo(2);
    expect(down.back).toBeLessThan(0);
    const after = incident!.fateOf("work", back + 1)!;
    expect(after.back).toBeCloseTo(1);
    expect(after.lay).toBeCloseTo(OUTAGE_SECONDS, 0);
  });

  describe("under a hand", () => {
    const start = () => {
      const { world, tape } = outage();
      const now = copy({ ...world, def: 0 });
      const replay = new Replay(tape.incident!, world, usual);
      const fell: string[] = [];
      const run = (seconds: number) => {
        for (let t = 0; t < seconds; t += 1 / 60) replay.step(1 / 60, (id) => fell.push(id));
      };
      return { world, replay, now, fell, run, fall: tape.incident!.falls[0]!.at };
    };

    it("goes where the hand points, and stands still there", () => {
      const { world, replay, run, fall, now } = start();
      run(0.5);
      replay.seek(fall + 1);
      run(2);
      expect(replay.at).toBeCloseTo(fall + 1);
      expect(Math.abs(replay.tempo)).toBeLessThan(0.01);
      expect(world.nodes.work!.down).toBeCloseTo(OUTAGE_SECONDS - 1, 0);
      run(30);
      expect(replay.at).toBeCloseTo(fall + 1);
      replay.end();
      expect({ ...world, def: 0 }).toEqual(now);
    });

    it("lets a service fall again whenever time passes that moment forward", () => {
      const { replay, fell, run, fall } = start();
      replay.seek(fall + 2);
      run(1);
      // It lay there when the hand came.
      expect(fell).toEqual([]);
      replay.seek(fall - 1);
      run(1);
      expect(fell).toEqual([]);
      replay.seek(fall + 1);
      run(1);
      expect(fell).toEqual(["work"]);
    });

    it("stands still for a hand on the hall, and runs on from there", () => {
      const { replay, fell, run, fall } = start();
      // Also while it is still on its way back to the beginning.
      run(0.5);
      replay.still = true;
      run(0.5);
      expect(Math.abs(replay.tempo)).toBeLessThan(0.01);
      const early = replay.at;
      run(5);
      expect(replay.at).toBeCloseTo(early, 2);
      replay.still = false;
      run(4.5);
      replay.still = true;
      run(1);
      const { at } = replay;
      expect(at).toBeGreaterThan(fall);
      run(60);
      expect(replay.at).toBeCloseTo(at, 2);
      expect([replay.held, replay.over]).toEqual([true, false]);
      expect(fell).toEqual(["work"]);
      replay.still = false;
      run(60);
      expect([replay.held, replay.over]).toEqual([false, true]);
    });

    it("runs on once the hand lets go, even after a short tap", () => {
      const { replay, run, fall } = start();
      replay.seek(fall + 3);
      replay.release();
      run(0.1);
      expect(replay.held).toBe(true);
      run(1);
      expect(replay.held).toBe(false);
      expect(replay.at).toBeGreaterThan(fall + 3);
      replay.seek(1e9);
      run(2);
      expect(replay.over).toBe(false);
      replay.release();
      run(0.5);
      expect(replay.over).toBe(true);
    });
  });
});
