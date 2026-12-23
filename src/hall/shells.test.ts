import { expect, test } from "vitest";
import { systems } from "../content/systems";
import { HEIGHT, nodeScale } from "./shapes";
import { farThenNear, glassFor } from "./shells";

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

test("draws every triangle inside out, and then every one as it is", () => {
  expect(farThenNear(6)).toEqual([2, 1, 0, 5, 4, 3, 0, 1, 2, 3, 4, 5]);
  const { index, attributes } = glassFor(systems[0]!, "wide");
  expect(index!.count).toBe(attributes.position!.count * 2);
});
