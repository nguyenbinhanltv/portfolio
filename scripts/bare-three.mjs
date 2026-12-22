import { globSync, readFileSync } from "node:fs";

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

/** For looking only. In the build they stay: some tell the bundler what it may leave out. */
const withoutComments = (code) => code.replace(/\/\*[^]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
/** A method of a class, from its name to its closing brace. */
const METHOD = /^\t(?:static )?(?:async )?(\w+)\((?:[^()]|\([^()]*\))*\) \{\n(?:[^]*?\n)?\t\}\n/gm;
const NAMES = /^\t(?:static )?(?:async )?\w+(?=\((?:[^()]|\([^()]*\))*\) \{$)/gm;

/**
 * Methods that nothing calls. A bundler has to keep all methods of a class it needs, in case one is
 * called by a name it cannot foresee. Here a method only goes if its name appears nowhere else at all, in
 * three.js or in the hall, not even as a word in a text. What only those needed goes in the next round.
 */
export function withoutUncalled(parts, hall) {
  const words = (code) => code.match(/\w+/g);
  const known = new Set(words(withoutComments(hall)));
  for (let left = -1; left !== 0;) {
    left = 0;
    const said = new Set(parts.flatMap((part) => words(withoutComments(part).replace(NAMES, ""))));
    parts = parts.map((part) =>
      part.replace(METHOD, (method, name) => {
        if (name === "constructor" || known.has(name) || said.has(name)) return method;
        left++;
        return "";
      }),
    );
  }
  return parts;
}

const THREE_FILES = ["three.core.js", "three.module.js"].map((f) => `/three/build/${f}`);
let bare;

/** Both files of three.js as the build gets them. */
export function bareFiles(read, hall) {
  const [core, renderer] = THREE_FILES.map((file) => read(`node_modules${file}`));
  return withoutUncalled(
    [withoutUnusedCore(core), withoutUnusedParts(withoutBuiltInShaders(renderer))],
    hall,
  );
}

/** All that is written for the site, as one text. */
export const ownCode = () =>
  globSync("src/**/*.{ts,astro}")
    .filter((file) => !file.endsWith(".test.ts"))
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");

export const bareThree = {
  name: "bare-three",
  apply: "build",
  buildStart() {
    bare = undefined;
  },
  transform(_, id) {
    const file = THREE_FILES.findIndex((name) => id.endsWith(name));
    if (file < 0) return undefined;
    bare ??= bareFiles((path) => readFileSync(path, "utf8"), ownCode());
    return { code: bare[file], map: null };
  },
};
