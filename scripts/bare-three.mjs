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

/** Work inside the renderer for things that the hall does not have, each a function without an answer. */
const NEVER = ["uploadCubeTexture", "renderTransmissionPass"];
/** From the first to the second: names for pictures in formats that only some graphics cards can read. */
const FORMATS = /^\t\t\/\/ S3TC\n[^]*?(?=^\t\tif \( p === UnsignedInt248Type \))/m;

export function withoutUnreached(code) {
  const stop = (what) => {
    throw new Error(
      `${what} not found in three.js. Its files have changed: look at scripts/bare-three.mjs.`,
    );
  };
  for (const name of NEVER) {
    const whole = new RegExp(`^(\\t+)function ${name}\\([^]*?^\\1}$`, "m");
    if (!whole.test(code)) stop(name);
    code = code.replace(whole, `$1function ${name}() {}`);
  }
  if (!FORMATS.test(code)) stop("Compressed formats");
  return code.replace(FORMATS, "");
}

/** One line of what the renderer writes above a shader: a word that is defined if a material has something. */
const DEFINE = /^\t\t\t(?:\( )?parameters\..*? \? '#define (\w+)\b.*,(?: \/\/.*)?\n/gm;
/** Lines there that count only if such a word is defined. */
const IF_DEFINED =
  /^\t\t\t'#(?:ifdef|if defined\()\s*(\w+)[^\n]*\n(?:(?!\t\t\t'#endif)[^\n]*\n)*\t\t\t'#endif',\n/gm;
/** The two ways in which a feature of a material becomes part of the name of its shader. */
const KEYS = [
  /^\t\tarray\.push\( parameters\.(\w+) \);\n/gm,
  /^\t\tif \( parameters\.(\w+)(?: > 0)? \)\n\t\t\t_programLayers\.enable\( \d+ \);\n/gm,
];
const FEATURE = /^\t\t\t(\w+): [^\n]*,\n/gm;
const HAS = /^\t\tconst (HAS_\w+) = [^\n]*;\n/gm;

/**
 * The renderer defines about a hundred words above every shader, one for each feature of its own materials.
 * Here a word only stays if a shader of the hall reads it. Then nobody has to ask for the feature either.
 */
export function withoutUnreadDefines(code, hall) {
  const read = new Set(hall.match(/\w+/g));
  for (const text of code.matchAll(/^(?:var|const) [\w$]+ = ("(?:[^"\\]|\\.)*");$/gm))
    for (const word of JSON.parse(text[1]).match(/\w+/g) ?? []) read.add(word);
  let words = 0;
  const unread = (line, word) => (read.has(word) ? line : (words++, ""));
  code = code.replace(IF_DEFINED, unread).replace(DEFINE, unread);

  const start = code.indexOf("\tfunction getParameters(");
  const end = code.indexOf("\tfunction getUniforms(", start);
  let features = 0;
  let part = code.slice(start, end);
  const rest = code.slice(0, start) + code.slice(end);
  const asked = (name) => new RegExp(`\\bparameters\\.${name}\\b`);
  // Outside of the names it counts wherever somebody asks for it.
  const others = rest + KEYS.reduce((text, key) => text.replace(key, ""), part);
  const [literal] = part.match(/^\t\tconst parameters = \{[^]*?^\t\t\};$/m) ?? [""];
  const gone = new Set();
  const short = literal.replace(FEATURE, (line, name) => {
    if (asked(name).test(others)) return line;
    features++;
    gone.add(name);
    return "";
  });
  part = part.replace(literal, () => short);
  for (const key of KEYS) part = part.replace(key, (line, name) => (gone.has(name) ? "" : line));
  for (let left = -1; left !== 0;) {
    left = 0;
    part = part.replace(HAS, (line, name) => {
      if (part.match(new RegExp(`\\b${name}\\b`, "g")).length > 1) return line;
      left++;
      return "";
    });
  }
  if (words < 100 || features < 60)
    throw new Error(
      `Found ${words} words and ${features} features in three.js. Its files have changed: look at scripts/bare-three.mjs.`,
    );
  return code.slice(0, start) + part + code.slice(end);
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
/** The same for what a function hangs onto itself. */
const OWN_METHOD =
  /^(\t+)(?:this|scope)\.(\w+) = function \((?:[^()]|\([^()]*\))*\) \{\n(?:[^]*?\n)?\1\};\n/gm;
const OWN_NAMES = /^\t+(?:this|scope)\.\w+(?= = function \()/gm;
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
    const said = new Set(
      parts.flatMap((part) =>
        words(withoutComments(part).replace(NAMES, "").replace(OWN_NAMES, "")),
      ),
    );
    const called = (method, name) => {
      if (name === "constructor" || known.has(name) || said.has(name)) return method;
      left++;
      return "";
    };
    parts = parts.map((part) =>
      part.replace(METHOD, called).replace(OWN_METHOD, (method, _, name) => called(method, name)),
    );
  }
  return parts;
}

const THREE_FILES = ["three.core.js", "three.module.js"].map((f) => `/three/build/${f}`);
let bare;

/** Both files of three.js as the build gets them. */
export function bareFiles(read, hall) {
  const [core, renderer] = THREE_FILES.map((file) => read(`node_modules${file}`));
  const bare = withoutUnreached(withoutUnusedParts(withoutBuiltInShaders(renderer)));
  return withoutUncalled([withoutUnusedCore(core), withoutUnreadDefines(bare, hall)], hall);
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
