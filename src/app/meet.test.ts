import { describe, expect, it } from "vitest";
import { placeCard } from "./meet";

const box = (left: number, top: number, right: number, bottom: number) => ({
  left,
  top,
  right,
  bottom,
});
const card = { wide: 200, tall: 70 };
const screen = { right: 1280, bottom: 640 };
const name = box(500, 400, 580, 420);

describe("the place of a card", () => {
  it("is under the name, in the middle", () => {
    expect(placeCard(card, name, 300, [], screen)).toEqual({ x: 440, y: 422 });
  });
  it("steps aside for the words of the page", () => {
    const title = box(50, 440, 460, 540);
    const { x, y } = placeCard(card, name, 300, [title], screen);
    expect(y).toBe(422);
    expect(x).toBeGreaterThan(title.right);
    // A title that ends above or beside it is not in the way.
    expect(placeCard(card, name, 300, [box(50, 300, 460, 400)], screen).x).toBe(440);
  });
  it("stands over the shape where there is no room below", () => {
    expect(placeCard(card, name, 300, [box(50, 440, 900, 540)], screen)).toEqual({
      x: 440,
      y: 228,
    });
    expect(placeCard(card, box(500, 580, 580, 600), 480, [], screen).y).toBe(408);
  });
  it("stays on the screen", () => {
    expect(placeCard(card, box(0, 400, 60, 420), 300, [], screen).x).toBe(8);
    expect(placeCard(card, box(1230, 400, 1280, 420), 300, [], screen).x).toBe(1072);
  });
});
