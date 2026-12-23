import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { crossing, lampOver, Shade } from "./shade";
import { createUniforms } from "./uniforms";

const lookAt = (from: THREE.Vector3, to: THREE.Vector3) =>
  new THREE.Ray(from, to.clone().sub(from).normalize());

describe("a hand in the light", () => {
  const eye = new THREE.Vector3(0, 3, 12);
  const aim = new THREE.Vector4(1, 3, 0.5, 1);
  const lamp = lampOver(aim, 0, new THREE.Vector3());
  const between = (t: number) => lamp.clone().lerp(new THREE.Vector3(aim.x, aim.y, aim.z), t);

  function held(sight: THREE.Ray | undefined, seconds = 1, aims = [aim]) {
    const uniforms = createUniforms();
    const all = Array.from({ length: 8 }, (_, i) => aims[i] ?? new THREE.Vector4());
    const shade = new Shade(uniforms);
    for (let t = 0; t < seconds; t += 1 / 60) shade.step(1 / 60, all, sight);
    return { uniforms, shade, all };
  }

  it("finds where a line of sight passes the light", () => {
    const at = new THREE.Vector3();
    const end = between(1);
    const { along, gap } = crossing(lookAt(eye, between(0.4)), lamp, end, at);
    expect(along).toBeCloseTo(0.4);
    expect(gap).toBeCloseTo(0);
    expect(at.distanceTo(between(0.4))).toBeCloseTo(0);
    // Half a metre to the side of it.
    const beside = between(0.4).add(new THREE.Vector3(0.5, 0, 0));
    expect(crossing(lookAt(eye, beside), lamp, end, at).gap).toBeGreaterThan(0.3);
  });

  it("takes the light of the shape below it, and of no other", () => {
    const far = new THREE.Vector4(-3, 3, 0, 1);
    const { uniforms } = held(lookAt(eye, between(0.4)), 1, [aim, far]);
    expect(uniforms.uShade.value).toEqual([1, 0, 0, 0, 0, 0, 0, 0]);
  });

  it("means the shape itself when it is on it", () => {
    expect(held(lookAt(eye, between(1))).uniforms.uShade.value[0]).toBe(0);
  });

  it("does nothing where no light is on", () => {
    const off = new THREE.Vector4(aim.x, aim.y, aim.z, 0);
    expect(held(lookAt(eye, between(0.4)), 1, [off]).uniforms.uShade.value[0]).toBe(0);
  });

  it("gives the light back once it is gone", () => {
    const { uniforms, shade, all } = held(lookAt(eye, between(0.4)));
    shade.step(1 / 60, all, undefined);
    expect(uniforms.uShade.value[0]).toBeLessThan(1);
    for (let i = 0; i < 30; i++) shade.step(1 / 60, all, undefined);
    expect(uniforms.uShade.value[0]).toBe(0);
  });
});
