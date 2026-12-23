import { describe, expect, it } from "vitest";
import { findSystem, systems } from "../content/systems";
import { createWorld, step as run, toggleOutage } from "../sim/engine";
import { Tape } from "../sim/tape";
import { enough, Whirl, whirlAt } from "./whirl";

const DT = 1 / 60;
const settings = { load: 2, autoscale: true, limit: false };

/** Takes these down one after another, and follows the embers until everything is back. */
function outage(slug: string, ids: readonly string[]) {
  const world = createWorld(findSystem(slug));
  const whirl = new Whirl({ uWhirl: { value: 0 } });
  const tape = new Tape(world);
  const levels: number[] = [];
  let broken = 0;
  for (let i = 0; i < 60 * 24; i++) {
    const next = ids[(i - 60) / 30];
    if (next) toggleOutage(world, next);
    run(world, settings, DT);
    if (whirl.step(DT, world)) broken++;
    tape.record(DT, settings);
    levels.push(whirl.level);
  }
  return { levels, broken, most: Math.max(...levels), incident: tape.incident!, world };
}

describe("the embers of a system that lies on the water", () => {
  it("stay where they fell as long as most of it stands", () => {
    expect(outage("warranty", ["work", "pg"]).most).toBe(0);
  });

  it("drift together, and apart again when the first one leaves", () => {
    const { levels, most, broken } = outage("warranty", ["api", "work", "pg"]);
    expect(most).toBe(1);
    expect(levels.at(-1)).toBe(0);
    expect(broken).toBe(1);
    const jumps = levels.map((l, i) => Math.abs(l - (levels[i - 1] ?? 0)));
    expect(Math.max(...jumps)).toBeLessThan(0.03);
  });

  it("can be gathered in every system", () => {
    for (const { slug, nodes } of systems) {
      const all = nodes.filter((n) => n.kind === "service" || n.kind === "store");
      expect(enough(findSystem(slug))).toBeLessThanOrEqual(all.length);
    }
  });

  it("are at the same place when the outage is shown again", () => {
    const { incident, world, levels } = outage("warranty", ["api", "work", "pg"]);
    const again = new Whirl({ uWhirl: { value: 0 } });
    const live = levels.filter((l) => l > 0).length * DT;
    let shown = 0;
    // Backwards, because a hand may pull the time that way.
    for (let at = incident.seconds; at >= 0; at -= DT) {
      incident.show(at, world);
      again.step(DT, world, { incident, at });
      if (again.level > 0) shown += DT;
    }
    expect(shown).toBeGreaterThan(live - 0.3);
    expect(shown).toBeLessThan(live + 0.3);
    expect(whirlAt(world.def, incident, 0)).toBeLessThan(0);
  });
});
