import * as THREE from "three";
import { expect, test } from "vitest";
import { systems } from "../content/systems";
import { HEIGHT, nodeScale } from "./shapes";
import { glassFor, Shells } from "./shells";
import { createUniforms } from "./uniforms";

test.each(systems)("$slug fills every shape from the bottom up", (def) => {
  const geometry = glassFor(def, "wide");
  const position = geometry.getAttribute("position");
  const level = geometry.getAttribute("aLevel");
  const owner = geometry.getAttribute("aOwner");
  expect(position.count).toBeGreaterThan(0);
  for (let i = 0; i < position.count; i++) {
    const node = def.nodes[owner.getX(i)]!;
    expect(node.kind).not.toBe("external");
    // The dots use the full height of the shape, so both must agree on where the level is.
    const height = position.getY(i) / (HEIGHT[node.kind] * nodeScale("wide")) + 0.5;
    expect(Math.abs(height - level.getX(i))).toBeLessThan(0.04);
  }
});

test("draws far sides before near sides, each with a shader that never changes", () => {
  const { meshes } = new Shells(createUniforms());
  expect(meshes.map((m) => m.material.side)).toEqual([THREE.BackSide, THREE.FrontSide]);
  expect(meshes[0]!.renderOrder).toBeLessThan(meshes[1]!.renderOrder);
  expect(meshes[0]!.material.uniforms.uN).toBe(meshes[1]!.material.uniforms.uN);
});
