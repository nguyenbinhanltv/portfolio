import { expect, it } from "vitest";
import { findSystem } from "../content/systems";
import { createWorld, hasten, step, STEP, toggleOutage } from "../sim/engine";
import { Mend } from "./mend";
import { mendedOf } from "./outline";

/** Runs an outage of the workers. `held` says at which seconds a hand helps. */
function watch(held: (t: number) => boolean, seconds = 14) {
  const world = createWorld(findSystem("warranty"));
  const mend = new Mend();
  const s = world.nodes.work!;
  toggleOutage(world, "work");
  let fallen = 0;
  const seen: { t: number; level: number; share: number; down: boolean; fallen: number }[] = [];
  for (let t = 0; t < seconds; t += STEP) {
    if (held(t)) hasten(world, "work", STEP);
    step(world, { load: 2, autoscale: true });
    const still = mend.step(STEP, s, held(t), fallen);
    fallen += (Number(s.down > 0 || still) - fallen) * (1 - Math.exp(-3 * STEP));
    seen.push({ t, level: mend.level, share: mendedOf(s), down: s.down > 0, fallen });
  }
  return seen;
}
const back = (seen: ReturnType<typeof watch>) => seen.find((x) => !x.down)!.t;

it("does nothing without a hand", () => {
  const seen = watch(() => false);
  expect(seen.every((x) => x.level === 0)).toBe(true);
  expect(back(seen)).toBeCloseTo(9, 1);
});

it("brings a service back in about a quarter of the time", () => {
  expect(back(watch(() => true))).toBeCloseTo(9 / 4, 1);
});

it("lifts nothing before it lies on the water, and never more than is repaired", () => {
  const seen = watch(() => true);
  expect(seen.find((x) => x.level > 0)!.fallen).toBeGreaterThan(0.89);
  for (const x of seen) if (x.down) expect(x.level).toBeLessThanOrEqual(x.share + 1e-6);
});

it("keeps what it has lifted when the hand lets go, and completes it at the end", () => {
  const seen = watch((t) => t > 2 && t < 3);
  const rest = seen.filter((x) => x.t > 3.1 && x.down).map((x) => x.level);
  expect(Math.min(...rest)).toBeGreaterThan(0.3);
  expect(Math.max(...rest)).toBeCloseTo(Math.min(...rest), 5);
  // The shape stands before it counts as back, so nothing jumps.
  const whole = seen.find((x) => !x.down && x.level === 1)!;
  expect(whole.fallen).toBeGreaterThan(0.9);
  expect(seen.at(-1)!.level).toBe(0);
});

it("lets everything down again when the service falls once more", () => {
  const mend = new Mend();
  mend.level = 0.8;
  for (let t = 0; t < 1; t += STEP) mend.step(STEP, { down: 9, standby: 0, overrun: 0 }, false, 1);
  expect(mend.level).toBeLessThan(0.01);
});
