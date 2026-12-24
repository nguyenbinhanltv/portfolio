import { describe, expect, it } from "vitest";
import { introductionsOf } from "./introductions";
import { systems } from "./systems";

const of = (slug: string) => introductionsOf(systems.find((s) => s.slug === slug)!);

describe("what a part says about itself", () => {
  it("knows every part of every system", () => {
    for (const system of systems) {
      const said = introductionsOf(system);
      expect(Object.keys(said)).toEqual(system.nodes.map((n) => n.id));
      for (const [made, safe, press] of Object.values(said)) {
        // Room for two short lines and what a press does.
        expect(made.length).toBeLessThanOrEqual(28);
        expect(safe.length).toBeLessThanOrEqual(48);
        expect(press).not.toBe("");
        // More than what a press does.
        expect(made + safe).not.toBe("");
      }
    }
  });
  it("says what keeps the work when a part fails", () => {
    const { api, bull, work, pg, sock, portal } = of("warranty");
    expect(api).toEqual([
      "NestJS",
      "If one fails, another takes over.",
      "break it, hold to look in",
    ]);
    expect(bull).toEqual([
      "BullMQ on Redis",
      "Keeps work safe while others are away.",
      "go without it, hold to look in",
    ]);
    expect(work![1]).toBe("If they fail, work waits in the queue.");
    expect(pg![1]).toBe("If it fails, its standby takes over.");
    expect(sock![1]).toBe("If it fails, calls wait until it is back.");
    expect(portal).toEqual(["1,500 dealerships", "", "ride along, hold for a crowd"]);
    expect(of("vitachain").chain![1]).toBe("If they fail, calls wait until they are back.");
  });
});
