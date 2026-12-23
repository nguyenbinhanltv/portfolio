import { describe, expect, it } from "vitest";
import { findSystem } from "../content/systems";
import { advance, createWorld, toggleOutage } from "../sim/engine";
import { Twin } from "../sim/twin";
import { Other } from "./other";
import { createUniforms } from "./uniforms";

const controls = { load: 6, autoscale: true };

function setUp() {
  const world = createWorld(findSystem("warranty"));
  const uniforms = createUniforms();
  world.def.nodes.forEach((n, i) => uniforms.uN.value[i]!.set(0, 0, 0, n.min));
  for (let t = 0; t < 5; t += 0.05) advance(world, controls, 0.05);
  const other = new Other(uniforms, 40, false);
  const run = (seconds: number, twin?: Twin) => {
    for (let t = 0; t < seconds; t += 1 / 60) {
      advance(world, controls, 1 / 60);
      twin?.step(controls, 1 / 60);
      other.step(1 / 60, world, "wide");
    }
  };
  return { world, uniforms, other, run };
}

describe("the system in the water", () => {
  it("leaves the numbers of the hall alone", () => {
    const { world, uniforms, other, run } = setUp();
    const before = JSON.stringify(uniforms);
    toggleOutage(world, "work");
    const twin = new Twin(world, "bull");
    other.show(twin);
    run(3, twin);
    expect(JSON.stringify(uniforms)).toBe(before);
  });

  it("shows its own numbers while the mirror picture is drawn", () => {
    const { world, uniforms, other, run } = setUp();
    toggleOutage(world, "work");
    const twin = new Twin(world, "bull");
    other.show(twin);
    run(4, twin);
    const queue = world.def.nodes.findIndex((n) => n.id === "bull");
    let drawn = false;
    other.draw(() => {
      drawn = true;
      // A bare cable in place of the queue, red light, and calls that pile up.
      expect(uniforms.uCable.value[queue]).toBe(1);
      expect(uniforms.uGlow.value.z).toBeLessThan(0.3);
      expect(other.knot.mesh.visible).toBe(true);
    });
    expect(drawn).toBe(true);
    expect(uniforms.uCable.value[queue]).toBe(0);
    expect(other.knot.mesh.visible).toBe(false);
  });

  it("turns back into a mirror", () => {
    const { world, other, run } = setUp();
    toggleOutage(world, "work");
    const twin = new Twin(world, "bull");
    other.show(twin);
    run(3, twin);
    expect(other.level).toBeGreaterThan(0.9);
    other.show(undefined);
    run(6);
    expect(other.shows).toBe(false);
  });
});
