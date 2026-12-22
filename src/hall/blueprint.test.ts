import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { Blueprint } from "./blueprint";
import { createUniforms } from "./uniforms";

const FRAME = 1 / 60;

function setUp({ calm = false, aspect = 16 / 9 } = {}) {
  const camera = new THREE.PerspectiveCamera(46, aspect, 0.4, 90);
  camera.position.set(0, 3, 12);
  camera.lookAt(0, 3, 0);
  camera.updateMatrixWorld();
  const uniforms = { uPlan: { value: createUniforms().uPlan.value } };
  const plan = new Blueprint(uniforms, calm);
  const run = (seconds: number, x = 0, y = 0) => {
    for (let t = 0; t < seconds; t += FRAME) plan.step(FRAME, new THREE.Vector2(x, y), camera);
  };
  const { value } = uniforms.uPlan;
  /** The middle of the drawing on screen. */
  const spot = () => new THREE.Vector3(value.x, value.y, value.z).project(camera);
  return { plan, run, spot, value };
}

describe("the blueprint", () => {
  it("does not exist until a hand holds the hall", () => {
    const { plan, run, value } = setUp();
    run(1, 0.5, 0.2);
    expect(value.w).toBe(0);
    expect(plan.shut).toBe(true);
  });

  it("opens under the hand and follows it", () => {
    const { plan, run, spot, value } = setUp();
    plan.held = true;
    run(FRAME, 0.4, 0.1);
    expect(spot().x).toBeCloseTo(0.4);
    expect(spot().y).toBeCloseTo(0.1);
    run(1, 0.4, 0.1);
    expect(value.w).toBeGreaterThan(4);
    run(1, -0.3, -0.5);
    expect(spot().x).toBeCloseTo(-0.3, 2);
    // Down there it lies on the floor.
    expect(value.y).toBeCloseTo(0, 2);
  });

  it("shuts where it was let go, and is then gone for good", () => {
    const { plan, run, spot, value } = setUp();
    plan.held = true;
    run(1, 0.4, 0.1);
    plan.held = false;
    run(0.1, -0.9, 0.1);
    expect(spot().x).toBeCloseTo(0.4, 2);
    run(1, -0.9, 0.1);
    expect(value.w).toBe(0);
    expect(plan.shut).toBe(true);
    // The next one begins under the new hand.
    plan.held = true;
    run(FRAME, -0.9, 0.1);
    expect(spot().x).toBeCloseTo(-0.9, 2);
  });

  it("does not grow for visitors who want less motion", () => {
    const { plan, run, value } = setUp({ calm: true });
    plan.held = true;
    run(FRAME);
    const { w } = value;
    run(1);
    expect(value.w).toBeCloseTo(w);
    plan.held = false;
    run(FRAME);
    expect(value.w).toBe(0);
  });

  it("is smaller on upright phones", () => {
    const size = (aspect: number) => {
      const { plan, run, value } = setUp({ aspect });
      plan.held = true;
      run(2);
      return value.w;
    };
    expect(size(0.46)).toBeLessThan(size(1.78) * 0.8);
  });
});
