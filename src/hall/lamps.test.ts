import { Vector2, Vector4 } from "three";
import { describe, expect, it } from "vitest";
import { behind, Lamps, LAMPS } from "./lamps";

const FRAME = 1 / 60;
const EYE = { x: 0, z: 12.6 };

describe("lamps", () => {
  it("finds the wall behind a shape from where the visitor stands", () => {
    expect(behind({ x: 0, z: 0 }, EYE)).toBeCloseTo(0);
    expect(behind({ x: 4, z: 0 }, EYE)).toBeGreaterThan(25);
    expect(behind({ x: -4, z: 0 }, EYE)).toBeCloseTo(-behind({ x: 4, z: 0 }, EYE));
    // From the right-hand side, the middle of the hall hides the left-hand side of the wall.
    expect(behind({ x: 0, z: 0 }, { x: 6, z: 11 })).toBeLessThan(-20);
    // On upright phones the camera stands outside the wall.
    expect(behind({ x: 0, z: 0 }, { x: 0, z: 22 })).toBeCloseTo(0);
  });

  it("stays lit when the camera starts on top of a shape", () => {
    const light = Array.from({ length: LAMPS }, () => new Vector2(1, 0));
    const lamps = new Lamps(light, false);
    const step = (eye: { x: number; z: number }) =>
      lamps.step(FRAME, eye, [{ x: 0, z: 0 }], [new Vector4(0.32, 0, 0, 1)], [false]);
    step({ x: 0, z: 0 });
    for (let i = 0; i < 60; i++) step(EYE);
    for (const l of light) expect(Number.isFinite(l.x) && l.x > 0.8 && l.y < 0.1).toBe(true);
  });

  const hall = (calm = false) => {
    const light = Array.from({ length: LAMPS }, () => new Vector2(1, 0));
    const lamps = new Lamps(light, calm);
    const shapes = [-4, 0, 4].map((x) => ({ x, z: 0 }));
    const nodes = shapes.map(() => new Vector4(0.32, 0, 0, 1));
    const run = (seconds: number, down = -1) => {
      for (let t = 0; t < seconds; t += FRAME)
        lamps.step(
          FRAME,
          EYE,
          shapes,
          nodes,
          shapes.map((_, k) => k === down),
        );
    };
    return { light, lamps, nodes, run };
  };

  it("keeps normal light at normal load", () => {
    const { light, run } = hall();
    run(3);
    for (const l of light) expect(l.x).toBeCloseTo(1, 1);
  });

  it("goes dark behind the service that is down, from there outward, and comes back", () => {
    const { light, run } = hall(true);
    run(3);
    run(0.15, 2);
    // The shape at 4 m to the right hides the lamp at 27 degrees. The one at 63 waits its turn.
    expect(light[8]!.x).toBeLessThan(0.4);
    expect(light[10]!.x).toBeGreaterThan(0.9);
    run(3, 2);
    expect(light[8]!.x).toBeLessThan(0.1);
    expect(light[10]!.x).toBeLessThan(0.7);
    expect(light[3]!.x).toBeGreaterThan(0.9);
    run(3);
    for (const l of light) expect(l.x).toBeGreaterThan(0.9);
  });

  it("is dark behind a system that was down when the visitor came in", () => {
    const light = Array.from({ length: LAMPS }, () => new Vector2(1, 0));
    const lamps = new Lamps(light, false);
    const shapes = [-4, 0, 4].map((x) => ({ x, z: 0 }));
    const nodes = shapes.map(() => new Vector4(0, 1, 0, 1));
    // The camera comes in from the side and ends in front.
    for (let t = 0; t < 4; t += FRAME)
      lamps.step(FRAME, { x: Math.max(0, 6 - t * 3), z: 9 }, shapes, nodes, [true, true, true]);
    for (const l of light.slice(4, 10)) expect(l.x).toBeLessThan(0.05);
  });

  it("runs hot around a service that cannot keep up", () => {
    const { light, nodes, run } = hall();
    nodes[2]!.set(1, 0, 1, 1);
    run(4);
    expect(light[9]!.y).toBeGreaterThan(0.8);
    expect(light[4]!.y).toBeLessThan(0.1);
  });

  describe("in a power cut", () => {
    it("goes out everywhere, and comes back from the left, lamp by lamp", () => {
      const { light, lamps, run } = hall();
      run(3);
      expect(lamps.powered).toBe(LAMPS);
      lamps.cut();
      run(0.1);
      // The surge.
      expect(light[7]!.x).toBeGreaterThan(1.3);
      run(1);
      expect(lamps.powered).toBe(0);
      for (const l of light) expect(l.x).toBeLessThan(0.05);
      run(2.8);
      expect(light[1]!.x).toBeGreaterThan(0.8);
      expect(light[12]!.x).toBeLessThan(0.05);
      expect(lamps.powered).toBeGreaterThan(3);
      run(4);
      for (const l of light) expect(l.x).toBeCloseTo(1, 1);
      for (const l of light) expect(l.y).toBeLessThan(0.1);
      expect(lamps.powered).toBe(LAMPS);
    });

    it("lets each lamp dip once, never flash", () => {
      const { light, lamps, run } = hall();
      run(3);
      lamps.cut();
      run(0.3);
      let rises = 0;
      let low = light[6]!.x;
      let rising = false;
      for (let t = 0; t < 6; t += FRAME) {
        run(FRAME / 2);
        const now = light[6]!.x;
        if (!rising && now > low + 0.1) [rising, rises] = [true, rises + 1];
        if (now < low) [rising, low] = [false, now];
        else if (rising) low = now;
      }
      expect(rises).toBeLessThanOrEqual(2);
    });

    it("leaves the lamps behind the store off while it is down", () => {
      const { light, lamps, run } = hall();
      run(3);
      lamps.cut();
      run(6, 2);
      expect(light[8]!.x).toBeLessThan(0.1);
      expect(light[2]!.x).toBeGreaterThan(0.9);
    });
  });
});
