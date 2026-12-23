import * as THREE from "three";
import { beforeEach, describe, expect, it } from "vitest";
import { Shines } from "./shine";
import { createUniforms } from "./uniforms";

const WIDTH = 1440;
const HEIGHT = 860;

describe("the lights that fall on the words", () => {
  const camera = new THREE.PerspectiveCamera(40, WIDTH / HEIGHT, 0.1, 100);
  camera.position.set(0, 2, 12);
  camera.lookAt(0, 2, 0);
  camera.updateMatrixWorld();
  let uniforms: ReturnType<typeof createUniforms>;
  let shines: Shines;
  const read = (dark = 0) => shines.read(3, dark, camera, WIDTH, HEIGHT);
  beforeEach(() => {
    uniforms = createUniforms();
    shines = new Shines(uniforms);
    [-2, 0, 2].forEach((x, i) => uniforms.uC.value[i]!.set(x, 2, 0));
  });

  it("are none while everything works", () => {
    expect(read()).toEqual({ left: 1, lights: [] });
  });

  it("are red from the water under a service that fell", () => {
    uniforms.uN.value[2]!.y = 1;
    const [light, ...others] = read().lights;
    expect(others).toEqual([]);
    expect(light!.x).toBeGreaterThan(WIDTH / 2);
    expect(light!.y).toBeGreaterThan(HEIGHT / 2);
    expect(light!.color[0]).toBeGreaterThan(2 * light!.color[1]);
  });

  it("come from the middle of all that fell", () => {
    uniforms.uN.value[0]!.y = uniforms.uN.value[2]!.y = 1;
    expect(read().lights[0]!.x).toBeCloseTo(WIDTH / 2);
  });

  it("are not red while the shapes are dust", () => {
    uniforms.uN.value[2]!.y = 1;
    uniforms.uAway.value = 1;
    expect(read().lights).toEqual([]);
  });

  it("leave the words readable in a power cut", () => {
    expect(read(0.3).left).toBe(1);
    expect(read(1).left).toBeGreaterThan(0.4);
    expect(read(1).left).toBeLessThan(0.6);
  });

  it("put lightning over the glow, and darken what it misses", () => {
    uniforms.uN.value[2]!.y = 1;
    uniforms.uFlash.value = 1.4;
    uniforms.uStrike.value.set(2, 2, 0, 0);
    const { left, lights } = read();
    expect(left).toBeLessThan(0.7);
    expect(lights.map((l) => l.color[1] > 200)).toEqual([true, false]);
    expect(lights[0]!.power).toBe(1);
  });

  it("do not come from behind the visitor", () => {
    uniforms.uFlash.value = 1;
    uniforms.uStrike.value.set(0, 2, 20, 0);
    expect(read().lights).toEqual([]);
  });
});
