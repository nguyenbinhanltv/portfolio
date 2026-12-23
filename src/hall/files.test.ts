import { expect, it } from "vitest";
import { FIRST_FILES, HALL_FILES, hallUrl, isSmall, SMALL_FILES } from "./files";

it("knows every file of the hall", () => {
  const files = Object.keys(import.meta.glob("/public/hall/*", { query: "?url" }));
  expect(files.map((f) => f.split("/").pop()).sort()).toEqual(
    [...Object.values(HALL_FILES), ...Object.values(SMALL_FILES)].sort(),
  );
});

it("puts the version into the address", () => {
  expect(hallUrl("/", "data")).toMatch(/^\/hall\/hall\.bin\?v=/);
});

it("gives phones the smaller picture where there is one", () => {
  expect(hallUrl("/", "tConcrete", true)).toMatch(/^\/hall\/concrete-small\.webp\?v=/);
  expect(hallUrl("/", "tConcrete")).toMatch(/^\/hall\/concrete\.webp\?v=/);
  expect(hallUrl("/", "tLeaves", true)).toBe(hallUrl("/", "tLeaves"));
  expect([isSmall(true, 390), isSmall(true, 820), isSmall(false, 500)]).toEqual([
    true,
    false,
    false,
  ]);
});

it("asks for the same first files everywhere, because the page does not know the screen yet", () => {
  for (const file of FIRST_FILES) expect(SMALL_FILES[file]).toBeUndefined();
});
