import { globSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { bareGlsl } from "./bare-glsl.mjs";
import {
  bareFiles,
  ownCode,
  STAND_INS,
  withoutBuiltInShaders,
  withoutUncalled,
  withoutUnreached,
  withoutUnreadDefines,
  withoutUnusedCore,
  withoutUnusedParts,
} from "./bare-three.mjs";

const three = readFileSync("node_modules/three/build/three.module.js", "utf8");

it("still finds the shaders in the installed three.js, and leaves the rest alone", () => {
  const bare = withoutBuiltInShaders(three);
  expect(three.length - bare.length).toBeGreaterThan(100_000);
  expect(bare).toContain("class WebGLRenderer");
  expect(bare).toMatch(/var colorspace_pars_fragment = ".{100}/);
  // Those of whole materials as well.
  expect(bare).toContain('const fragment$5 = "";');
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

it("leaves out what the core can do but never has to here", () => {
  const core = readFileSync("node_modules/three/build/three.core.js", "utf8");
  const bare = withoutUnusedCore(core);
  expect(core.length - bare.length).toBeGreaterThan(40_000);
  const classes = (code) => [...code.matchAll(/^class (\w+)/gm)].map((m) => m[1]);
  expect(classes(bare)).toEqual(classes(core));
  // Every other method is still there.
  const methods = (code) => [...code.matchAll(/^\t(?:static )?(\w+)\(/gm)].map((m) => m[1]);
  expect(methods(bare)).toEqual(methods(core));
  expect(() => withoutUnusedCore("export {}")).toThrow(/bare-three/);
  for (const file of globSync("src/**/*.ts"))
    expect(readFileSync(file, "utf8"), file).not.toMatch(
      /\.(toJSON|raycast|intersectObjects?)\(|THREE\.(Animation|\w*KeyframeTrack|PropertyBinding)/,
    );
});

it("leaves out the parts nobody uses, and nothing around them", () => {
  const bare = withoutUnusedParts(three);
  expect(three.length - bare.length).toBeGreaterThan(110_000);
  for (const next of ["class WebGLRenderer", "function WebGLState(", "class PMREMGenerator"])
    expect(bare).toContain(next);
  expect(() => withoutUnusedParts("export {}")).toThrow(/bare-three/);
});

it("puts something in their place that answers all that the rest of three.js asks", () => {
  let rest = withoutUnusedParts(three).replace(/\/\*[^]*?\*\//g, "");
  for (const standIn of Object.values(STAND_INS)) rest = rest.replace(standIn, "");
  const asked = (part) =>
    new Set([...rest.matchAll(new RegExp(`\\b${part}\\.(\\w+)`, "g"))].map((m) => m[1]));
  // From EventDispatcher.
  const inherited = ["addEventListener", "removeEventListener"];
  expect(asked("xr")).toContain("isPresenting");
  for (const name of asked("xr"))
    if (!inherited.includes(name)) expect(STAND_INS.WebXRManager).toContain(name);
  for (const name of asked("shadowMap")) expect(STAND_INS.WebGLShadowMap).toContain(name);
  for (const [part, standIn] of Object.entries({
    environments: STAND_INS.WebGLEnvironments,
    background: STAND_INS.WebGLBackground,
    clipping: STAND_INS.WebGLClipping,
    materials: STAND_INS.WebGLMaterials,
    morphtargets: STAND_INS.WebGLMorphtargets,
    uniformsGroups: STAND_INS.WebGLUniformsGroups,
  })) {
    // The renderer also keeps sets of materials, and asks those as sets.
    const names = [...asked(part)].filter((n) => !["add", "delete", "forEach", "size"].includes(n));
    expect(names.length, part).toBeGreaterThan(0);
    for (const name of names) expect(standIn, `${part}.${name}`).toContain(name);
  }
  const lists = [
    ...rest.matchAll(/\blights\.state\.(\w+)/g),
    ...rest.matchAll(/\blights\.(\w+)\.length/g),
  ];
  expect(lists.length).toBeGreaterThan(30);
  for (const [, name] of lists)
    if (name !== "state") expect(STAND_INS.WebGLLights, name).toMatch(new RegExp(`\\b${name}\\b`));
});

it("is safe, because the hall uses none of them", () => {
  for (const file of globSync("src/hall/**/*.ts")) {
    const code = readFileSync(file, "utf8");
    expect(code, file).not.toMatch(
      /\.xr\b|castShadow|receiveShadow|shadowMap|envMap|\.environment\b|\w\.background\b|\.fog\b|toneMapping|clippingPlanes|morphAttributes|uniformsGroups|outputBufferType|setEffects|CubeRenderTarget|PMREM|THREE\.\w*Light\b/,
    );
  }
});

it("takes comments and indents out of shaders, and nothing else", () => {
  const code =
    "const a = /* glsl */ `\n  // why\n  #define X 1\n  float b = ${n}.; // so\n\n`; // stays";
  expect(bareGlsl(code)).toBe("const a = `\n#define X 1\nfloat b=${n}.;\n`; // stays");
});

it("takes spaces out of shaders, but never makes one sign out of two", () => {
  const glsl = (line) => bareGlsl(`/* glsl */ \`${line}\``).slice(2, -2);
  expect(glsl("vec3 a = b * ( c + .5 ) - d;")).toBe("vec3 a=b*(c+.5)-d;");
  expect(glsl("float a = b - -c + +d;")).toBe("float a=b- -c+ +d;");
  expect(glsl("float a = b - ${ x } * ${y} - c;")).toBe("float a=b- ${ x }*${y} -c;");
  expect(glsl("if (a <= b && -c > d) return - e;")).toBe("if(a<=b&&-c>d)return-e;");
  expect(glsl("#define A(x) x + 1")).toBe("#define A(x) x + 1");
});

it("leaves out methods only if their names appear nowhere else", () => {
  const part = `class A {
	kept() {
		return this.also();
	}
	also() {
		return 1;
	}
	first(a, b = f(1)) {
		return this.second();
	}
	second() {
		return 2;
	}
	named() {
		return 3;
	}
	constructor() {
		this.x = 1;
	}
}`;
  const [bare] = withoutUncalled([part], `a.kept(); const way = "named";`);
  const left = [...bare.matchAll(/^\t(\w+)\(/gm)].map((m) => m[1]);
  // `second` was only needed by `first`.
  expect(left).toEqual(["kept", "also", "named", "constructor"]);
});

it("leaves nothing in the build that asks for a missing method", () => {
  const read = (path) => readFileSync(path, "utf8");
  const [core, renderer] = bareFiles(read, ownCode());
  const methods = (code) =>
    new Set([...code.matchAll(/^\t(?:static )?(\w+)\(/gm)].map((m) => m[1]));
  const before = methods(withoutUnusedCore(read("node_modules/three/build/three.core.js")));
  const gone = [...before].filter((name) => !methods(core).has(name));
  expect(gone.length).toBeGreaterThan(200);
  const code = `${core}${renderer}${ownCode()}`.replace(/\/\*[^]*?\*\//g, "");
  const said = new Set(code.replace(/^\s*\/\/.*$/gm, "").match(/\w+/g));
  expect(gone.filter((name) => said.has(name))).toEqual([]);
  for (const next of ["class WebGLRenderer", "class Matrix4", "class ShaderMaterial"])
    expect(core + renderer).toContain(next);
}, 30_000);

it("drops the words above a shader that no shader reads, and the features behind them", () => {
  const glsl = "void main() { \n#ifdef USE_MAP\n#endif\n }";
  // Otherwise its own shaders would read all of them.
  const bare = withoutUnreadDefines(withoutBuiltInShaders(three), glsl);
  const defined = (code) => [...code.matchAll(/\? '#define (\w+)/g)].map((m) => m[1]);
  // Of those that a material can have, only the one in this shader is left.
  expect(defined(three).filter((name) => name.endsWith("MAP")).length).toBeGreaterThan(40);
  expect(new Set(defined(bare).filter((name) => name.endsWith("MAP")))).toEqual(
    new Set(["USE_MAP"]),
  );
  expect(bare).toMatch(/\bmap: HAS_MAP,/);
  expect(bare).not.toContain("HAS_BUMPMAP");
  // What every shader gets is still there.
  for (const line of [
    "uniform mat4 projectionMatrix;",
    "attribute vec3 position;",
    "precision: precision",
  ])
    expect(bare).toContain(line);
  expect(() => withoutUnreadDefines("export {}", glsl)).toThrow(/bare-three/);
});

it("never asks for a feature of a material that it left out", () => {
  const read = (path) => readFileSync(path, "utf8");
  const [, renderer] = bareFiles(read, ownCode());
  const from = renderer.indexOf("const parameters = {");
  const known = renderer.slice(from, renderer.indexOf("\n\t\t};", from));
  const set = new Set([...renderer.matchAll(/\bparameters\.(\w+) = /g)].map((m) => m[1]));
  const own =
    /\n\tfunction getProgramCacheKey[^]*?\n\tfunction getUniforms|function WebGLProgram\([^]*?\n}/g;
  const asked = [...renderer.matchAll(own)].flatMap(([part]) =>
    [...part.matchAll(/\bparameters\.(\w+)/g)].map((m) => m[1]),
  );
  expect(asked.length).toBeGreaterThan(40);
  for (const name of asked)
    if (!set.has(name)) expect(known, name).toMatch(new RegExp(`\\b${name}: `));
});

it("empties what is only for cubes, bending glass and compressed pictures", () => {
  const bare = withoutUnreached(three);
  expect(bare).toMatch(/function uploadCubeTexture\(\) \{\}/);
  expect(bare).toContain("return gl.UNSIGNED_INT_24_8;");
  expect(bare).not.toContain("extension.COMPRESSED_");
  expect(() => withoutUnreached("export {}")).toThrow(/bare-three/);
  for (const file of globSync("src/**/*.ts"))
    expect(readFileSync(file, "utf8"), file).not.toMatch(
      /CubeTexture|CompressedTexture|transmission|THREE\.\w+_(?:S3TC|ETC\d?|ASTC|BPTC|RGTC\d?|PVRTC)/,
    );
});
