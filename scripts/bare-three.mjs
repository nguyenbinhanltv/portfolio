/** What the renderer itself puts into every program. The hall has its own film curve, see post.ts. */
const KEPT = ["colorspace_pars_fragment"];

/**
 * three.js brings the shaders of all its own materials, 120 KB of text. The hall writes every shader
 * itself, so a build leaves theirs out. The test beside this file makes sure that none is needed.
 */
export function withoutBuiltInShaders(code) {
  const list = code.match(/const ShaderChunk = \{([^}]*)\};/)?.[1];
  const chunks = [...(list ?? "").matchAll(/^\s*(\w+): ([\w$]+),?$/gm)].filter(
    ([, name]) => !KEPT.includes(name),
  );
  let found = 0;
  for (const [, , variable] of chunks) {
    const name = variable.replace("$", "\\$");
    const text = new RegExp(`^(var|const) ${name} = "(?:[^"\\\\]|\\\\.)*";$`, "m");
    code = code.replace(text, (_, kind) => (found++, `${kind} ${variable} = "";`));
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
  // Clears the picture like the original. Only pictures behind the scene are gone.
  WebGLBackground: `function WebGLBackground( renderer, environments, state, objects, alpha, premultipliedAlpha ) {
	const color = new Color( 0 ), rgb = {}, buffers = state.buffers;
	let a = alpha === true ? 0 : 1;
	const set = () => {
		color.getRGB( rgb, getUnlitUniformColorSpace( renderer ) );
		buffers.color.setClear( rgb.r, rgb.g, rgb.b, a, premultipliedAlpha );
	};
	return {
		getClearColor: () => color, getClearAlpha: () => a,
		setClearColor( c, b = 1 ) { color.set( c ); a = b; set(); },
		setClearAlpha( b ) { a = b; set(); },
		render() {
			set();
			if ( ! renderer.autoClear ) return;
			buffers.depth.setTest( true ); buffers.depth.setMask( true ); buffers.color.setMask( true );
			renderer.clear( renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil );
		},
		addToRenderList() {}, dispose() {}
	};
}`,
  WebGLLights: `function WebGLLights() {
	const state = { version: 0, numSpotLightShadowsWithMaps: 0, numLightProbes: 0, rectAreaLTC1: null, rectAreaLTC2: null };
	for ( const list of "ambient probe sun sunShadow sunShadowMap sunShadowMatrix sunShadowCascade directional directionalShadow directionalShadowMap directionalShadowMatrix spot spotLightMap spotShadow spotShadowMap spotLightMatrix rectArea point pointShadow pointShadowMap pointShadowMatrix hemi".split( " " ) ) state[ list ] = [];
	return { setup() {}, setupView() {}, state };
}`,
  WebGLMaterials: `function WebGLMaterials() {
	return {
		refreshFogUniforms() {},
		refreshMaterialUniforms( uniforms, material ) { material.uniformsNeedUpdate = false; }
	};
}`,
  WebGLClipping: `function WebGLClipping() {
	this.uniform = { value: null, needsUpdate: false };
	this.numPlanes = this.numIntersection = 0;
	this.init = () => false;
	this.beginShadows = this.endShadows = this.setGlobalState = this.setState = () => {};
}`,
  WebGLMorphtargets: `function WebGLMorphtargets() {
	return { update() {} };
}`,
  WebGLUniformsGroups: `function WebGLUniformsGroups() {
	return { bind() {}, update() {}, dispose() {} };
}`,
  // Only made for a renderer that asks for an outputBufferType.
  WebGLOutput: `function WebGLOutput() {}`,
  getDFGLUT: `function getDFGLUT() { return null; }`,
};

/** Tables that only the parts above and the built-in materials read. */
const TABLES = [
  [/^const UniformsLib = \{[^]*?^\};$/m, "const UniformsLib = {};"],
  [/^const ShaderLib = \{[^]*?^\};$/m, "const ShaderLib = {};"],
  [/^ShaderLib\.physical = \{[^]*?^\};$/m, ""],
  [/^const DATA = new Uint16Array\( \[[^]*?^\] \);$/m, ""],
];

/**
 * Glasses for virtual reality, shadow maps, lamps, fog, pictures of the surroundings, cuts through shapes
 * and shapes that turn into others: the hall does all of it in its own shaders, or not at all.
 */
export function withoutUnusedParts(code) {
  for (const [name, standIn] of Object.entries(STAND_INS)) {
    const whole = new RegExp(`^(?:class|function) ${name}\\b[^]*?^}$`, "m");
    if (!whole.test(code))
      throw new Error(`${name} is not in three.js any more. Look at scripts/bare-three.mjs.`);
    code = code.replace(whole, () => standIn);
  }
  for (const [table, short] of TABLES) {
    if (!table.test(code))
      throw new Error(`${table} is not in three.js any more. Look at scripts/bare-three.mjs.`);
    code = code.replace(table, () => short);
  }
  return code;
}

/** Saving to a file, and finding the shape under a pointer. The hall has its own ways, see pick.ts. */
const METHODS = /^\t(toJSON|raycast)\([^)]*\) \{\n[^]*?^\t\}$/gm;
/** Set from outside the classes for animation, so no bundler dares to leave those out. */
const ANIMATION = /^(?:\w*KeyframeTrack|PropertyBinding)\.[\w.]+ = [^;]*;$/gm;

/** What the shapes, materials and pictures of three.js can do, but never have to here. */
export function withoutUnusedCore(code) {
  let methods = 0;
  let settings = 0;
  code = code
    .replace(METHODS, (_, name) => (methods++, `\t${name}() {}`))
    .replace(ANIMATION, () => (settings++, ""));
  if (methods < 50 || settings < 20)
    throw new Error(
      `Found ${methods} methods and ${settings} settings in three.js. Its files have changed: look at scripts/bare-three.mjs.`,
    );
  return code;
}

export const bareThree = {
  name: "bare-three",
  apply: "build",
  transform(code, id) {
    if (id.endsWith("/three/build/three.core.js"))
      return { code: withoutUnusedCore(code), map: null };
    if (!id.endsWith("/three/build/three.module.js")) return undefined;
    return { code: withoutUnusedParts(withoutBuiltInShaders(code)), map: null };
  },
};
