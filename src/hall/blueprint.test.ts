import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { Blueprint, developed, exposed } from "./blueprint";
import { createUniforms } from "./uniforms";

const FRAME = 1 / 60;

function setUp({ calm = false, aspect = 16 / 9 } = {}) {
  const camera = new THREE.PerspectiveCamera(46, aspect, 0.4, 90);
  camera.position.set(0, 3, 12);
  camera.lookAt(0, 3, 0);
  camera.updateMatrixWorld();
  const uniforms = createUniforms();
  const plan = new Blueprint(uniforms, calm);
  const run = (seconds: number, x = 0, y = 0) => {
    for (let t = 0; t < seconds; t += FRAME) plan.step(FRAME, new THREE.Vector2(x, y), camera);
  };
  const { value } = uniforms.uPlan;
  /** The middle of the drawing on screen. */
  const spot = () => new THREE.Vector3(value.x, value.y, value.z).project(camera);
  return { plan, run, spot, value, camera, uniforms };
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

  it("is laid bare by lightning, and draws in on what was struck", () => {
    const { plan, camera, uniforms, value } = setUp();
    uniforms.uStrike.value.set(2, 3, 0, 7);
    plan.step(FRAME, new THREE.Vector2(), camera, 0);
    // Every corner of the hall, seen from there.
    expect(value.w).toBeGreaterThan(18);
    expect(value.toArray().slice(0, 3)).toEqual([2, 3, 0]);
    for (let t = 0; t < 3; t += FRAME) expect(exposed(t + FRAME)).toBeLessThanOrEqual(exposed(t));
    plan.step(FRAME, new THREE.Vector2(), camera, 3);
    expect(value.w).toBe(0);
  });

  it("stays with the hand when lightning strikes meanwhile", () => {
    const { plan, run, camera, spot, value } = setUp();
    plan.held = true;
    run(1, 0.4, 0.1);
    const hand = new THREE.Vector2(0.4, 0.1);
    let t = 0;
    for (; t < 0.5; t += FRAME) plan.step(FRAME, hand, camera, t);
    expect(spot().x).toBeCloseTo(0.4, 2);
    // Let go in the middle of it: the drawing shuts and does not jump to the lightning.
    plan.held = false;
    for (let last = value.w; t < 2; t += FRAME, last = value.w) {
      plan.step(FRAME, hand, camera, t);
      expect(value.w).toBeLessThanOrEqual(last);
    }
    expect(plan.shut).toBe(true);
    // The next one shows again.
    plan.step(FRAME, hand, camera, 0);
    expect(value.w).toBeGreaterThan(18);
    expect(plan.shut).toBe(false);
  });

  it("leaves the hall alone for visitors who want less motion", () => {
    const { plan, camera, value } = setUp({ calm: true });
    plan.step(FRAME, new THREE.Vector2(), camera, 0);
    expect(value.w).toBe(0);
  });
});

describe("a print", () => {
  it("covers the hall, stays for the sheet to come, and leaves nothing behind", () => {
    const radii = Array.from({ length: 60 }, (_, i) => developed(i / 20));
    const top = radii.indexOf(Math.max(...radii));
    expect(radii[0]).toBe(0);
    expect(radii[top]).toBeGreaterThan(20);
    // Out, then back, without a second wave.
    for (let i = 1; i < radii.length; i++)
      if (i <= top) expect(radii[i]!).toBeGreaterThanOrEqual(radii[i - 1]!);
      else expect(radii[i]!).toBeLessThanOrEqual(radii[i - 1]!);
    expect(developed(1.2)).toBe(radii[top]);
    expect(developed(3)).toBe(0);
  });

  it("changes nothing in the hall for visitors who asked for less motion", async () => {
    const { plan, run, value } = setUp({ calm: true });
    await plan.print();
    run(0.5);
    expect(value.w).toBe(0);
    expect(plan.shut).toBe(true);
  });

  it("runs out from the middle of the system", () => {
    const { plan, run, value } = setUp();
    void plan.print();
    run(0.5);
    expect(value.x).toBe(0);
    expect(value.w).toBeGreaterThan(3);
    run(3);
    expect(plan.shut).toBe(true);
  });
});
