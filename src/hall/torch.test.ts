import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { reachOf, search, Torch } from "./torch";

const FRAME = 1 / 60;

function setUp(calm = false) {
  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.4, 90);
  camera.position.set(0, 3, 12);
  camera.lookAt(0, 3, 0);
  camera.updateMatrixWorld();
  const uniforms = {
    uTorch: { value: new THREE.Vector4(0, 0, -1, 0) },
    uTorchAt: { value: new THREE.Vector3() },
    uT: { value: 0 },
  };
  const torch = new Torch(uniforms, calm);
  const run = (seconds: number, dark: number, pointer?: THREE.Vector2) => {
    for (let t = 0; t < seconds; t += FRAME) {
      uniforms.uT.value += FRAME;
      torch.step(FRAME, dark, pointer, camera);
    }
  };
  /** Where the middle of the light meets the wall or the floor, on screen. */
  const spot = () => {
    const { x, y, z } = uniforms.uTorch.value;
    const ray = new THREE.Vector3(x, y, z);
    const at = uniforms.uTorchAt.value;
    return ray.multiplyScalar(reachOf(at, ray)).add(at).project(camera);
  };
  return { uniforms, run, spot };
}

describe("the torch", () => {
  it("stays off while the lamps are on, and when only some of them are out", () => {
    const { uniforms, run } = setUp();
    run(1, 0);
    expect(uniforms.uTorch.value.w).toBe(0);
    run(1, 0.4);
    expect(uniforms.uTorch.value.w).toBe(0);
  });

  it("comes on in the dark, breaks contact once, and goes out with the light", () => {
    const { uniforms, run } = setUp();
    const seen: number[] = [];
    for (let i = 0; i < 60; i++) {
      run(FRAME / 2, 1);
      seen.push(uniforms.uTorch.value.w);
    }
    const breaks = seen.filter((w, i) => i > 0 && w === 0 && seen[i - 1]! > 0).length;
    expect(breaks).toBe(1);
    expect(seen.at(-1)).toBeGreaterThan(0.95);
    run(1.5, 0);
    expect(uniforms.uTorch.value.w).toBe(0);
  });

  it("lights what the visitor points at", () => {
    const { run, spot } = setUp();
    for (const [x, y] of [
      [0.5, 0.3],
      [-0.6, 0.1],
      [0.2, -0.6],
    ] as const) {
      run(1.5, 1, new THREE.Vector2(x, y));
      expect(spot().x).toBeCloseTo(x, 1);
      expect(spot().y).toBeCloseTo(y, 1);
    }
  });

  it("does not tremble, search or break contact without motion", () => {
    const { uniforms, run } = setUp(true);
    run(FRAME / 2, 1);
    const first = uniforms.uTorch.value.clone();
    expect(first.w).toBe(1);
    run(3, 1);
    expect(uniforms.uTorch.value.equals(first)).toBe(true);
  });

  it("searches inside the picture", () => {
    for (let t = 0; t < 120; t += 0.5) {
      const { x, y } = search(t);
      expect(Math.abs(x)).toBeLessThan(0.8);
      expect(y).toBeGreaterThan(-0.2);
      expect(y).toBeLessThan(0.65);
    }
  });
});

describe("the way to the wall", () => {
  it("ends at the far side of the ring, at the floor, or at the roof", () => {
    const eye = { x: 0, y: 3, z: 12 };
    expect(reachOf(eye, { x: 0, y: 0, z: -1 })).toBeCloseTo(24.2, 1);
    expect(reachOf(eye, { x: 0, y: -1, z: 0 })).toBeCloseTo(3, 5);
    expect(reachOf(eye, { x: 0, y: 1, z: 0 })).toBeCloseTo(9, 5);
  });

  it("is never endless", () => {
    expect(reachOf({ x: 0, y: 3, z: 40 }, { x: 0, y: 0, z: 1 })).toBe(40);
  });
});
