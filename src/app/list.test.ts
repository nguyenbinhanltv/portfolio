import { expect, it } from "vitest";
import { nearest } from "./list";

it("picks the row closest to the line, and the upper one when two are as close", () => {
  const rows = [100, 160, 220, 340];
  expect(nearest(rows, -500)).toBe(0);
  expect(nearest(rows, 129)).toBe(0);
  expect(nearest(rows, 131)).toBe(1);
  expect(nearest(rows, 130)).toBe(0);
  expect(nearest(rows, 9999)).toBe(3);
});
