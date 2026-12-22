import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { lookInto } from "./inside";
import { HEIGHT, nodeScale, placeNode, type Layout } from "./shapes";
import { stackHeight } from "./stack";

const SCREENS: [Layout, number][] = [
  ["wide", 1920 / 1080],
  ["wide", 1024 / 768],
  ["tall", 390 / 844],
  ["side", 844 / 390],
];

describe("looking into a service", () => {
  for (const [layout, aspect] of SCREENS)
    it(`stands close in front of every shape, ${layout} ${aspect.toFixed(2)}`, () => {
      for (const node of systems.flatMap((s) => s.nodes)) {
        const { x, y, z } = placeNode(node, layout);
        const tall = HEIGHT[node.kind] * nodeScale(layout) * stackHeight(node.max);
        const wide = nodeScale(layout) * (node.kind === "queue" ? 1.5 : 1);
        const pose = lookInto({ x, y, z, tall, wide }, layout, aspect);
        const turn = (pose.turn * Math.PI) / 180;
        const eye = { x: Math.sin(turn) * pose.back, z: Math.cos(turn) * pose.back };
        const away = Math.hypot(eye.x - x, eye.z - z);
        // Outside of the glass, and near enough to see single jobs.
        expect(away).toBeGreaterThan(wide * 0.75);
        expect(away).toBeLessThan(layout === "tall" ? 6 : 4.5);
        // Above the water and inside the wall.
        expect(pose.height).toBeGreaterThan(0.6);
        expect(pose.back).toBeLessThan(11.5);
        // The shape is in the middle of the picture: on the line from the eye to the target.
        const t = (eye.z - z) / eye.z;
        expect(eye.x + (pose.pan - eye.x) * t).toBeCloseTo(x, 5);
        expect(pose.height + (pose.look - pose.height) * t).toBeCloseTo(y, 5);
      }
    });
});
