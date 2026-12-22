import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { arriveAt, arrived, SPACE } from "./arrival";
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
