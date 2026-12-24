import { describe, expect, it } from "vitest";
import { EMPTY, LANTERN, paint, SIDE } from "../hall/forms/art";
import { answer } from "../app/review";
import { check, SPRITES } from "./sprites";

describe("the sprites to review", () => {
  it("are 16 by 16 pixels in the colours of the board", () => {
    for (const { art } of SPRITES) expect(art).toMatch(new RegExp(`^[.#o*]{${SIDE * SIDE}}$`));
  });

  it("are ready or have exactly one fault, half of them each", () => {
    const faults = SPRITES.map(({ name, art }) => [name, ...check(art).map(({ says }) => says)]);
    expect(faults).toEqual([
      ["Potion", "Row 11, column 13: the outline is open."],
      ["Sword"],
      ["Mushroom", "Row 7, column 8: a pixel is missing."],
      ["Key"],
    ]);
  });

  it("are ready once the pixel at the fault is there", () => {
    const mend = { Potion: "#", Mushroom: "*" } as const;
    for (const { name, art } of SPRITES)
      for (const { cell } of check(art))
        expect(check(paint(art, [cell], mend[name as keyof typeof mend]))).toEqual([]);
  });
});

describe("the answer to a decision", () => {
  it("says who was right, and always what the check found", () => {
    const fault = "Row 1, column 1: a pixel is missing.";
    expect(answer("back", fault)).toBe(`Good catch. ${fault}`);
    expect(answer("ok", fault)).toBe(`This one had a fault. ${fault}`);
    expect(answer("ok")).toContain("Right.");
    expect(answer("back")).not.toContain("Right.");
    for (const sent of ["ok", "back"] as const) expect(answer(sent)).toContain("no fault");
  });
});

describe("the check", () => {
  it("finds nothing in the lantern of the project, nor in an empty picture", () => {
    expect(check(LANTERN)).toEqual([]);
    expect(check(EMPTY)).toEqual([]);
  });

  it("counts the edge of the picture as the outside", () => {
    expect(check(paint(EMPTY, [0], "*")).map(({ cell }) => cell)).toEqual([1, SIDE]);
    expect(check(paint(EMPTY, [0], "#"))).toEqual([]);
  });
});
