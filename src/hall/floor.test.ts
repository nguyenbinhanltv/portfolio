import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { floorOnScreen } from "./floor";

const camera = (height: number, look: number, back = 12) => {
  const c = new THREE.PerspectiveCamera(50, 16 / 9, 0.4, 90);
  c.position.set(0, height, back);
  c.lookAt(0, look, 0);
  c.updateMatrixWorld();
  return c;
};
const share = (c: THREE.PerspectiveCamera) => floorOnScreen(c, new THREE.Vector3());

describe("the part of the screen that needs a mirror picture", () => {
  it("is about half for a level look", () => {
    expect(share(camera(1.6, 1.6))).toBeGreaterThan(0.45);
    expect(share(camera(1.6, 1.6))).toBeLessThan(0.6);
  });
  it("shrinks when the camera looks up, and is everything from above", () => {
    expect(share(camera(1, 5))).toBeLessThan(share(camera(1, 1)));
    expect(share(camera(14, 0, 4))).toBe(1);
  });
  it("covers every place on the floor, wherever the camera stands", () => {
    const at = new THREE.Vector3();
    for (const [height, look, back] of [
      [0.8, 0.8, 12.8],
      [1.9, 3.5, 12.6],
      [5.6, 3.1, 12.4],
      [2, 3, 6],
    ] as const) {
      const c = camera(height, look, back);
      const top = share(c);
      for (let r = 0; r <= 15.2; r += 0.95)
        for (let a = 0; a < 6.28; a += 0.13) {
          at.set(Math.sin(a) * r, 0, Math.cos(a) * r).applyMatrix4(c.matrixWorldInverse);
          if (at.z > -c.near) continue;
          at.applyMatrix4(c.projectionMatrix);
          if (Math.abs(at.x) <= 1 && at.y <= 1) expect(at.y * 0.5 + 0.5).toBeLessThan(top);
        }
    }
  });
});
