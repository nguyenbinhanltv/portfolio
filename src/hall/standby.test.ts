import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { FAILOVER_SECONDS, MOST_LAG, OUTAGE_SECONDS, TRANSIT } from "../sim/engine";
import { HEIGHT, nodeScale, placeNode, type Layout } from "./shapes";
import { berthOf, FLIGHT, missingAt, returning, standing } from "./standby";

describe("where a standby stands", () => {
  const stores = systems.flatMap((def) =>
    def.nodes.filter((n) => n.kind === "store").map((n) => ({ def, n })),
  );
  it.each<Layout>(["wide", "tall", "side"])("is beside no other shape on %s screens", (l) => {
    const size = nodeScale(l) * HEIGHT.store;
    for (const { def, n } of stores) {
      const { x, y } = berthOf(def, n.id, l);
      expect(Math.abs(x)).toBeGreaterThan(size / 2);
      const at = placeNode(n, l);
      for (const o of def.nodes.filter((other) => other !== n)) {
        const place = placeNode(o, l);
        const apart = Math.max(Math.abs(place.x - at.x - x), Math.abs(place.y - at.y - y));
        expect(apart, `${def.slug}: ${n.id} at ${o.id}`).toBeGreaterThan(size * 0.9);
      }
    }
  });

  it("follows from the state: over in the failover, back at the end of the repair", () => {
    const at = (standby: number, down = 0) => standing({ standby, down });
    expect(at(0)).toEqual({ beside: 0, lying: 0 });
    // Right after the click nothing has moved, and what lies there goes on lying there.
    expect(at(8, FAILOVER_SECONDS).beside).toBe(0);
    expect(at(8, FAILOVER_SECONDS).lying).toBeCloseTo(1 - Math.exp(-3));
    expect(at(4)).toEqual({ beside: 1, lying: expect.closeTo(1, 5) });
    expect(at(0.01).beside).toBeLessThan(0.01);
  });

  it("falls on what is left of the first copy", () => {
    expect(standing({ standby: -1, down: OUTAGE_SECONDS })).toEqual({ beside: 1, lying: 1 });
    expect(standing({ standby: -1, down: 5 })).toEqual({ beside: 0, lying: 1 });
  });
});

describe("what a standby does not have", () => {
  it("is nothing while it keeps up, and more the further it is behind", () => {
    expect(missingAt(TRANSIT)).toBe(0);
    expect(missingAt(0)).toBe(0);
    expect(missingAt(1)).toBeLessThan(missingAt(2));
    // Something is always left of the shape.
    expect(missingAt(MOST_LAG)).toBeLessThan(0.7);
  });
});

describe("what comes back to a standby", () => {
  it("is nothing while the first copy cannot be read, and everything at the end", () => {
    expect(returning({ lag: 3, lost: 3 })).toEqual({
      gone: missingAt(3),
      way: 0,
      missing: missingAt(3),
    });
    const end = returning({ lag: TRANSIT, lost: 3 });
    expect([end.way, end.missing]).toEqual([1, 0]);
  });

  it("fills the glass only once the first dots have landed", () => {
    const at = (way: number) => returning({ lag: 3 - way * (3 - TRANSIT), lost: 3 });
    expect(at(FLIGHT * 0.9).missing).toBe(at(0).missing);
    expect(at(FLIGHT * 1.2).missing).toBeLessThan(at(0).missing);
  });

  it("does not exist for a standby that lacked nothing", () => {
    expect(returning({ lag: TRANSIT, lost: TRANSIT })).toEqual({ gone: 0, way: 0, missing: 0 });
    expect(returning({ lag: 2, lost: 0 })).toEqual({ gone: 0, way: 0, missing: 0 });
  });
});
