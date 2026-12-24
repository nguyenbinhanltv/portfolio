import { expect, it } from "vitest";
import { repoOf } from "./project";
import { dayOf } from "./updated";

it("finds the repository among the links, and not its other pages", () => {
  const links = (...hrefs: string[]) => ({ links: hrefs.map((href) => ({ label: "x", href })) });
  expect(
    repoOf(links("https://github.com/a/b/releases/latest", "https://github.com/a/b-c.d")),
  ).toBe("a/b-c.d");
  expect(repoOf(links("https://example.com/a/b"))).toBeUndefined();
  expect(repoOf(links())).toBeUndefined();
});

it("leaves out the year while it is this one, and counts days in Vietnam", () => {
  const now = new Date("2026-12-24T10:00:00Z");
  expect(dayOf(new Date("2026-12-23T18:30:00Z"), now)).toBe("24 Dec");
  expect(dayOf(new Date("2025-03-02T02:00:00Z"), now)).toBe("2 Mar 2025");
});
