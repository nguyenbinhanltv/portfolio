import { describe, expect, it } from "vitest";
import { STATUE } from "./motion";
import { GAITS, type Gait } from "./gaits";

type Side = [y: number, z: number];
const swing = ([y, z]: Side, joint: number, angle: number): Side => [
  (y - joint) * Math.cos(angle) + z * Math.sin(angle) + joint,
  z * Math.cos(angle) - (y - joint) * Math.sin(angle),
];

/** Where the soles of both feet are, in metres over the water. The same sums as in the shader. */
function soles(g: readonly number[], at: number): number[] {
  const up =
    g[10]! + 0.12 + (g[11]! + 0.018 * STATUE) * Math.cos(2 * at) + g[12]! * Math.sin(2 * at);
  return [at, at + Math.PI].flatMap((a) => {
    const lift = Math.max(Math.cos(a), 0) ** 2;
    const thigh = g[2]! + 0.04 + (g[3]! + 0.44) * Math.sin(a) + g[4]! * lift;
    const toeAndHeel: Side[] = [
      [0.001, 0.17],
      [0.003, -0.05],
    ];
    return toeAndHeel.map((p) => {
      const bent = swing(p, 0.5, g[0]! - 0.12 + (g[1]! - 0.95) * lift);
      return swing(bent, 0.92, thigh)[0] * STATUE + up;
    });
  });
}
const moments = Array.from({ length: 48 }, (_, i) => (i / 48) * 2 * Math.PI);
const lowest = (gait: Gait) => moments.map((at) => Math.min(...soles(GAITS[gait], at)));

describe.each(Object.keys(GAITS) as Gait[])("%s", (gait) => {
  it("has a number for everything the shader asks", () => {
    expect(GAITS[gait]).toHaveLength(16);
    // At this pace or slower, time would stand still or run backwards.
    expect(GAITS[gait][15]).toBeGreaterThan(-0.9);
  });

  it("puts a foot on the turntable in every step, and none through it", () => {
    const low = lowest(gait);
    expect(Math.min(...low)).toBeGreaterThan(-0.04);
    expect(Math.min(...low)).toBeLessThan(0.12);
  });

  it("bends every knee and elbow the way they bend", () => {
    const [knee, more, , , , elbow, swings] = GAITS[gait] as number[];
    expect(knee! - 0.12).toBeLessThan(0);
    expect(knee! - 0.12 + more! - 0.95).toBeLessThan(0);
    expect(elbow! + 0.42).toBeGreaterThanOrEqual(Math.abs(swings! - 0.22) - 0.05);
  });
});

it("leaves the ground only to run", () => {
  const air = (gait: Gait) => Math.max(...lowest(gait));
  expect(air("Run")).toBeGreaterThan(0.25);
  for (const gait of ["Walk", "Sneak", "March"] as const) expect(air(gait)).toBeLessThan(0.25);
});

it("adds nothing to the walk", () => {
  expect(GAITS.Walk.every((v) => v === 0)).toBe(true);
});
