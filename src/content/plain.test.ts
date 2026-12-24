import { describe, expect, it } from "vitest";
import { plain } from "./plain";
import { systems } from "./systems";
import { toolsOf } from "./tools";

/** Words that only people who build software use. */
const JARGON =
  /\b(APIs?|CQRS|queues?|clusters?|cach\w+|GitOps|telemetry|index\w*|ledgers?|deploy\w*|portals?|backends?|asynchronous|events?|instances?|commands?|quer\w+|repositor\w+|contracts?|slots?|locks?|outages?|CRM|QR|4G|IoT|staking)\b/i;

describe("the projects in plain words", () => {
  it("has words for every step of every project", () => {
    expect(Object.keys(plain)).toEqual(systems.map((s) => s.slug));
    for (const { slug, steps } of systems) expect(plain[slug]!.steps).toHaveLength(steps.length);
  });
  it("names no tool and uses no word of the trade", () => {
    for (const system of systems) {
      const { summary, steps } = plain[system.slug]!;
      for (const text of [summary, ...steps]) {
        expect(text).not.toMatch(JARGON);
        for (const { name } of toolsOf(system)) expect(text).not.toContain(name);
        // Two short sentences, or three.
        expect(text.length).toBeLessThanOrEqual(150);
      }
    }
  });
  it("has no number that the technical text does not have", () => {
    for (const system of systems) {
      const { summary, steps } = plain[system.slug]!;
      [summary, ...steps].forEach((text, i) => {
        const technical = i === 0 ? system.summary : system.steps[i - 1]!.text;
        for (const number of text.match(/\d[\d,]*/g) ?? []) expect(technical).toContain(number);
      });
    }
  });
});
