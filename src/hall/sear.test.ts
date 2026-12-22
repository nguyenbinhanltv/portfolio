import { describe, expect, it } from "vitest";
import { findSystem } from "../content/systems";
import { createWorld, GIVES_WAY } from "../sim/engine";
import { Sear } from "./sear";
import { createUniforms } from "./uniforms";

const make = (still = false) => {
  const uniforms = createUniforms();
  const world = createWorld(findSystem("warranty"));
  const store = world.def.nodes.findIndex((n) => n.id === "pg");
  uniforms.uC.value[store]!.set(1, 4, 0);
  const sear = new Sear(uniforms, still);
  const go = (seconds: number, exact = false) => {
    for (let t = 0; t < seconds; t += 1 / 30) sear.step(1 / 30, world, exact);
  };
  return { uniforms, world, store, sear, go, pg: world.nodes.pg! };
};

describe("a store that runs hot", () => {
  it("stays dark while it has nothing to bear", () => {
    const { uniforms, sear, go } = make();
    go(1);
    expect(uniforms.uSear.value.y).toBe(0);
    expect(sear.fire.power).toBe(0);
  });

  it("glows more the closer it is to giving way, and throws light from its place", () => {
    const { uniforms, store, sear, go, pg } = make();
    let last = 0;
    for (const share of [0.3, 0.6, 1]) {
      pg.strain = GIVES_WAY * share;
      go(1);
      expect(uniforms.uSear.value.x).toBe(store);
      expect(sear.fire.power).toBeGreaterThan(last);
      last = sear.fire.power;
    }
    expect(sear.fire.at.y).toBe(4);
  });

  it("cools down after it fell, and lights the hall from the water", () => {
    const { uniforms, store, sear, go, pg } = make();
    pg.strain = GIVES_WAY;
    go(1);
    Object.assign(pg, { strain: 0, down: 4 });
    uniforms.uN.value[store]!.y = 1;
    go(0.2);
    expect(uniforms.uSear.value.y).toBeGreaterThan(0.5);
    expect(sear.fire.at.y).toBeLessThan(1);
    go(5);
    expect(uniforms.uSear.value.y).toBe(0);
    expect(sear.fire.power).toBe(0);
  });

  it("follows a replay at once, both ways", () => {
    const { uniforms, sear, world, pg } = make();
    for (const share of [0.8, 0.2, 1]) {
      pg.strain = GIVES_WAY * share;
      sear.step(1e-4, world, true);
      expect(uniforms.uSear.value.y).toBeCloseTo(share);
    }
  });
});
