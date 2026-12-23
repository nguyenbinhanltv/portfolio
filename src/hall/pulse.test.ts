import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { findSystem, systems } from "../content/systems";
import { createWorld, step as run, toggleOutage } from "../sim/engine";
import { Heart } from "./heart";
import { hubOf, Pulse, rateAt } from "./pulse";
import { placeNode } from "./shapes";
import { list } from "./uniforms";

const DT = 1 / 60;

/** Lets a system run, takes one of its services down if asked to, and notes what the pulse does. */
function watch(
  slug: string,
  seconds: number,
  { load = 2, falls, seen = () => true }: Partial<Options> = {},
) {
  const def = findSystem(slug);
  const world = createWorld(def);
  const uniforms = {
    uBeat: { value: new THREE.Vector3() },
    uReach: { value: list(8, () => 0) },
    uEnds: { value: list(10, () => new THREE.Vector2()) },
    uC: { value: def.nodes.map((n) => placeNode(n, "wide")) },
  };
  const heart = new Heart(uniforms);
  const pulse = new Pulse(uniforms, heart);
  const beats: { at: number; hub: number }[] = [];
  const frames: { at: number; power: number; every: number; light: number; first: boolean }[] = [];
  for (let i = 0; i < seconds * 60; i++) {
    const at = i * DT;
    if (falls && i === falls.at * 60) toggleOutage(world, falls.id);
    run(world, { load, autoscale: true, limit: false }, DT);
    heart.step(DT, world, undefined, () => {});
    const light = pulse.step(DT, world, load, seen(at), (hub) => beats.push({ at, hub }));
    const { y, z } = uniforms.uBeat.value;
    frames.push({ at, power: y, every: z, light, first: heart.beating });
  }
  return { def, world, beats, frames, uniforms };
}
interface Options {
  load: number;
  falls: { id: string; at: number };
  seen: (at: number) => boolean;
}

describe("the pulse of a system at rest", () => {
  it("starts where most connections meet, and reaches every shape", () => {
    expect(systems.map((def) => def.nodes[hubOf(def)]!.id)).toMatchInlineSnapshot(`
      [
        "api",
        "api",
        "core",
        "core",
      ]
    `);
    for (const { slug } of systems) {
      const { beats, uniforms, def } = watch(slug, 6);
      expect(new Set(beats.map((b) => b.hub))).toEqual(new Set([hubOf(def)]));
      expect(uniforms.uReach.value[hubOf(def)]).toBe(0);
      def.nodes.forEach((_, i) => expect(uniforms.uReach.value[i]).toBeLessThan(2.5));
    }
  });

  it("is quicker and stronger under load, and never quicker than its own echo", () => {
    const calm = watch("dashcam", 30, { load: 1 });
    const busy = watch("dashcam", 30, { load: 10 });
    expect(calm.beats.length).toBeGreaterThanOrEqual(8);
    expect(calm.beats.length).toBeLessThanOrEqual(9);
    expect(busy.beats.length).toBeGreaterThan(28);
    expect(busy.frames.at(-1)!.power).toBeGreaterThan(calm.frames.at(-1)!.power * 1.5);
    // Never as strong as the first pulse after an outage, and slow enough for sensitive eyes.
    expect(busy.frames.at(-1)!.power).toBeLessThan(0.8);
    for (let load = 1; load <= 10; load++) expect(1 / rateAt(load)).toBeGreaterThan(0.98);
  });

  it("stops when a service falls, and is back after the first pulse has been through", () => {
    const { frames } = watch("warranty", 24, { falls: { id: "work", at: 6 } });
    const power = (at: number) => frames[Math.round(at * 60)]!.power;
    expect(power(5.9)).toBeGreaterThan(0.2);
    for (let at = 6.3; at < 15; at += 0.1) expect(power(at)).toBe(0);
    const first = frames.filter((f) => f.first);
    expect(first.length).toBeGreaterThan(60);
    // One pulse at a time: the first one is not repeated.
    for (const f of first) expect(f.every).toBe(0);
    const after = frames.filter((f) => f.at > first.at(-1)!.at + 0.05);
    expect(after[0]!.power).toBeLessThan(0.05);
    expect(after.at(-1)!.power).toBeGreaterThan(0.2);
  });

  it("is only there while the system is", () => {
    const { frames, beats } = watch("vitachain", 12, { seen: (at) => at > 3 && at < 8 });
    for (const f of frames)
      if (f.at < 3 || f.at > 8.3) expect(f).toMatchObject({ power: 0, light: 1 });
    expect(beats.every((b) => b.at > 3 && b.at < 8)).toBe(true);
  });

  it("lets the light of the hall swell a little, without a jump", () => {
    const { frames } = watch("pinbus", 20, { load: 10 });
    let most = 0;
    frames.forEach(({ light }, i) => {
      expect(light).toBeGreaterThanOrEqual(1);
      expect(light).toBeLessThan(1.2);
      if (i) most = Math.max(most, Math.abs(light - frames[i - 1]!.light));
    });
    expect(most).toBeLessThan(0.03);
  });
});
