import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { advance, createWorld, shutDown, toggleOutage } from "../sim/engine";
import { BAR, LEGS, LIFT, markOf, MIDDLE } from "./mark";

describe("the logo", () => {
  const world = () => createWorld(systems[0]!);
  const controls = { load: 2, autoscale: true, limit: false };
  /** One call never does more than a second. */
  const run = (w: ReturnType<typeof world>, how: typeof controls, seconds: number) => {
    for (let i = 0; i < seconds; i++) advance(w, how, 1);
  };

  it("is whole while the system works", () => {
    const w = world();
    run(w, controls, 8);
    expect(markOf(w)).toBe("whole");
  });

  it("loses its crossbar with a service, and gets it back", () => {
    const w = world();
    toggleOutage(w, "work");
    expect(markOf(w)).toBe("fallen");
    run(w, controls, 40);
    expect(markOf(w)).toBe("whole");
  });

  it("sags under a load that is too high", () => {
    const w = world();
    run(w, { load: 9, autoscale: false, limit: false }, 8);
    expect(markOf(w)).toBe("sags");
  });

  it("lies in pieces on the page for wrong addresses", () => {
    const w = world();
    shutDown(w);
    expect(markOf(w)).toBe("fallen");
  });

  it("closes the letter when the crossbar is up", () => {
    // M x y l dx dy l dx dy L x y z, see art/mark.svg.
    const [x, y, ex, ey, dx, dy, lx, ly] = BAR.match(/-?[\d.]+/g)!.map(Number) as number[];
    const corners = [
      [x!, y!],
      [ex!, ey!],
      [ex! + dx!, ey! + dy!],
      [lx!, ly!],
    ] as const;
    const middle = corners.reduce((sum, c) => [sum[0] + c[0] / 4, sum[1] + c[1] / 4], [0, 0]);
    expect(middle[0]).toBeCloseTo(MIDDLE.x, 0);
    expect(middle[1]).toBeCloseTo(MIDDLE.y, 0);
    const a = (LIFT.turn * Math.PI) / 180;
    const up = corners.map(([cx, cy]) => {
      const [u, v] = [cx - MIDDLE.x, cy - MIDDLE.y];
      return [
        MIDDLE.x + LIFT.x + u * Math.cos(a) - v * Math.sin(a),
        MIDDLE.y + LIFT.y + u * Math.sin(a) + v * Math.cos(a),
      ] as const;
    });
    // Level, and at its lower edge as wide as the room between the legs.
    expect(up[0]![1]).toBeCloseTo(up[1]![1], 0);
    expect(up[3]![1]).toBeCloseTo(up[2]![1], 0);
    const [apex, foot] = [68, 238];
    const down = (up[3]![1] - apex) / (foot - apex);
    expect(LEGS).toContain("L166 68 94 238");
    expect(up[3]![0]).toBeCloseTo(166 + (94 - 166) * down, -0.5);
    expect(up[2]![0]).toBeCloseTo(166 + (227 - 166) * down, -0.5);
  });
});
