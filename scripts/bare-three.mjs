/** What the renderer itself puts into every program. */
const KEPT = ["colorspace_pars_fragment", "tonemapping_pars_fragment"];

/**
 * three.js brings the shaders of all its own materials, 120 KB of text. The hall writes every shader
 * itself, so a build leaves theirs out. The test beside this file makes sure that none is needed.
 */
export function withoutBuiltInShaders(code) {
  const list = code.match(/const ShaderChunk = \{([^}]*)\};/)?.[1];
  const chunks = [...(list ?? "").matchAll(/^\s*(\w+): (\w+),?$/gm)].filter(
    ([, name]) => !KEPT.includes(name),
  );
  let found = 0;
  for (const [, , variable] of chunks) {
    const text = new RegExp(`^var ${variable} = "(?:[^"\\\\]|\\\\.)*";$`, "m");
    code = code.replace(text, () => (found++, `var ${variable} = "";`));
  }
  if (found < 80 || found !== chunks.length)
    throw new Error(
      `Found ${found} of ${chunks.length} shaders in three.js. Its files have changed: look at scripts/bare-three.mjs.`,
    );
  return code;
}

/**
 * Parts of the renderer that the hall never asks for, and what stands in for them. The renderer makes one
 * of each when it starts, so no bundler can tell that they are unused.
 */
export const STAND_INS = {
  WebXRManager: `class WebXRManager extends EventDispatcher {
	constructor() { super(); this.enabled = this.isPresenting = false; this.cameraAutoUpdate = true; }
	getCamera() {} updateCamera() {} getDepthSensingMesh() { return null; } hasDepthSensing() { return false; }
	getEnvironmentBlendMode() {} setAnimationLoop() {} dispose() {}
}`,
  WebGLShadowMap: `function WebGLShadowMap() {
	this.enabled = this.needsUpdate = false; this.autoUpdate = true; this.type = PCFShadowMap; this.render = () => {};
}`,
  WebGLEnvironments: `function WebGLEnvironments() {
	return { get: () => null, dispose() {} };
}`,
};

/** Glasses for virtual reality, shadow maps and light from pictures of the surroundings. */
export function withoutUnusedParts(code) {
  for (const [name, standIn] of Object.entries(STAND_INS)) {
    const whole = new RegExp(`^(?:class|function) ${name}\\b[^]*?^}$`, "m");
    if (!whole.test(code))
      throw new Error(`${name} is not in three.js any more. Look at scripts/bare-three.mjs.`);
    code = code.replace(whole, () => standIn);
  }
  return code;
}

export const bareThree = {
  name: "bare-three",
  apply: "build",
  transform(code, id) {
    if (!id.endsWith("/three/build/three.module.js")) return undefined;
    return { code: withoutUnusedParts(withoutBuiltInShaders(code)), map: null };
  },
};
