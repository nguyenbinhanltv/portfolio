/**
 * Without the spaces that only people need. Two signs in a row stay apart, and so do a sign and a number
 * that is filled in later, because that may be negative.
 */
const tight = (line) =>
  line.startsWith("#")
    ? line
    : line
        .split(/(\$\{[^}]*\})/)
        .map((part, i) =>
          i % 2
            ? part
            : part
                .replace(/ *([=<>(){},;?:&|!*/]) */g, "$1")
                .replace(/ +([-+])/g, (all, sign, at, now) =>
                  /[-+]/.test(now[at - 1] ?? "+") ? all : sign,
                )
                .replace(/([-+]) +(?=[^-+\s])/g, "$1"),
        )
        .join("");

/**
 * Shaders ship as text, so a minifier leaves their comments and spaces alone. This takes them out. Line
 * ends stay, because directives such as #define need them.
 */
export function bareGlsl(code) {
  return code.replace(/\/\* glsl \*\/ `((?:[^`\\]|\\.)*)`/g, (_, text) => {
    const lines = text
      .split("\n")
      .map((line) => tight(line.replace(/\s*\/\/.*$/, "").trim()))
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
