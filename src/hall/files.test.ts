import { expect, it } from "vitest";
import {
  FIRST_FILES,
  fileOf,
  HALL_FILES,
  type HallFile,
  isSmall,
  placeUrl,
  SMALL_FILES,
} from "./files";
import { PLACES } from "./buildings";

const kinds = Object.keys(HALL_FILES) as HallFile[];

it("knows every file of every place", () => {
  const files = Object.keys(import.meta.glob("/public/hall/**/*", { query: "?url" }));
  const known = PLACES.flatMap((place) =>
    kinds.flatMap((file) => [fileOf(place, file), fileOf(place, file, true)]),
  );
  expect(files.map((f) => f.replace("/public/hall/", "")).sort()).toEqual(
    [...new Set(known.filter((name) => name !== undefined))].sort(),
  );
});

it("puts the place and the version into the address", () => {
  expect(placeUrl("/", "hall", "data")).toMatch(/^\/hall\/hall\.bin\?v=/);
  expect(placeUrl("/", "archive", "data")).toMatch(/^\/hall\/archive\/archive\.bin\?v=/);
});

it("takes the concrete of the hall everywhere, and leaves only where plants grow", () => {
  expect(placeUrl("/", "archive", "tConcrete")).toBe(placeUrl("/", "hall", "tConcrete"));
  expect(placeUrl("/", "archive", "tLeaves")).toBeUndefined();
});

it("gives phones the smaller picture where there is one", () => {
  expect(placeUrl("/", "hall", "tConcrete", true)).toMatch(/^\/hall\/concrete-small\.webp\?v=/);
  expect(placeUrl("/", "archive", "tWarm", true)).toMatch(/archive\/light-warm-small\.webp\?v=/);
  expect(placeUrl("/", "hall", "data", true)).toBe(placeUrl("/", "hall", "data"));
  expect([isSmall(true, 390), isSmall(true, 820), isSmall(false, 500)]).toEqual([
    true,
    false,
    false,
  ]);
});

it("asks for the same first files everywhere, because the page does not know the screen yet", () => {
  for (const file of FIRST_FILES) expect(SMALL_FILES[file]).toBeUndefined();
});
