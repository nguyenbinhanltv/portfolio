import { expect, test } from "vitest";
import { systems } from "../content/systems";
import { HEIGHT, nodeScale } from "./shapes";
import { Shells } from "./shells";
import { createUniforms } from "./uniforms";

test.each(systems)("$slug fills every shape from the bottom up", (def) => {
  const shells = new Shells(createUniforms());
  shells.show(def, "wide");
  const geometry = shells.mesh.geometry;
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
