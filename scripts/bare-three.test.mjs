import { globSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { withoutBuiltInShaders } from "./bare-three.mjs";

const three = readFileSync("node_modules/three/build/three.module.js", "utf8");

it("still finds the shaders in the installed three.js, and leaves the rest alone", () => {
  const bare = withoutBuiltInShaders(three);
  expect(three.length - bare.length).toBeGreaterThan(100_000);
  expect(bare).toContain("class WebGLRenderer");
  expect(bare).toMatch(/var colorspace_pars_fragment = ".{100}/);
});

it("stops the build when three.js looks different", () => {
  expect(() => withoutBuiltInShaders("export {}")).toThrow(/bare-three/);
});

it("is safe, because the hall brings all of its shaders", () => {
  for (const file of globSync("src/**/*.ts")) {
    const code = readFileSync(file, "utf8");
    expect(code, file).not.toContain("#include");
    // Every material that three.js would need its own shader for.
    expect(code, file).not.toMatch(/THREE\.(?!Shader|RawShader)\w+Material\b/);
  }
});
