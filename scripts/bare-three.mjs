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

export const bareThree = {
  name: "bare-three",
  apply: "build",
  transform(code, id) {
    if (!id.endsWith("/three/build/three.module.js")) return undefined;
    return { code: withoutBuiltInShaders(code), map: null };
  },
};
