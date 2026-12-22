import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { seededRandom } from "./random";
import { branches, COOLED, Scar } from "./scar";
import { createUniforms } from "./uniforms";
import { BASIN } from "./water";

describe("the current on the water", () => {
  const all = branches(seededRandom(83));

  it("runs outward from one place and forks", () => {
    const trunks = all.filter((b) => b.from === 0);
    expect(all.length).toBeGreaterThan(trunks.length * 3);
    for (const { points, from } of all) {
      const { x, z } = points[0]!;
      // Along its branches it is never shorter than straight.
      expect(Math.hypot(x, z)).toBeLessThanOrEqual(from + 1e-6);
    }
    for (const { points } of trunks) {
      const { x, z } = points.at(-1)!;
      expect(Math.hypot(x, z)).toBeGreaterThan(1);
    }
  });

  it("stays small enough to draw at once", () => {
    const points = all.reduce((n, b) => n + b.points.length, 0);
    expect(points).toBeLessThan(6000);
    for (const { points } of all)
      for (const { x, z } of points) expect(Math.hypot(x, z)).toBeLessThan(BASIN);
  });
});

describe("what lightning leaves", () => {
  const make = () => {
    const uniforms = createUniforms();
    uniforms.uStrike.value.set(1.2, 3, -0.4, 5);
    const scar = new Scar(uniforms, { value: new THREE.Texture() }, 6);
    const drops: [number, number][] = [];
    const step = (since: number, faint = false) =>
      scar.step(1 / 30, since, faint, (x, z) => drops.push([x, z]));
    return { scar, drops, step };
  };

  it("is gone when nothing has struck for a while", () => {
    const { scar, drops, step } = make();
    for (const since of [Infinity, COOLED + 0.1]) {
      step(since);
      expect(scar.current.visible || scar.steam.visible).toBe(false);
      expect(scar.fire.power).toBe(0);
    }
    expect(drops).toEqual([]);
  });

  it("boils close to the place, glows, and cools down", () => {
    const { scar, drops, step } = make();
    let last = Infinity;
    for (let since = 0.15; since < COOLED; since += 1 / 30) {
      step(since);
      expect(scar.fire.power).toBeLessThanOrEqual(last);
      last = scar.fire.power;
    }
    expect(drops.length).toBeGreaterThan(20);
    for (const [x, z] of drops) expect(Math.hypot(x - 1.2, z + 0.4)).toBeLessThan(0.8);
    expect(last).toBeLessThan(0.01);
  });

  it("follows a hand that moves the time, with less light", () => {
    const { scar, step } = make();
    step(0.5);
    const bright = scar.fire.power;
    step(0.5, true);
    expect(scar.fire.power).toBeLessThan(bright / 2);
    step(COOLED + 1, true);
    expect(scar.steam.visible).toBe(false);
    step(0.2, true);
    expect(scar.steam.visible).toBe(true);
  });
});
