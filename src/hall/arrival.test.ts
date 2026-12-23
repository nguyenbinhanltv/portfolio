import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { createWorld, nextConnection, step, toggleOutage } from "../sim/engine";
import {
  arriveAt,
  arrived,
  focusOf,
  follow,
  type Next,
  settled,
  SPACE,
  SPACE_NEXT,
  subjectOf,
  swingTo,
  troubled,
} from "./arrival";
import { lookInto } from "./inside";
import { HEIGHT, nodeScale, placeNode } from "./shapes";
import { OPENING, poseFor } from "./shots";

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const frame = { width: 1440, height: 860, layout: "wide" } as const;
const whole = poseFor({ from: OPENING, to: OPENING, blend: 0, textBeside: false }, frame);
const closeUps = systems.flatMap((def) =>
  def.nodes
    .filter((n) => n.kind === "service" || n.kind === "store")
    .map((n) => {
      const tall = nodeScale("wide") * HEIGHT[n.kind];
      const shape = { ...placeNode(n, "wide"), tall, wide: nodeScale("wide") };
      return { id: `${def.slug}: ${n.id}`, pose: lookInto(shape, "wide", 1440 / 860, SPACE) };
    }),
);

describe("the first shot of a shared address", () => {
  it("stays close while the service stands, and ends with the whole system", () => {
    const close = closeUps[0]!.pose;
    expect(arriveAt(close, whole, 0)).toEqual(close);
    const end = arriveAt(close, whole, 10);
    for (const k of ["turn", "height", "back", "look", "fov", "pan"] as const)
      expect(end[k]).toBeCloseTo(whole[k]);
    expect([arrived(0), arrived(10)]).toEqual([false, true]);
  });

  it("looks down after the falling shape, but not under the water", () => {
    for (const { id, pose } of closeUps) {
      const low = arriveAt(pose, whole, 0.9).look;
      expect(low, id).toBeLessThan(pose.look);
      expect(low, id).toBeGreaterThan(0.5);
    }
  });

  it("never jumps, and shows no wall past the baked part", () => {
    for (const { id, pose } of closeUps) {
      let before = arriveAt(pose, whole, 0);
      for (let t = 0; t < 5; t += 1 / 30) {
        const now = arriveAt(pose, whole, t);
        expect(Math.abs(now.look - before.look), id).toBeLessThan(0.12);
        expect(Math.abs(now.back - before.back), id).toBeLessThan(0.2);
        // This close the eye may stand anywhere. What counts is where it looks.
        const [x, z] = [Math.sin(rad(now.turn)) * now.back, Math.cos(rad(now.turn)) * now.back];
        expect(Math.abs(Math.atan2(x - now.pan, z)), id).toBeLessThan(rad(45));
        before = now;
      }
    }
  });
});

it("keeps the lens on the first service until the camera leaves it", () => {
  expect(focusOf("work", 0)).toBe("work");
  expect(focusOf("work", 2)).toBeUndefined();
  expect(focusOf("work", 2, { id: "pg", seconds: 0.2, over: 0 })).toBe("work");
  expect(focusOf("work", 2, { id: "pg", seconds: 1, over: 0 })).toBe("pg");
});

describe("a second outage after the first one", () => {
  const stories = [
    ["warranty", "bull", "work", "pg", 6],
    ["pinbus", "rab", "ej", "redis", 10],
    ["vitachain", "sns", "idx", "redis", 10],
  ] as const;
  const poseOf = (slug: string, id: string, space: number) => {
    const node = systems.find((d) => d.slug === slug)!.nodes.find((n) => n.id === id)!;
    const tall = nodeScale("wide") * HEIGHT[node.kind];
    const shape = { ...placeNode(node, "wide"), tall, wide: nodeScale("wide") };
    return lookInto(shape, "wide", 1440 / 860, space);
  };

  it.each(stories)("%s: is in the picture before it happens", (slug, queue, first, store, load) => {
    const world = createWorld(systems.find((d) => d.slug === slug)!);
    const controls = { load, autoscale: true, limit: false };
    for (let i = 0; i < 4; i++) nextConnection(world, queue);
    for (let i = 0; i < 1200; i++) step(world, controls);
    toggleOutage(world, first);

    const [close, near] = [poseOf(slug, first, SPACE), poseOf(slug, store, SPACE_NEXT)];
    let next: Next | undefined;
    let before = arriveAt(close, whole, 0);
    let fell = -1;
    const dt = 1 / 60;
    for (let t = 0; t < 16; t += dt) {
      step(world, controls);
      const id = next ? undefined : troubled(world, first);
      if (id) next = { id, seconds: 0, over: 0 };
      if (next) follow(next, world, dt);
      const from = arriveAt(close, whole, t);
      const now = next ? swingTo(from, near, whole, next) : from;
      expect(Math.abs(now.back - before.back)).toBeLessThan(0.2);
      expect(Math.abs(now.look - before.look)).toBeLessThan(0.12);
      before = now;
      if (fell < 0 && world.nodes[store]!.down > 0) {
        fell = t;
        expect(next?.id).toBe(store);
        for (const k of ["turn", "back", "look", "pan"] as const)
          expect(Math.abs(now[k] - near[k]), k).toBeLessThan(0.05);
        expect(subjectOf(first, t, next)).toBe(store);
        expect(focusOf(first, t, next)).toBe(store);
      }
    }
    expect(fell).toBeGreaterThan(0);
    expect(settled(next!)).toBe(true);
    expect(before.back).toBeCloseTo(whole.back);
    expect(subjectOf(first, 16, next)).toBeUndefined();
    expect(focusOf(first, 16, next)).toBeUndefined();
  });

  it("does not call the camera while the store can bear it", () => {
    const world = createWorld(systems.find((d) => d.slug === "warranty")!);
    for (let i = 0; i < 4; i++) nextConnection(world, "bull");
    toggleOutage(world, "work");
    for (let i = 0; i < 600; i++) {
      step(world, { load: 2, autoscale: true, limit: false });
      expect(troubled(world, "work")).toBeUndefined();
    }
  });

  it("backs off when somebody saves the store", () => {
    const world = createWorld(systems.find((d) => d.slug === "warranty")!);
    const next: Next = { id: "pg", seconds: 2, over: 0 };
    world.nodes.pg!.strain = 1;
    follow(next, world, 1);
    expect(next.over).toBe(0);
    world.nodes.pg!.strain = 0;
    for (let i = 0; i < 6; i++) follow(next, world, 1);
    expect(settled(next)).toBe(true);
  });
});
