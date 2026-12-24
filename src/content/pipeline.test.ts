import { describe, expect, it } from "vitest";
import { CHECKS } from "../hall/forms/stops";
import { FORMS } from "../hall/forms/registry";
import { checks, columns, rows, says, stages } from "./pipeline";

const count = (text: string) => text.split(/\s+/).length;

describe("the page about how the games ship", () => {
  it("has a name for every check in the hall, short enough to stand over it", () => {
    expect(checks).toHaveLength(CHECKS.length);
    for (const { name, asks, finds } of checks) {
      expect(name.length).toBeLessThanOrEqual(10);
      expect(count(asks)).toBeLessThanOrEqual(9);
      expect(count(finds)).toBeLessThanOrEqual(10);
    }
  });

  it("keeps every sentence short", () => {
    for (const { name, text, proof } of stages) {
      expect(count(name)).toBeLessThanOrEqual(6);
      expect(count(text)).toBeLessThanOrEqual(35);
      expect(proof.length).toBeGreaterThan(0);
    }
    for (const line of Object.values(says)) expect(count(line)).toBeLessThanOrEqual(10);
  });

  it("lights parts that the shape has", () => {
    for (const { parts } of stages)
      for (const part of parts) expect(FORMS.gates.parts as readonly string[]).toContain(part);
  });

  it("proves what it says with a file anyone can open", () => {
    const links = [
      ...stages.flatMap(({ proof }) => proof.map(({ href }) => href)),
      ...rows.flatMap(({ has }) =>
        has.flatMap((cell) => ([cell].flat()[0] ? [[cell].flat()[0]!] : [])),
      ),
    ];
    for (const href of links)
      expect(href).toMatch(
        /^https:\/\/github\.com\/nguyenbinhanltv\/[\w-]+\/(blob|tree|commits)\/(main|HEAD)/,
      );
    for (const { has } of rows) expect(has).toHaveLength(columns.length);
  });
});
