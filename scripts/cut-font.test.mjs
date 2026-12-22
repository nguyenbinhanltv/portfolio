import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const read = (file) => readFileSync(file, "utf8");
// Without the block that declares the font.
const css = read("src/styles/site.css").replace(/@font-face \{[^}]*\}/, "");
const script = read("scripts/cut-font.py");

const axis = (name) => {
  const [, least, , most] = script.match(new RegExp(`"${name}": \\((\\d+), (\\d+), (\\d+)\\)`));
  return [Number(least), Number(most)];
};

it("asks for no weight or width that was cut from the font", () => {
  for (const [property, name] of [
    ["font-weight", "wght"],
    ["font-stretch", "wdth"],
  ]) {
    const [least, most] = axis(name);
    const used = [...css.matchAll(new RegExp(`${property}: (\\S+?)%?;`, "g"))].map((m) => m[1]);
    expect(used.length).toBeGreaterThan(2);
    for (const value of used) {
      expect(Number(value), `${property}: ${value}`).toBeGreaterThanOrEqual(least);
      expect(Number(value), `${property}: ${value}`).toBeLessThanOrEqual(most);
    }
  }
});
