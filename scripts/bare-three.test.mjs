import { globSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { bareGlsl } from "./bare-glsl.mjs";
import { STAND_INS, withoutBuiltInShaders, withoutUnusedParts } from "./bare-three.mjs";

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

it("leaves out the parts nobody uses, and nothing around them", () => {
  const bare = withoutUnusedParts(three);
  expect(three.length - bare.length).toBeGreaterThan(35_000);
  for (const next of ["class WebGLRenderer", "function WebGLState(", "class PMREMGenerator"])
    expect(bare).toContain(next);
  expect(() => withoutUnusedParts("export {}")).toThrow(/bare-three/);
});

it("puts something in their place that answers all that the rest of three.js asks", () => {
  // Not only the renderer asks: the background does as well.
  let rest = withoutUnusedParts(three);
  for (const standIn of Object.values(STAND_INS)) rest = rest.replace(standIn, "");
  const asked = (part) =>
    new Set([...rest.matchAll(new RegExp(`\\b${part}\\.(\\w+)`, "g"))].map((m) => m[1]));
  // From EventDispatcher.
  const inherited = ["addEventListener", "removeEventListener"];
  expect(asked("xr")).toContain("getEnvironmentBlendMode");
  for (const name of asked("xr"))
    if (!inherited.includes(name)) expect(STAND_INS.WebXRManager).toContain(name);
  for (const name of asked("shadowMap")) expect(STAND_INS.WebGLShadowMap).toContain(name);
  for (const name of asked("environments")) expect(STAND_INS.WebGLEnvironments).toContain(name);
});

it("is safe, because the hall uses none of them", () => {
  for (const file of globSync("src/hall/**/*.ts")) {
    const code = readFileSync(file, "utf8");
    expect(code, file).not.toMatch(
      /\.xr\b|castShadow|receiveShadow|shadowMap|envMap|\.environment\b/,
    );
  }
});

it("takes comments and indents out of shaders, and nothing else", () => {
  const code =
    "const a = /* glsl */ `\n  // why\n  #define X 1\n  float b = ${n}.; // so\n\n`; // stays";
  expect(bareGlsl(code)).toBe("const a = `\n#define X 1\nfloat b = ${n}.;\n`; // stays");
});
