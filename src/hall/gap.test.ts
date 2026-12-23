import { describe, expect, it } from "vitest";
import { REPLACE_SECONDS, running, WARM } from "../sim/engine";
import { berth, lotOf, stepsIn } from "./balance";
import { gapOf } from "./gap";
import { instanceOf, storey } from "./stack";

const calls = Array.from({ length: 600 }, (_, n) => lotOf(n));

describe("the gap in a stack", () => {
  it("changes nothing without a loss", () => {
    expect(gapOf({ hurt: 0 })).toEqual({ fall: 0, climb: 0, shift: 0, seen: 0, drawn: 0 });
  });

  it.each([false, true])("never jumps, still: %s", (still) => {
    let last = gapOf({ hurt: REPLACE_SECONDS }, still);
    expect(last.fall).toBe(0);
    for (let hurt = REPLACE_SECONDS; hurt >= 0; hurt -= 1 / 120) {
      const now = gapOf({ hurt }, still);
      for (const key of ["fall", "climb", "shift", "seen", "drawn"] as const) {
        expect(now[key]).toBeGreaterThanOrEqual(0);
        expect(now[key]).toBeLessThanOrEqual(1);
        if (key !== "drawn" || hurt > 0.02)
          expect(Math.abs(now[key] - last[key])).toBeLessThan(0.08);
      }
      last = now;
    }
  });

  it("sends calls back only to an instance that works", () => {
    for (let hurt = REPLACE_SECONDS - 1; hurt > 0; hurt -= 0.05) {
      if (gapOf({ hurt }).shift < 1) expect(running({ instances: 3, hurt })).toBe(3);
    }
    expect(gapOf({ hurt: WARM }).climb).toBe(1);
  });

  it("shares the calls of the lost one among the others", () => {
    for (const whole of [2, 3, 4, 5])
      for (let lost = 0; lost < whole; lost++) {
        const got = Array.from({ length: whole }, () => 0);
        for (const lot of calls) {
          const mine = instanceOf(lot, whole);
          const to = mine === lost ? stepsIn(lot, lost, whole) : mine;
          got[to]!++;
          expect(berth(lot, whole, lost, 1)).toBeCloseTo(storey(to, whole)[0], 9);
          if (mine !== lost) expect(berth(lot, whole, lost, 0.5)).toBe(berth(lot, whole));
        }
        expect(got[lost]).toBe(0);
        got.forEach((many, i) => {
          if (i !== lost) expect(many / calls.length).toBeGreaterThan(0.7 / (whole - 1));
        });
      }
  });
});
