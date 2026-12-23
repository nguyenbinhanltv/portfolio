import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { nameOf, readScene, STANDARD, writeScene, type Scene } from "./scene";

describe("a scene in an address", () => {
  it("survives the way there and back", () => {
    const scenes: Scene[] = [
      {
        section: "pinbus",
        load: 6.5,
        autoscale: false,
        limit: true,
        bypass: ["mqtt"],
        budget: 24,
        backoff: ["job-queue"],
        breaker: ["rabbitmq"],
        fallback: ["sns-events"],
        down: ["core"],
        standby: ["redis"],
      },
      { ...STANDARD, load: 9 },
      { ...STANDARD, down: ["api", "workers"] },
    ];
    for (const scene of scenes) expect(readScene(writeScene(scene))).toEqual(scene);
  });

  it("reads like a sentence", () => {
    expect(writeScene({ ...STANDARD, section: "pinbus", load: 6, down: ["core"] })).toBe(
      "#pinbus&load=6&down=core",
    );
  });

  it("leaves a plain address alone", () => {
    expect(writeScene({ ...STANDARD, section: "pinbus" })).toBe("");
    for (const hash of ["", "#", "#contact", "#top"]) expect(readScene(hash)).toBeUndefined();
  });

  it("keeps a wrong load within the slider", () => {
    const loads = ["99", "-3", "6.3", "many"].map((load) => readScene(`#load=${load}`)!.load);
    expect(loads).toEqual([10, 1, 6.5, STANDARD.load]);
  });

  it("has a name of its own for every service of a system", () => {
    expect(nameOf("Job queue")).toBe("job-queue");
    for (const { nodes } of systems) {
      const names = nodes.map((n) => nameOf(n.label));
      expect(new Set(names).size).toBe(nodes.length);
      for (const name of names) expect(name).toMatch(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/);
    }
  });
});
