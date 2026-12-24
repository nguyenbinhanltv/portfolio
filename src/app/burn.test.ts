import { expect, it } from "vitest";
import { BURNS, FIRST } from "../hall/forms/burns";
import { FORMS } from "../hall/forms/registry";
import { createUniforms } from "../hall/uniforms";
import { next, says } from "./burn";

it("burns four memories in turn, then gives all of them back", () => {
  expect([0, 1, 2, 3, 4].map(next)).toEqual([...BURNS.map(() => "Burn a memory"), "Remember"]);
  const words = [0, 1, 2, 3, 4].map(says);
  expect(new Set(words).size).toBe(5);
  BURNS.forEach((name, i) => expect(words[i + 1]).toContain(name));
  // One line on a phone.
  for (const line of words) expect(line.length).toBeLessThanOrEqual(46);
});

it("starts the fire at the memory in the middle of the fan", () => {
  expect(FIRST[0]).toBeCloseTo(0, 6);
  expect(FIRST[1]).toBeLessThan(FORMS.memories.size.tall);
});

it("has burned nothing before anybody asks for it", () => {
  // A vector of four starts with a 1 at its end, which once took the old man away.
  expect(createUniforms().uBurnt.value.toArray()).toEqual([0, 0, 0, 0]);
});
