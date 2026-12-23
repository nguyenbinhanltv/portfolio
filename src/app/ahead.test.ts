import { expect, it } from "vitest";
import { isFresh } from "./ahead";

it("trusts a page for some minutes after it came", () => {
  const page = (responseEnd: number, entryType = "resource") => [{ responseEnd, entryType }];
  expect(isFresh(page(1000), 1300)).toBe(true);
  expect(isFresh(page(1000), 500_000)).toBe(true);
  expect(isFresh(page(1000), 602_000)).toBe(false);
  // Asked for once more later on.
  expect(isFresh([...page(1000), ...page(700_000)], 701_000)).toBe(true);
});

it("does not count what never came, or was no download", () => {
  expect(isFresh([], 0)).toBe(false);
  expect(isFresh([{ responseEnd: 0, entryType: "resource" }], 10)).toBe(false);
  expect(isFresh([{ responseEnd: 5, entryType: "navigation" }], 10)).toBe(false);
});
