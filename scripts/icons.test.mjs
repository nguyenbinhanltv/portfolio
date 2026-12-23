import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const page = read("src/layouts/Page.astro").toString();
const manifest = JSON.parse(read("public/manifest.json"));

/** Width and height of a PNG file. */
const sizeOf = (data) => {
  expect(data.subarray(1, 4).toString()).toBe("PNG");
  return `${data.readUInt32BE(16)}x${data.readUInt32BE(20)}`;
};

describe("icons", () => {
  it("are all there, and asked for again after a change", () => {
    const declared = [
      ...page.matchAll(/rel="(?:icon|apple-touch-icon|manifest)" href=\{(.+?)\}(?= )/g),
    ];
    expect(declared).toHaveLength(5);
    for (const [, href] of declared) {
      const [, file] = href.match(/^`\$\{base\}(.+)\?\$\{ICONS\}`$/);
      expect(read(`public/${file}`).length).toBeGreaterThan(100);
    }
  });

  it("have the size they say", () => {
    for (const { src, sizes } of manifest.icons) expect(sizeOf(read(`public/${src}`))).toBe(sizes);
    expect(sizeOf(read("public/icon-96.png"))).toBe("96x96");
    expect(sizeOf(read("public/apple-touch-icon.png"))).toBe("180x180");
  });

  it("hold three sizes for old browsers", () => {
    const ico = read("public/favicon.ico");
    const pictures = Array.from({ length: ico.readUInt16LE(4) }, (_, i) => {
      const [length, at] = [ico.readUInt32LE(6 + 16 * i + 8), ico.readUInt32LE(6 + 16 * i + 12)];
      return sizeOf(ico.subarray(at, at + length));
    });
    expect(pictures).toEqual(["16x16", "32x32", "48x48"]);
  });

  it("show the mark as it is drawn now", () => {
    const [legs, bar] = [
      ...read("art/mark.svg")
        .toString()
        .matchAll(/<path.+?\/>/g),
    ].map(String);
    const tab = read("public/favicon.svg").toString();
    expect(tab).toContain(legs);
    expect(tab).toContain(bar);
  });
});
