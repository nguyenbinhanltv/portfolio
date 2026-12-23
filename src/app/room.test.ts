import { describe, expect, it } from "vitest";
import { findRoom } from "./room";

const size = { wide: 160, tall: 22 };
const edge = { right: 390, bottom: 740 };
const box = (left: number, right: number, top: number, bottom: number) => ({
  left,
  right,
  top,
  bottom,
});

describe("finding room for the line on the water", () => {
  it("stays where it belongs while nothing is there", () => {
    expect(findRoom({ x: 200, y: 500 }, size, [], [], edge)).toEqual({ x: 200, y: 500 });
  });

  it("goes below a name", () => {
    const { x, y } = findRoom({ x: 200, y: 580 }, size, [box(120, 180, 570, 586)], [], edge)!;
    expect(x).toBe(200);
    expect(y - size.tall / 2).toBeGreaterThan(586);
  });

  it("goes to the right of a text", () => {
    const { x, y } = findRoom({ x: 200, y: 580 }, size, [], [box(16, 134, 570, 590)], edge)!;
    expect(y).toBe(580);
    expect(x - size.wide / 2).toBeGreaterThan(134);
  });

  it("steps aside for a text that a name pushed it into", () => {
    const names = [box(150, 210, 560, 576)];
    const texts = [box(16, 134, 580, 600)];
    const { x, y } = findRoom({ x: 200, y: 570 }, size, names, texts, edge)!;
    expect(y - size.tall / 2).toBeGreaterThan(576);
    expect(x - size.wide / 2).toBeGreaterThan(134);
  });

  it("never lies on the controls", () => {
    const { y } = findRoom({ x: 200, y: 900 }, size, [], [], edge)!;
    expect(y + size.tall / 2).toBeLessThanOrEqual(edge.bottom);
  });

  it("gives up where there is no room", () => {
    // A title as wide as the screen, and a name right above the controls.
    expect(findRoom({ x: 200, y: 580 }, size, [], [box(16, 374, 560, 600)], edge)).toBeUndefined();
    expect(findRoom({ x: 200, y: 735 }, size, [box(150, 250, 715, 735)], [], edge)).toBeUndefined();
  });
});
