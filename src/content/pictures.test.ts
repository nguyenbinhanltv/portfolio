import { expect, it } from "vitest";
import { FORMS } from "../hall/forms/registry";
import { PICTURES } from "./pictures";
import { systems } from "./systems";

it("has a picture for every page to share, and no others", () => {
  const files = Object.keys(import.meta.glob("/public/share/*"));
  // Missing one? Run `pnpm pictures <name>`.
  expect(files.sort()).toEqual(
    Object.keys(PICTURES)
      .map((name) => `/public/share/${name}.jpg`)
      .sort(),
  );
  for (const name of [...systems.map(({ slug }) => slug), ...Object.keys(FORMS)])
    expect(PICTURES).toHaveProperty(name);
});

it("says what each of them shows, and never the same twice", () => {
  const said = Object.values(PICTURES);
  expect(new Set(said).size).toBe(said.length);
  for (const text of said) {
    expect(text).not.toMatch(/undefined/);
    expect(text.length).toBeLessThan(140);
  }
});
