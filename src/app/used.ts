/** What the list of the work and the pages of the projects share about the tools they name. */

const NUMBERS = ["none", "one", "two", "three", "four", "five", "six"];
export const said = (name: string, some: number, all: number) =>
  `${name} in ${some === all ? "all" : `${NUMBERS[some]} of`} ${NUMBERS[all]} projects`;

/** `#tool=redis` is the same tool in the list and on the page of a project. */
export const toolIn = (hash: string) => /^#tool=([a-z0-9-]+)$/.exec(hash)?.[1];

/** A sentence, with the name of the tool lit in it. */
export function lit(line: string, word: string): (string | Node)[] {
  const at = line.indexOf(word);
  const b = document.createElement("b");
  b.textContent = word;
  return [line.slice(0, at), b, line.slice(at + word.length)];
}
