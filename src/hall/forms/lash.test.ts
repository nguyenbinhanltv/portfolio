import { describe, expect, it } from "vitest";
import { FACE, inReach, Lash, type Spot } from "./lash";
import { ARM, atRest, FLOOR, HAND, LASH, LINK, SHOULDER } from "./loop";
import { FORM_GLSL } from "./motion";

/** Lets time pass, with the hand wherever `hand` says. Returns when it cracked, and how far from the robot. */
function run(lash: Lash, seconds: number, fps = 60, hand: (t: number) => Spot = () => HAND) {
  const cracks: { at: number; far: number }[] = [];
  for (let f = 0; f < seconds * fps; f++)
    if (lash.step(1 / fps, hand(f / fps))) {
      const [x, y] = lash.struck;
      cracks.push({ at: f / fps, far: Math.hypot(x - FACE[0], y - FACE[1]) });
    }
  return cracks;
}

describe("the whip", () => {
  it("lies in its loop until somebody moves it", () => {
    const lash = new Lash();
    run(lash, 2);
    expect([...lash.at].every((v, i) => Math.abs(v - atRest()[i]!) < 1e-5)).toBe(true);
  });

  it.each([30, 60, 120])("cracks once, in front of the robot, at %i pictures a second", (fps) => {
    const lash = new Lash();
    lash.swing();
    const cracks = run(lash, 3, fps);
    expect(cracks).toHaveLength(1);
    expect(cracks[0]!.at).toBeGreaterThan(0.5);
    expect(cracks[0]!.at).toBeLessThan(0.9);
    expect(cracks[0]!.far).toBeLessThan(0.8);
  });

  it("goes back into its loop after a swing", () => {
    const lash = new Lash();
    lash.swing();
    run(lash, 6);
    expect(lash.swinging).toBe(false);
    const off = [...lash.at].map((v, i) => Math.abs(v - atRest()[i]!));
    expect(Math.max(...off)).toBeLessThan(0.02);
  });

  it("cracks for a flick of the visitor's hand, but not for a slow one", () => {
    const wave = (seconds: number, high: number) => (t: number) => {
      const way = Math.min(t / seconds, 2);
      const back = way < 1 ? way : 2 - way;
      return inReach([HAND[0] - 1.2 * back, HAND[1] + high * back]);
    };
    for (const seconds of [0.12, 0.2, 0.3])
      for (const high of [0, 0.6, 1.2]) {
        const [crack, ...more] = run(new Lash(), 1.5, 60, wave(seconds, high));
        expect(more).toEqual([]);
        expect(crack!.far).toBeLessThan(1);
      }
    expect(run(new Lash(), 8, 60, wave(3, 1))).toEqual([]);
  });

  it("neither stretches nor falls through the floor, however wild the hand", () => {
    const lash = new Lash();
    run(lash, 4, 60, (t) => inReach([Math.sin(t * 19) * 9, Math.cos(t * 23) * 9]));
    for (let i = 0; i < LASH - 1; i++) {
      const [x, y, u, v] = lash.at.subarray(i * 2, i * 2 + 4) as unknown as number[];
      expect(Math.hypot(u! - x!, v! - y!)).toBeLessThan(LINK * 1.35);
      expect(v).toBeGreaterThanOrEqual(FLOOR - 1e-6);
    }
  });

  it("keeps the hand within the length of the arm", () => {
    const [x, y] = inReach([9, 9]);
    expect(Math.hypot(x - SHOULDER[0], y - SHOULDER[1])).toBeCloseTo(ARM);
    expect(inReach(HAND)[0]).toBeCloseTo(HAND[0]);
  });

  it("has as many points as the shader reads", () => {
    expect(FORM_GLSL).toContain(`uniform vec4 uLash[${(LASH * 2 + 8) / 4}];`);
  });
});
