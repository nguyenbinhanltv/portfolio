import { describe, expect, it } from "vitest";
import page from "../layouts/Page.astro?raw";
import { systems } from "../content/systems";
import { advance, createWorld, STEP, toggleOutage } from "../sim/engine";
import { readingTime } from "./story";
import { Script, SECONDS, STOPS } from "./tour";

const [system] = systems;
/** Goes through the whole tour, and notes how the system was at every step. */
function walk(hasty = false) {
  const world = createWorld(system!);
  const controls = { load: 2, autoscale: true, limit: false };
  advance(world, controls, 20);
  const script = new Script(world, {
    controls,
    setLoad: (load) => (controls.load = load),
    drop: (id) => toggleOutage(world, id),
    light: () => {},
  });
  const seen: { at: number; text: string; down: boolean; success: number; instances: number }[] =
    [];
  let seconds = 0;
  for (; seconds < SECONDS + 5; seconds += STEP) {
    // Somebody who presses "Next" after half a second.
    if (hasty && !script.last && script.spent > 0.5) script.go(script.at + 1);
    script.step(STEP);
    advance(world, controls, STEP);
    const { at, text } = script;
    const { success, instances } = world;
    seen.push({ at, text, down: world.nodes.work!.down > 0, success, instances });
  }
  const texts = STOPS.map((_, i) => seen.find((s) => s.at === i)!.text);
  const during = (i: number) => seen.filter((s) => s.at === i);
  return { world, controls, script, seen, texts, during };
}

describe("the tour", () => {
  it("takes as long as the button says", () => {
    expect(page).toContain(`${Math.round(SECONDS / 10) * 10}-second tour`);
  });

  it("leaves time to read, and says little at once", () => {
    const { texts } = walk();
    texts.forEach((text, i) => {
      expect(STOPS[i]!.seconds, text).toBeGreaterThan(readingTime({ text }));
      expect(text.split(" ").length, text).toBeLessThanOrEqual(15);
    });
  });

  it("says about the project what its page says", () => {
    const said = [system!.summary, ...system!.facts.flat()].join(" ");
    const [first] = walk().texts;
    for (const [, number] of first!.matchAll(/\*(.+?)\*/g)) expect(said).toContain(number);
    expect(said).toContain("team of 9");
  });

  it("does what it says", () => {
    const { texts, during, controls, script, world } = walk();
    const instances = during(1).map((s) => s.instances);
    expect(Math.max(...instances)).toBeGreaterThan(instances[0]!);
    expect(during(1).at(-1)!.success).toBeGreaterThan(0.995);
    for (const s of [...during(2), ...during(3)].slice(2)) {
      expect(s.down).toBe(true);
      expect(s.success).toBeGreaterThan(0.995);
    }
    expect(texts[3]).toMatch(/\*(3|4)\d%\*/);
    expect(during(4).at(-1)!.down).toBe(false);
    expect(Number(/\*(\d+)\*/.exec(texts[4]!)![1])).toBeGreaterThan(100);
    expect(texts[5]).toContain("*No claim* failed");
    expect(script.failed).toBeLessThan(0.001);
    expect(controls.load).toBe(3);
    expect(world.nodes.work!.down).toBeLessThanOrEqual(0);
  });

  it("stays true for somebody in a hurry", () => {
    const { texts, script } = walk(true);
    expect(texts[3]).toMatch(/\*[234]\d%\*/);
    expect(Number(/\*(\d+)\*/.exec(texts[4]!)![1])).toBeGreaterThan(0);
    expect(script.failed).toBeLessThan(0.001);
  });

  it("begins with a system in which everything works", () => {
    const world = createWorld(system!);
    const controls = { load: 2, autoscale: true, limit: false };
    toggleOutage(world, "api");
    const drop = (id: string) => toggleOutage(world, id);
    new Script(world, { controls, drop, setLoad: () => {}, light: () => {} });
    advance(world, controls, STEP);
    for (const node of Object.values(world.nodes)) expect(node.down).toBeLessThanOrEqual(0);
  });
});
