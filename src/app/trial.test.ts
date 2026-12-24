import { describe, expect, it } from "vitest";
import { figure, hurts, readTrial } from "./trial";

describe("a trial", () => {
  it("says its number in one unit for both sides", () => {
    expect(figure(34.96, "fails")).toBe("35% fail");
    expect(figure(0.2, "fails")).toBe("0% fail");
    expect(figure(0.527, "waits")).toBe("0.5 s");
    expect(figure(0.054, "waits")).toBe("0.05 s");
  });

  it("only calls it trouble when somebody would notice", () => {
    expect([hurts(0.4, "fails"), hurts(35, "fails")]).toEqual([false, true]);
    expect([hurts(0.05, "waits"), hurts(0.5, "waits")]).toEqual([false, true]);
  });

  it("reads which problem an address means, and whether to play it", () => {
    expect(readTrial("#traffic-peaks")).toEqual({ problem: "traffic-peaks" });
    expect(readTrial("#traffic-peaks=without")).toEqual({
      problem: "traffic-peaks",
      way: "without",
    });
    expect(readTrial("#traffic-peaks=with")?.way).toBe("with");
    for (const hash of ["", "#", "#load=6&down=workers", "#traffic-peaks=maybe", "#=with"])
      expect(readTrial(hash), hash).toBeUndefined();
  });
});
