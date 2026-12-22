import { expect, it } from "vitest";
import { HALL_FILES, hallUrl } from "./files";

it("knows every file of the hall", () => {
  const files = Object.keys(import.meta.glob("/public/hall/*", { query: "?url" }));
  expect(files.map((f) => f.split("/").pop()).sort()).toEqual(Object.values(HALL_FILES).sort());
});

it("puts the version into the address", () => {
  expect(hallUrl("/", "data")).toMatch(/^\/hall\/hall\.bin\?v=/);
});
