import { describe, expect, it } from "vitest";
import { CHECKS, LIES, START, THEIRS } from "../hall/forms/stops";
import { checking, lasts, outcomeOf, shipped, type Shipment, waiting } from "./shipping";

const at = (t: number, shipment: Shipment) => {
  const n = shipped(t, shipment);
  return {
    box: [n[0]!, n[1]!] as const,
    bug: n[3]!,
    gates: [...n.slice(4, 8)],
    lamps: [...n.slice(8, 12)],
    old: n[12]!,
    trouble: n[14]!,
  };
};
const LONG = 20;

describe("a version on its way to the players", () => {
  it("waits at the start of the belt, and the players have the old one", () => {
    const n = waiting();
    expect([n[0], n[1]]).toEqual([Math.fround(START), Math.fround(LIES)]);
    expect(n[12]).toBe(1);
    expect(at(0, {}).lamps).toEqual([0, 0, 0, 0]);
  });

  it("reaches them when all four checks are content", () => {
    const { box, lamps, gates, old, trouble } = at(LONG, {});
    expect(box[0]).toBeCloseTo(THEIRS[0], 3);
    expect(box[1]).toBeCloseTo(THEIRS[1], 3);
    expect(lamps).toEqual([1, 1, 1, 1]);
    expect(gates).toEqual([0, 0, 0, 0]);
    expect([old, trouble]).toEqual([0, 0]);
  });

  it.each([0, 1, 2, 3])("is stopped by check %i when that is the one its fault fails", (fault) => {
    const { box, lamps, gates, old, trouble, bug } = at(LONG, { fault });
    expect(Math.abs(box[0] - CHECKS[fault]!)).toBeLessThan(0.25);
    expect(gates).toEqual(CHECKS.map((_, i) => (i === fault ? 1 : 0)));
    expect(lamps).toEqual(CHECKS.map((_, i) => (i < fault ? 1 : i === fault ? -1 : 0)));
    expect([old, trouble, bug]).toEqual([1, 0, 1]);
    expect(outcomeOf({ fault })).toBe("stopped");
  });

  it("never passes a gate that is down", () => {
    for (const fault of [undefined, 0, 1, 2, 3])
      for (let t = 0; t < 9; t += 1 / 60) {
        const { box, gates } = at(t, { fault });
        CHECKS.forEach((x, i) => {
          if (gates[i]! > 0.5 && box[1] < LIES + 0.1)
            expect(Math.abs(box[0] - (x + 0.25))).toBeGreaterThan(0.15);
        });
      }
  });

  it("brings its bug to the players when nobody checks, and no gate moves", () => {
    for (const fault of [0, 1, 2, 3]) {
      for (let t = 0; t < 6; t += 0.05)
        expect(at(t, { fault, skip: true }).gates).toEqual([0, 0, 0, 0]);
      expect(at(LONG, { fault, skip: true })).toMatchObject({
        old: 0,
        trouble: 1,
        lamps: [0, 0, 0, 0],
      });
    }
    expect(outcomeOf({ fault: 2, skip: true })).toBe("leaked");
  });

  it("moves without a jump", () => {
    for (const shipment of [{}, { fault: 3 }, { fault: 1, skip: true }] as Shipment[]) {
      let [x, y] = at(0, shipment).box;
      for (let t = 0; t < 9; t += 1 / 120) {
        const { box } = at(t, shipment);
        expect(Math.hypot(box[0] - x, box[1] - y)).toBeLessThan(0.06);
        [x, y] = box;
      }
    }
  });

  it("tells which check looks at it, and is decided within seconds", () => {
    expect(checking(0, {})).toBeUndefined();
    const seen = new Set(Array.from({ length: 700 }, (_, k) => checking(k / 100, {})));
    expect([...seen].filter((i) => i !== undefined)).toEqual([0, 1, 2, 3]);
    expect(checking(1, { fault: 1, skip: true })).toBeUndefined();
    expect(lasts({})).toBeLessThan(7);
    expect(lasts({ fault: 0 })).toBeLessThan(2);
    expect(lasts({ fault: 0, skip: true })).toBeLessThan(3);
  });
});
