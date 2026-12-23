import { expect, it } from "vitest";
import { FORMS } from "../hall/forms/registry";
import { systems } from "./systems";

it("has a picture for every page to share, and no others", () => {
  const files = Object.keys(import.meta.glob("/public/share/*"));
  const names = ["home", "about", ...systems.map(({ slug }) => slug), ...Object.keys(FORMS)];
  // Missing one? Run `pnpm pictures <name>`.
  expect(files.sort()).toEqual(names.map((name) => `/public/share/${name}.jpg`).sort());
});
