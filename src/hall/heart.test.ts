import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { findSystem, systems } from "../content/systems";
import { createWorld, step as run, toggleOutage } from "../sim/engine";
import { Tape } from "../sim/tape";
import { Heart, journey, recoveryAt } from "./heart";
import { type Layout, placeNode } from "./shapes";
import { list } from "./uniforms";

const DT = 1 / 60;
const settings = { load: 2, autoscale: true, limit: false };
const layouts: Layout[] = ["wide", "tall", "side"];

function newHeart(slug: string) {
  const uniforms = {
    uBeat: { value: new THREE.Vector3() },
    uReach: { value: list(8, () => new THREE.Vector4()) },
    uEnds: { value: list(10, () => new THREE.Vector3()) },
    uC: { value: findSystem(slug).nodes.map((n) => placeNode(n, "wide")) },
  };
  return { heart: new Heart(uniforms), uniforms };
}

/** Takes these down half a second apart, and notes who sleeps and who wakes until all is over. */
function outage(slug: string, ids: readonly string[], seconds = 24) {
  const def = findSystem(slug);
  const world = createWorld(def);
  const { heart, uniforms } = newHeart(slug);
  const tape = new Tape(world);
  const woken: { id: string; at: number; power: number }[] = [];
  const frames: { at: number; beating: boolean; asleep: string[]; fire: number }[] = [];
  let answers = 0;
  for (let i = 0; i < 60 * seconds; i++) {
    const next = ids[(i - 60) / 30];
    if (next) toggleOutage(world, next);
    run(world, settings, DT);
    const wake = (k: number, power: number) =>
      woken.push({ id: def.nodes[k]!.id, at: i * DT, power });
    if (heart.step(DT, world, undefined, wake)) answers++;
    tape.record(DT, settings);
    const asleep = def.nodes.filter((n) => heart.asleep(n.id)).map((n) => n.id);
    frames.push({ at: i * DT, beating: heart.beating, asleep, fire: heart.fire.power });
  }
  return { def, world, heart, uniforms, woken, frames, answers, incident: tape.incident! };
}

describe("the first pulse after an outage", () => {
  it("reaches every shape of every system from every other one, and never late", () => {
    for (const layout of layouts)
      for (const def of systems) {
        const places = def.nodes.map((n) => placeNode(n, layout));
        def.nodes.forEach((_, first) => {
          const { reach, from } = journey(def, places, first);
          expect(reach[first]).toBe(0);
          // The recording of an outage runs three seconds beyond the last return.
          expect(Math.max(...reach)).toBeLessThan(3);
          reach.forEach((then, i) => {
            if (i !== first) expect(then).toBeGreaterThan(reach[from[i]!]!);
          });
        });
      }
  });

  it("starts at whoever was back first, and wakes the others in the order of the connections", () => {
    const { woken, answers, frames, heart } = outage("warranty", ["work", "pg", "api"]);
    expect(woken.map((w) => w.id).slice(0, 1)).toEqual(["work"]);
    expect(new Set(woken.map((w) => w.id)).size).toBe(7);
    expect(woken).toHaveLength(7);
    const at = (id: string) => woken.find((w) => w.id === id)!.at;
    expect(at("bull")).toBeLessThan(at("api"));
    expect(at("api")).toBeLessThan(at("portal"));
    expect(answers).toBe(1);
    // It is over, and nothing glows on.
    expect(heart.beating).toBe(false);
    expect(frames.at(-1)).toMatchObject({ asleep: [], fire: 0 });
  });

  it("lets only those sleep that had fallen, until it comes by", () => {
    const { woken, frames } = outage("warranty", ["work", "pg", "api"]);
    for (const { at, asleep } of frames)
      for (const id of asleep) {
        expect(["work", "pg", "api"]).toContain(id);
        expect(at).toBeLessThan(woken.find((w) => w.id === id)!.at);
      }
    expect(frames.some((f) => f.asleep.length === 3)).toBe(true);
  });

  it("is softer after a small outage, and the hall does not answer", () => {
    const small = outage("warranty", ["work"]);
    const large = outage("warranty", ["work", "pg", "api"]);
    expect(small.woken[0]!.power).toBeLessThan(large.woken[0]!.power);
    expect(small.answers).toBe(0);
  });

  it("does not start while everything is well", () => {
    const { frames, woken } = outage("dashcam", []);
    expect(frames.some((f) => f.beating || f.asleep.length)).toBe(false);
    expect(woken).toEqual([]);
  });

  it("follows the last outage only, and forgets who fell again", () => {
    const falls = [
      { id: "a", at: 1 },
      { id: "b", at: 2 },
      { id: "a", at: 6 },
      { id: "c", at: 20 },
    ];
    const returns = [
      { id: "a", at: 5 },
      { id: "b", at: 8 },
      { id: "a", at: 9 },
      { id: "c", at: 25 },
    ];
    expect(recoveryAt(falls, returns, 0.5)).toBeUndefined();
    expect(recoveryAt(falls, returns, 5.5)?.whole).toBeUndefined();
    expect(recoveryAt(falls, returns, 10)?.whole).toEqual({ first: "b", at: 9 });
    const last = recoveryAt(falls, returns, 30)!;
    expect([...last.fallen]).toEqual(["c"]);
    expect(last.whole).toEqual({ first: "c", at: 25 });
  });

  it("is where it was when the outage is shown again, forward and back", () => {
    const { incident, world, def } = outage("warranty", ["work", "pg", "api"]);
    const { heart, uniforms } = newHeart("warranty");
    const seen = new Map<string, string>();
    const look = (at: number) => {
      incident.show(at, world);
      heart.step(DT, world, { incident, at }, () => {});
      const { x, y } = uniforms.uBeat.value;
      return [x.toFixed(4), y, ...def.nodes.map((n) => +heart.asleep(n.id))].join(" ");
    };
    for (let at = 0; at <= incident.seconds; at += 0.05) seen.set(at.toFixed(2), look(at));
    for (let k = Math.floor(incident.seconds / 0.05); k >= 0; k--)
      expect(look(k * 0.05)).toBe(seen.get((k * 0.05).toFixed(2)));
    expect([...seen.values()].some((v) => v.includes(" 1 "))).toBe(true);
  });

  it("runs to its end when the replay is over, and stops when somebody leaves it early", () => {
    const { incident, world } = outage("warranty", ["work", "pg", "api"]);
    const { heart } = newHeart("warranty");
    const rest = () => heart.beating || heart.asleep("api") || heart.fire.power > 0;
    const late = incident.returns.at(-1)!.at + 1.6;
    incident.show(late, world);
    heart.step(DT, world, { incident, at: late }, () => {});
    expect(heart.beating).toBe(true);
    incident.show(incident.seconds, world);
    let frames = 0;
    while (rest() && frames < 600) {
      heart.step(DT, world, undefined, () => {});
      frames++;
    }
    expect(frames).toBeGreaterThan(30);
    expect(frames).toBeLessThan(400);

    const early = incident.falls.at(-1)!.at + 1;
    incident.show(early, world);
    heart.step(DT, world, { incident, at: early }, () => {});
    incident.show(incident.seconds, world);
    heart.step(DT, world, undefined, () => {});
    expect(rest()).toBe(false);
  });
});
