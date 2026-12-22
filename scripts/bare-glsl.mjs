/**
 * Shaders ship as text, so a minifier leaves their comments and indents alone. This takes them out. Line
 * ends stay, because directives such as #define need them.
 */
export function bareGlsl(code) {
  return code.replace(/\/\* glsl \*\/ `((?:[^`\\]|\\.)*)`/g, (_, text) => {
    const lines = text
      .split("\n")
      .map((line) => line.replace(/\s*\/\/.*$/, "").trim())
      .filter(Boolean);
    return `\`\n${lines.join("\n")}\n\``;
  });
}

export const bareShaders = {
  name: "bare-shaders",
  apply: "build",
  enforce: "pre",
  transform(code, id) {
    if (!/\/src\/hall\/.*\.ts$/.test(id) || !code.includes("/* glsl */")) return undefined;
    return { code: bareGlsl(code), map: null };
  },
};
