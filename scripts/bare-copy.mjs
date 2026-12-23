/** What only the pages of a system say. Each key stands at the start of a line, which Prettier sees to. */
const WORDS = /^ {2}(search|tag|brief|summary|facts|steps|decisions):[^]*?(?=^ {2}\w+:|^};)/gm;
const DRILL = /^ {2}scenario: \{[^]*?^ {2}\},$/gm;
const DRILL_WORDS = /^ {4}(name|text|action):[^]*?(?=^ {4}\w+:|^ {2}\})/gm;

/**
 * The pages have their words in the HTML. The scripts in the browser only need what runs, so they go
 * without: a phone has less to load. What stays is the type SystemDef in src/content/types.ts.
 */
export function bareCopy(code) {
  return code.replace(WORDS, "").replace(DRILL, (drill) => drill.replace(DRILL_WORDS, ""));
}

/** Also while developing, so that a script that asks for one of the words fails there and not online. */
export const bareSystems = {
  name: "bare-systems",
  enforce: "pre",
  transform(code, id, options) {
    if (options?.ssr || !id.split("?")[0].endsWith("/src/content/systems.ts")) return undefined;
    return { code: bareCopy(code), map: null };
  },
};
