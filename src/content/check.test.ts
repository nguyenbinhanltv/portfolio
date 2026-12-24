import { describe, expect, it } from "vitest";
import { CALL, MOST } from "../app/letter";
import { nameOf, readScene } from "../app/scene";
import { type Answer, message, named, readCheck, risks, verdict, writeCheck } from "./check";
import { LOSSES } from "./places";
import { systems } from "./systems";

const result = (said: string) => [...said] as Answer[];

describe("the check of a platform", () => {
  it("leads to places that the projects have", () => {
    for (const { name, to } of risks) {
      const [, slug, part] = /^work\/([a-z]+)\/#(.+)$/.exec(to)!;
      const system = systems.find((s) => s.slug === slug)!;
      const parts = [...system.steps.map((s) => nameOf(s.name)), LOSSES];
      if (part!.startsWith("load=")) expect(readScene(`#${part}`), name).toBeTruthy();
      else expect(parts, name).toContain(part);
    }
  });

  it("asks briefly", () => {
    for (const { asks, fails, holds, advice } of risks) {
      expect(asks.length).toBeLessThanOrEqual(65);
      // One line on a laptop, so that the whole result fits its screen.
      expect(advice.length).toBeLessThanOrEqual(67);
      for (const answer of [fails, holds]) expect(answer.split(" ").length).toBeLessThanOrEqual(4);
    }
  });

  it("keeps a result in the address", () => {
    expect(readCheck("#check")).toEqual([]);
    expect(readCheck(writeCheck(result("nyuyy")))).toEqual(result("nyuyy"));
    expect(writeCheck(result("ny"))).toBe("#check");
    for (const hash of ["", "#contact", "#check=ny", "#check=nyuyyy", "#check=abcde"])
      expect(readCheck(hash), hash).toBeUndefined();
  });

  it("says what would hold and what would not", () => {
    expect(verdict(result("nnnnn"))).toBe("None of the five would hold.");
    expect(verdict(result("nyuyn"))).toBe("Two of the five would hold.");
    expect(verdict(result("yyyyy"))).toBe("All five would hold.");
    expect(named(result("nyuyn"), "n")).toBe("long jobs and bad releases");
    expect(named(result("yyyyy"), "u")).toBe("");
  });

  it("writes a message that fits into an invitation", () => {
    expect(message(result("nyuyy"), CALL)).toBe(
      `Hi An, I checked our platform on your site. Weak spots: long jobs. Not sure about: traffic peaks. ${CALL}`,
    );
    for (const said of ["nnnnn", "uuuuu", "nunun", "ununu"])
      expect(message(result(said), CALL).length, said).toBeLessThanOrEqual(MOST);
  });
});
