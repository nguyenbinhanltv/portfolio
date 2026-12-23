import { describe, expect, it } from "vitest";
import { Projectors } from "./projectors";
import { createUniforms } from "./uniforms";

function hung(count: number) {
  const uniforms = createUniforms();
  uniforms.uForm.value = 1;
  uniforms.uC.value.forEach((c, i) => i < count && c.set(i - 2, 3, 0));
  const projectors = new Projectors(uniforms);
  const run = (seconds: number, shapes = count) => {
    for (let t = 0; t < seconds; t += 1 / 60) projectors.step(1 / 60, shapes, "wide");
  };
  return { uniforms, projectors, run };
}

describe("projectors", () => {
  it("light every shape, and nothing else", () => {
    const { uniforms, projectors, run } = hung(3);
    run(1);
    expect(projectors.aims.map((a) => a.w)).toEqual([1, 1, 1, 0, 0, 0, 0, 0]);
    expect(projectors.aims[1]!.x).toBe(uniforms.uC.value[1]!.x);
  });

  it("go on one after another while the first system takes shape", () => {
    const { uniforms, projectors, run } = hung(4);
    uniforms.uForm.value = 0.1;
    run(1);
    expect(projectors.aims.slice(0, 4).map((a) => a.w)).toEqual([1, 0, 0, 0]);
  });

  it("only turn to another shape in the dark", () => {
    const { uniforms, projectors, run } = hung(2);
    run(1);
    const before = projectors.aims[0]!.x;
    uniforms.uC.value[0]!.set(9, 2, 1);
    uniforms.uMix.value = 0;
    run(0.05);
    expect(projectors.aims[0]!.w).toBeGreaterThan(0);
    expect(projectors.aims[0]!.x).toBe(before);
    run(0.5);
    // The new shape has not gathered yet.
    expect(projectors.aims[0]).toMatchObject({ x: 9, w: 0 });
    uniforms.uMix.value = 1;
    run(1);
    expect(projectors.aims[0]!.w).toBe(1);
  });

  it("are not drawn while none of them is on", () => {
    const { projectors, run } = hung(2);
    run(1);
    expect(projectors.mesh.visible).toBe(true);
    run(0.5, 0);
    expect(projectors.mesh.visible).toBe(false);
  });
});
