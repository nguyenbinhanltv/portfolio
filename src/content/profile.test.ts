import { expect, it } from "vitest";
import { experience, facts, years } from "./profile";

it("says no number at a glance that the experience does not say", () => {
  const told = [...experience.flat(), years].join(" ");
  const numbers = facts.flatMap(([, detail]) => detail.match(/\d[\d,]*\+?/g) ?? []);
  expect(numbers).toContain("100,000+");
  for (const number of numbers) expect(told).toContain(number);
});

it("begins with what somebody who hires asks first", () => {
  expect(facts.slice(0, 4).map(([term]) => term)).toEqual([
    "Now",
    "Experience",
    "Teams",
    "Based in",
  ]);
});
