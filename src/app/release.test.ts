import { expect, it } from "vitest";
import { isNewer } from "./release";

const page = (...sources: string[]) =>
  ({
    querySelectorAll: () => sources.map((src) => ({ getAttribute: () => src })),
  }) as unknown as ParentNode;

it("notices a page of another release by the names of its scripts", () => {
  const running = page("/_astro/router.a1.js", "/_astro/page.b1.js");
  expect(isNewer(page("/_astro/page.b1.js", "/_astro/router.a1.js"), running)).toBe(false);
  expect(isNewer(page("/_astro/router.a1.js", "/_astro/page.b2.js"), running)).toBe(true);
  // One with a script of its own is not newer: the way to it leads through the hall.
  const project = page("/_astro/router.a1.js", "/_astro/Scenario.c1.js", "/_astro/page.b1.js");
  expect(isNewer(project, running)).toBe(false);
  expect(isNewer(running, project)).toBe(false);
  // One that needs less can stay.
  expect(isNewer(page("/_astro/router.a1.js"), running)).toBe(false);
});
