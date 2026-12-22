import { expect, test } from "vitest";
import { findSystem } from "../content/systems";
import { neighbours, pick, type Target } from "./pick";

const at = (id: string, x: number, y: number): Target => ({
  id,
  x,
  y,
  halfWidth: 50,
  halfHeight: 40,
});

test("finds the shape under the pointer, and nothing between shapes", () => {
  const targets = [at("a", 100, 100), at("b", 300, 100)];
  expect(pick(targets, 120, 110)).toBe("a");
  expect(pick(targets, 200, 100)).toBeUndefined();
});

test("prefers the nearer middle where two shapes overlap", () => {
  const targets = [at("a", 100, 100), at("b", 150, 100)];
  expect(pick(targets, 130, 100)).toBe("b");
  expect(pick(targets, 120, 100)).toBe("a");
});

test("traces a node to everything it talks to, in both directions", () => {
  const def = findSystem("warranty");
  for (const { from, to } of def.links) {
    expect(neighbours(def, from).has(to)).toBe(true);
    expect(neighbours(def, to).has(from)).toBe(true);
  }
  expect(neighbours(def, "nobody")).toEqual(new Set(["nobody"]));
});
