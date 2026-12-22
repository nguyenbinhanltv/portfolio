import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { Iris } from "./iris";

const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.4, 90);
camera.position.set(0, 3, 9);
camera.lookAt(0, 3, 0);
camera.updateMatrixWorld();

function lens() {
  const uIris = { value: new THREE.Vector2(12, 0) };
  const iris = new Iris({ uIris });
  const go = (seconds: number, subject?: THREE.Vector3) => {
    for (let t = 0; t < seconds; t += 1 / 60) iris.step(1 / 60, camera, subject);
  };
  return { iris, go, focus: () => uIris.value.x, wide: () => uIris.value.y };
}

describe("the iris", () => {
  const near = new THREE.Vector3(-1, 3, 3);
  const far = new THREE.Vector3(2, 4, -2);

  it("stays shut while the camera looks at the whole system", () => {
    const { iris, go, wide } = lens();
    go(3);
    expect([iris.open, wide()]).toEqual([0, 0]);
  });

  it("opens on what the camera looks at, and shuts again", () => {
    const { iris, go, focus, wide } = lens();
    go(3, near);
    expect(focus()).toBeCloseTo(6, 1);
    expect(iris.open).toBeGreaterThan(0.99);
    expect(iris.aim.x).toBeLessThan(0.5);
    expect(iris.aim.y).toBeCloseTo(0.5);
    go(4);
    expect([iris.open, wide()]).toEqual([0, 0]);
  });

  it("pulls the focus from one to the other without a jump, and without overshooting", () => {
    const { iris, go, focus } = lens();
    go(3, near);
    let before = focus();
    let aim = iris.aim.x;
    for (let t = 0; t < 2.5; t += 1 / 60) {
      iris.step(1 / 60, camera, far);
      expect(focus()).toBeGreaterThanOrEqual(before - 1e-6);
      expect(focus() - before).toBeLessThan(0.2);
      expect(Math.abs(iris.aim.x - aim)).toBeLessThan(0.05);
      expect(focus()).toBeLessThan(11.01);
      [before, aim] = [focus(), iris.aim.x];
    }
    expect(focus()).toBeCloseTo(11, 1);
  });
});
