import { Vector3 } from "three";
import { describe, expect, it } from "vitest";
import { findSystem } from "../content/systems";
import { createWorld } from "../sim/engine";
import { Blaze, newFire } from "./blaze";
import { createUniforms } from "./uniforms";

const world = createWorld(findSystem("warranty"));

function setUp(still = false) {
  const uniforms = createUniforms();
  const blaze = new Blaze(uniforms, still);
  const [sparks, knot] = [newFire(), newFire()];
  const run = (seconds: number, each = () => {}) => {
    for (let t = 0; t < seconds; t += 1 / 60) {
      uniforms.uT.value += 1 / 60;
      blaze.step(1 / 60, [sparks, knot], world, "wide");
      each();
    }
  };
  return { uniforms, sparks, knot, run };
}

describe("the light of trouble", () => {
  it("is dark while all is well, and goes out again", () => {
    const { uniforms, sparks, run } = setUp();
    run(1);
    expect(uniforms.uBlaze.value.w).toBe(0);
    sparks.power = 1;
    run(2);
    expect(uniforms.uBlaze.value.w).toBeGreaterThan(0.85);
    sparks.power = 0;
    run(3);
    expect(uniforms.uBlaze.value.w).toBe(0);
  });

  it("hangs where the most trouble is", () => {
    const { uniforms, sparks, knot, run } = setUp();
    Object.assign(sparks, { power: 0.3 }).at.set(-3, 3, 0);
    Object.assign(knot, { power: 0.8 }).at.set(3, 2, 0);
    run(2);
    expect(uniforms.uBlaze.value.x).toBeCloseTo(3, 0);
    knot.power = 0;
    run(3);
    expect(uniforms.uBlaze.value.x).toBeCloseTo(-3, 0);
  });

  it("never flickers enough to harm anybody", () => {
    const { uniforms, sparks, run } = setUp();
    sparks.power = 1;
    run(3);
    let [least, most] = [Infinity, 0];
    run(20, () => {
      least = Math.min(least, uniforms.uBlaze.value.w);
      most = Math.max(most, uniforms.uBlaze.value.w);
    });
    // A flash counts from a tenth of the full brightness on. The hall stays far below that.
    expect((most - least) / most).toBeLessThan(0.15);
  });

  it("holds still for visitors who want less motion", () => {
    const { uniforms, sparks, run } = setUp(true);
    sparks.power = 1;
    sparks.at.set(-2, 3, 0);
    run(4);
    const before = new Vector3().copy(uniforms.uBlaze.value);
    run(1);
    expect(before.distanceTo(new Vector3().copy(uniforms.uBlaze.value))).toBeLessThan(1e-6);
  });

  it("throws no shadow of a service that lies on the floor", () => {
    const { uniforms, sparks, run } = setUp();
    sparks.power = 1;
    const i = world.def.nodes.findIndex((n) => n.id === "work");
    run(0.1);
    const all = uniforms.uStand.value;
    expect(all).toBe(world.def.nodes.length);
    world.nodes.work!.down = 5;
    uniforms.uN.value[i]!.y = 1;
    run(0.1);
    expect(uniforms.uStand.value).toBe(all - 1);
    world.nodes.work!.down = 0;
  });
});
