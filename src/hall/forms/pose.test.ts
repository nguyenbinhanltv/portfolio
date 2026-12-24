import { describe, expect, it } from "vitest";
import { FORM_GLSL, STATUE } from "./motion";
import {
  ASIDE,
  fold,
  GRIPS,
  gripAt,
  HELLO,
  inHall,
  liftOf,
  numbersOf,
  reach,
  TALL,
  unfold,
  type Pose,
} from "./pose";

const standing: Pose = Array.from({ length: 9 }, () => 0);
const near = (a: readonly number[], b: readonly number[]) =>
  Math.hypot(...a.map((v, i) => v - b[i]!));

describe("a pose", () => {
  it("puts hands, feet and head where a person has them", () => {
    const heights = GRIPS.map((_, grip) => gripAt(standing, grip)[0]);
    expect(near(heights, [1.7, 0.8, 0.8, 0.08, 0.08])).toBeLessThan(1e-6);
    expect(liftOf(standing)).toBeCloseTo(0, 2);
  });

  it("follows a hand to every place that it can reach", () => {
    for (const pose of [standing, ...HELLO])
      for (const grip of [1, 2])
        for (const to of [
          [1.75, 0.35],
          [1.2, 0.5],
          [1.9, 0.05],
          [1, 0.3],
        ] as const)
          expect(near(gripAt(reach(pose, grip, to), grip), to), `${grip} to ${to}`).toBeLessThan(
            0.03,
          );
  });

  it("follows a foot forward, up and back", () => {
    for (const grip of [3, 4])
      for (const to of [
        [0.5, 0.45],
        [0.3, -0.3],
        [0.9, 0.7],
      ] as const)
        expect(near(gripAt(reach(standing, grip, to), grip), to), `${grip} to ${to}`).toBeLessThan(
          0.03,
        );
  });

  it("points toward what is out of reach, and never bends a joint the wrong way", () => {
    for (let turn = 0; turn < 40; turn++) {
      const to = [1 + 3 * Math.sin(turn), 3 * Math.cos(turn)] as const;
      for (const grip of [0, 1, 2, 3, 4]) {
        const pose = reach(standing, grip, to);
        expect(pose.every(Number.isFinite)).toBe(true);
        for (const shin of [3, 4]) expect(pose[shin]).toBeLessThanOrEqual(0);
        for (const forearm of [7, 8]) expect(pose[forearm]).toBeGreaterThanOrEqual(0);
      }
    }
    const up = gripAt(reach(standing, 1, [4, 0.1]), 1);
    expect(up[0]).toBeGreaterThan(1.95);
  });

  it("moves one limb and leaves the others", () => {
    const next = reach(standing, 1, [1.6, 0.4]);
    expect(next.flatMap((angle, i) => (angle === 0 ? [] : [i]))).toEqual([5, 7]);
  });

  it("crouches when both feet are pulled up, and sits at last", () => {
    let pose = standing;
    for (const grip of [3, 4]) pose = reach(pose, grip, [0.4, 0.1]);
    expect(liftOf(pose)).toBeLessThan(-0.2);
    for (const grip of [3, 4]) pose = reach(pose, grip, [0.95, 0.8]);
    expect(liftOf(pose)).toBeCloseTo(-0.81);
  });

  it("goes into an address and comes back", () => {
    const back = unfold(fold(HELLO))!;
    expect(fold(HELLO)).toHaveLength(18);
    back.forEach((pose, i) => expect(near(pose, HELLO[i]!)).toBeLessThan(0.1));
    for (const bad of ["", "abc", "x".repeat(19), "<script>alert(1)</"])
      expect(unfold(bad)).toBe(undefined);
  });
});

describe("the shader", () => {
  it("gets as many numbers as it asks for", () => {
    expect(FORM_GLSL).toContain(`uniform float uPose[${numbersOf(HELLO, 1).length}];`);
  });

  it("stands the figure where the page thinks it is", () => {
    expect(TALL).toBe(STATUE);
    const [, aside] = /yaw\(p, n, -1\. - ([\d.]+) \* uPose\[20\]/.exec(FORM_GLSL)!;
    expect(-1 - Number(aside)).toBeCloseTo(ASIDE);
    const [x, y, z] = inHall(0, [0, 0], 0);
    expect(Math.hypot(x, z)).toBeCloseTo(1);
    expect(y).toBeLessThan(0.1);
  });
});
