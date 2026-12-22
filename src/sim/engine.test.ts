import { describe, expect, it } from "vitest";
import { findSystem, systems } from "../content/systems";
import {
  createWorld,
  isOverloaded,
  OUTAGE_SECONDS,
  shutDown,
  step,
  toggleOutage,
  wake,
  type World,
} from "./engine";

const run = (w: World, load: number, seconds: number, autoscale = true) => {
  let worst = 1;
  let slowest = 0;
  let mostWaiting = 0;
  for (let i = 0; i < seconds * 60; i++) {
    step(w, { load, autoscale });
    worst = Math.min(worst, w.success);
    slowest = Math.max(slowest, w.latency);
    mostWaiting = Math.max(mostWaiting, w.waiting);
  }
  return { worst, slowest, mostWaiting };
};

describe.each(systems)("$slug definition", (def) => {
  const order = def.nodes.map((n) => n.id);

  it("has unique nodes, listed upstream first", () => {
    expect(new Set(order).size).toBe(order.length);
    for (const l of def.links) {
      expect(order).toContain(l.from);
      expect(order).toContain(l.to);
      expect(order.indexOf(l.from)).toBeLessThan(order.indexOf(l.to));
    }
  });

  it("explains itself in steps that point at its own nodes", () => {
    const ids = def.nodes.map((n) => n.id);
    expect(def.steps.length).toBeGreaterThan(2);
    for (const step of def.steps) for (const id of step.nodes) expect(ids).toContain(id);
  });

  it("keeps the home page to a name and one tag", () => {
    expect(def.title.split(" ").length).toBeLessThanOrEqual(4);
    expect(def.tag.split(" ").length).toBeLessThanOrEqual(2);
  });

  it("splits all incoming traffic between known entry nodes", () => {
    for (const id of Object.keys(def.entry)) expect(order).toContain(id);
    expect(Object.values(def.entry).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
  });

  it("is healthy at the default load", () => {
    const w = createWorld(def);
    run(w, 2, 20);
    expect(w.success).toBeCloseTo(1);
    expect(w.latency).toBeLessThan(0.4);
    expect(Object.values(w.nodes).some(isOverloaded)).toBe(false);
  });

  it("recovers from losing any single node at six times the load", () => {
    for (const id of order) {
      const w = createWorld(def);
      run(w, 6, 20);
      toggleOutage(w, id);
      run(w, 6, 70);
      expect(w.success, id).toBeGreaterThan(0.99);
      expect(w.nodes[id]!.down, id).toBe(0);
    }
  });
});

describe("engine", () => {
  const def = findSystem("warranty");

  it("is deterministic", () => {
    const [a, b] = [createWorld(def), createWorld(def)];
    run(a, 7, 30);
    run(b, 7, 30);
    expect(a).toEqual(b);
  });

  it("adds instances under load only when autoscale is on", () => {
    const [on, off] = [createWorld(def), createWorld(def)];
    run(on, 8, 20, true);
    run(off, 8, 20, false);
    expect(on.nodes.api!.instances).toBeGreaterThan(2);
    expect(off.nodes.api!.instances).toBe(2);
    expect(on.latency).toBeLessThan(off.latency);
  });

  it("removes them again when the load drops", () => {
    const w = createWorld(def);
    run(w, 8, 20);
    run(w, 1, 60);
    expect(w.nodes.api!.instances).toBe(2);
  });

  it("brings a node back after the outage, or at once when toggled again", () => {
    const w = createWorld(def);
    toggleOutage(w, "api");
    run(w, 2, OUTAGE_SECONDS - 1);
    expect(w.nodes.api!.down).toBeGreaterThan(0);
    run(w, 2, 2);
    expect(w.nodes.api!.down).toBe(0);
    toggleOutage(w, "api");
    toggleOutage(w, "api");
    step(w, { load: 2, autoscale: true });
    expect(w.nodes.api!.down).toBe(0);
  });
});

/** The site promises these outcomes in words, so they are tested. */
describe("scenarios keep their promises", () => {
  it.each(["warranty", "pinbus", "vitachain"])(
    "%s: users are unaffected while jobs wait",
    (slug) => {
      const def = findSystem(slug);
      const w = createWorld(def);
      run(w, def.scenario.load, 25);
      const before = w.waiting;
      toggleOutage(w, def.scenario.drop!);
      const { worst, slowest, mostWaiting } = run(w, def.scenario.load, OUTAGE_SECONDS);
      expect(worst).toBeGreaterThan(0.99);
      expect(slowest).toBeLessThan(0.4);
      expect(mostWaiting).toBeGreaterThan(before + 5);
      run(w, def.scenario.load, 90);
      expect(w.waiting).toBeLessThan(before + 1);
    },
  );

  it.each(["warranty", "pinbus", "vitachain"])(
    "%s: nothing is lost when the button is pressed cold",
    (slug) => {
      const def = findSystem(slug);
      const w = createWorld(def);
      run(w, 2, 5);
      toggleOutage(w, def.scenario.drop!);
      expect(run(w, def.scenario.load, OUTAGE_SECONDS + 20).worst).toBeGreaterThan(0.99);
    },
  );

  it("dashcam: a rush slows responses, then scaling fixes it", () => {
    const def = findSystem("dashcam");
    const w = createWorld(def);
    run(w, 2, 10);
    const calm = { latency: w.latency, instances: w.instances };
    const { slowest } = run(w, def.scenario.load, 15);
    expect(slowest).toBeGreaterThan(calm.latency * 4);
    run(w, def.scenario.load, 45);
    expect(w.latency).toBeLessThan(0.4);
    expect(w.instances).toBeGreaterThan(calm.instances);
    expect(w.success).toBeGreaterThan(0.99);
  });

  it("stays down after a shutdown, and comes back node by node when woken", () => {
    const def = systems[0]!;
    const w = createWorld(def);
    shutDown(w);
    run(w, 2, 60);
    expect(w.success).toBeLessThan(0.01);
    expect(w.instances).toBe(0);
    wake(w);
    run(w, 2, 1);
    const up = def.nodes.map((n) => w.nodes[n.id]!.down === 0);
    expect(up[0]).toBe(true);
    expect(up.at(-1)).toBe(false);
    run(w, 2, 20);
    expect(w.success).toBeGreaterThan(0.99);
    expect(def.nodes.every((n) => w.nodes[n.id]!.down === 0)).toBe(true);
  });
});
