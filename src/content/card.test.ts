import { describe, expect, it } from "vitest";
import { runs } from "./profile";
import { pathOf, qr, repair } from "./qr";
import { systems } from "./systems";
import { toolsOf } from "./tools";
import { vcard } from "./vcard";

const HOME = "https://alandev.io.vn/";

describe("the code on the card", () => {
  /** A short number for a picture. */
  const print = (text: string) =>
    [...pathOf(qr(text))].reduce((sum, c) => Math.imul(sum ^ c.charCodeAt(0), 0x01000193) >>> 0, 7);

  it("is the picture that a scanner has read", () => {
    // Read with the scanner of macOS on 24 December 2026, one address for each size.
    expect(print("https://a.io")).toMatchInlineSnapshot(`2229358625`);
    expect(print(HOME)).toMatchInlineSnapshot(`843068499`);
    expect(print(`${HOME}#card`)).toMatchInlineSnapshot(`2224865598`);
  });

  it("has its three corners, and grows with the address", () => {
    expect([qr("https://a.io"), qr(HOME), qr(`${HOME}#card`)].map((r) => r.length)).toEqual([
      21, 25, 29,
    ]);
    const rows = qr(`${HOME}#card`);
    const far = rows.length - 7;
    for (const [x, y] of [
      [0, 0],
      [far, 0],
      [0, far],
    ] as const) {
      expect(rows[y]!.slice(x, x + 7)).toEqual(Array(7).fill(true));
      expect(rows[y + 1]!.slice(x + 1, x + 6)).toEqual(Array(5).fill(false));
    }
  });

  it("repairs with the bytes that the standard gives as an example", () => {
    // "01234567" in the first size, from ISO/IEC 18004.
    const data = [
      0x10, 0x20, 0x0c, 0x56, 0x61, 0x80, 0xec, 0x11, 0xec, 0x11, 0xec, 0x11, 0xec, 0x11, 0xec,
      0x11,
    ];
    expect(repair(data, 10)).toEqual([0xa5, 0x24, 0xd4, 0xc1, 0xed, 0x36, 0xc7, 0x87, 0x2c, 0x55]);
  });

  it("says so when an address does not fit", () => {
    expect(() => qr("x".repeat(43))).toThrow("too long");
  });
});

describe("the contact", () => {
  const card = vcard(HOME, "A".repeat(500));
  it("has the shape that phones expect", () => {
    expect(
      card.startsWith("BEGIN:VCARD\r\nVERSION:3.0\r\nN:Nguyen;An;;;\r\nFN:An Nguyen\r\n"),
    ).toBe(true);
    expect(card.endsWith("END:VCARD\r\n")).toBe(true);
    for (const line of card.split("\r\n")) expect(line.length).toBeLessThanOrEqual(75);
    // Folded lines are whole again without the breaks.
    expect(card.replaceAll("\r\n ", "")).toContain(`TYPE=PNG:${"A".repeat(500)}\r\n`);
  });

  it("gives away no private address", () => {
    expect(card).not.toMatch(/EMAIL|TEL|@/i);
  });
});

describe("where the platforms run", () => {
  it("is what the page of each project says", () => {
    expect(Object.keys(runs)).toEqual(systems.map(({ slug }) => slug));
    for (const system of systems) {
      const said = JSON.stringify([system, toolsOf(system)]).toLowerCase();
      const [where, how] = runs[system.slug]!;
      const names = [where, ...how.split(", ")]
        .join(" ")
        .match(/AWS EKS|own cluster|high|\b\w*[A-Z]\w+\b|4G/g)!;
      for (const name of names) expect(said, name).toContain(name.toLowerCase());
    }
  });
});
