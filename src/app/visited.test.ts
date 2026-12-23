import { expect, it } from "vitest";
import { visited } from "./visited";

const at = (path: string) => `https://example.com${path}`;

it("knows the rooms that somebody was in, also through a page below them", () => {
  const pages = ["/", "/work/warranty/", "/lab/", "/about/"];
  expect(visited([at("/"), at("/map/")], pages)).toEqual([true, false, false, false]);
  expect(visited([at("/lab/pixel-kiln/#draw"), at("/map/")], pages)).toEqual([
    false,
    false,
    true,
    false,
  ]);
  expect(visited([at("/work/"), at("/work/warranty/#load=6")], pages)).toEqual([
    false,
    true,
    false,
    false,
  ]);
});

it("works in a folder of a site as well", () => {
  expect(visited([at("/portfolio/about/")], ["/portfolio/", "/portfolio/about/"])).toEqual([
    false,
    true,
  ]);
});
