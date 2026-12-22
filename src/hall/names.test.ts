import { describe, expect, it } from "vitest";
import { settle, type Name } from "./names";
import type { Target } from "./pick";

const name = (x: number, y: number, wide = 80, tall = 34): Name => ({
  x,
  y,
  wide,
  tall,
  dx: 0,
  dy: 0,
});
const shape = (id: string, x: number, y: number, half = 30): Target => ({
  id,
  x,
  y,
  halfWidth: half,
  halfHeight: half,
});
const rows = (n: Name) => ({
  left: n.x + n.dx - n.wide / 2,
  right: n.x + n.dx + n.wide / 2,
  top: n.y + n.dy,
  bottom: n.y + n.dy + n.tall,
});
const touch = (a: Name, b: Name) => {
  const [p, q] = [rows(a), rows(b)];
  return p.left < q.right && q.left < p.right && p.top < q.bottom && q.top < p.bottom;
};

describe("names", () => {
  it("stay under their shapes when nothing is in the way", () => {
    const names = [name(200, 100), name(500, 100)];
    settle(names, [shape("a", 200, 60), shape("b", 500, 60)], 1000);
    for (const { dx, dy } of names) expect([dx, dy]).toEqual([0, 0]);
  });

  it("move apart when two of them meet", () => {
    const names = [name(200, 100), name(262, 110)];
    settle(names, [shape("a", 200, 60), shape("b", 262, 60)], 1000);
    expect(touch(names[0]!, names[1]!)).toBe(false);
    for (const { dx, dy } of names) expect(Math.hypot(dx, dy)).toBeLessThan(65);
  });

  it("make way for another shape, but may touch their own", () => {
    const names = [name(200, 100), name(150, 400)];
    settle(names, [shape("a", 200, 75), shape("b", 150, 130)], 1000);
    expect(rows(names[0]!).left).toBeGreaterThanOrEqual(180);
    expect([names[1]!.dx, names[1]!.dy]).toEqual([0, 0]);
  });

  it("stay on the screen", () => {
    const names = [name(20, 100)];
    settle(names, [shape("a", 20, 60)], 400);
    expect(rows(names[0]!).left).toBeGreaterThanOrEqual(0);
  });

  it("do not move back and forth while the camera drifts", () => {
    const names = [name(200, 100), name(262, 110)];
    const shapes = [shape("a", 200, 60), shape("b", 262, 60)];
    let moves = 0;
    let before = "";
    for (let i = 0; i < 80; i++) {
      names[1]!.x = 262 + Math.sin(i / 5);
      settle(names, shapes, 1000);
      const now = JSON.stringify(names.map(({ dx, dy }) => [dx, dy]));
      if (i > 10 && now !== before) moves++;
      before = now;
    }
    expect(moves).toBeLessThanOrEqual(1);
  });

  it("come home when the place is free again", () => {
    const names = [name(200, 100), name(262, 110)];
    const shapes = [shape("a", 200, 60), shape("b", 262, 60)];
    settle(names, shapes, 1000);
    names[1]!.x = shapes[1]!.x = 600;
    settle(names, shapes, 1000);
    for (const { dx, dy } of names) expect([dx, dy]).toEqual([0, 0]);
  });
});
