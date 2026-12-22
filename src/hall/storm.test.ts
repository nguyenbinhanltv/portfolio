import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { flashAt, Storm, THUNDER } from "./storm";
import { createUniforms } from "./uniforms";

describe("lightning", () => {
  it("flashes no more than twice, and is over soon", () => {
    let rises = 0;
    let rising = false;
    for (let t = 0, last = 0; t < 2; t += 1 / 60) {
      const now = flashAt(t);
      if (now > last + 0.05 && !rising) rises++;
      rising = now > last;
      last = now;
    }
    expect(rises).toBeLessThanOrEqual(2);
    expect(flashAt(0)).toBeGreaterThan(1);
    expect(flashAt(0.8)).toBeLessThan(0.05);
    expect(flashAt(2)).toBe(0);
  });

  const storm = (rain: number) => {
    const uniforms = createUniforms();
    uniforms.uRain.value = rain;
    return { uniforms, storm: new Storm(uniforms) };
  };

  it("needs a downpour", () => {
    for (const [rain, bright] of [
      [0, false],
      [THUNDER - 0.05, false],
      [1, true],
    ] as const) {
      const { uniforms, storm: s } = storm(rain);
      expect(s.strike(new THREE.Vector3())).toBe(bright);
      s.step(1 / 60);
      expect(uniforms.uFlash.value > 1).toBe(bright);
    }
  });

  it("takes a rest, however many services fail", () => {
    const { uniforms, storm: s } = storm(1);
    let flashes = 0;
    for (let i = 0; i < 60 * 2.9; i++) {
      s.strike(new THREE.Vector3(i));
      s.step(1 / 60);
      if (uniforms.uFlash.value > 1) flashes++;
    }
    expect(flashes).toBeLessThan(4);
    expect(uniforms.uStrike.value.x).toBe(0);
  });
});
