/** Which two projects the page for comparing shows. The address says it, so that it can be sent. */
export type Pair = [left: string, right: string];

/** `#dashcam+pinbus`. One name is enough: the first of the others stands beside it. */
export function readPair(hash: string, known: readonly string[], usual: Pair): Pair {
  const asked = [...new Set(hash.replace(/^#/, "").split("+"))].filter((s) => known.includes(s));
  const [left, right] = asked;
  if (!left) return usual;
  return [left, right ?? known.find((s) => s !== left)!];
}
export const writePair = ([left, right]: Pair) => `#${left}+${right}`;

/** Somebody picks another project for one side. If it is the one on the other side, the two change places. */
export function pick([left, right]: Pair, side: 0 | 1, slug: string): Pair {
  if (side === 0) return [slug, slug === right ? left : right];
  return [slug === left ? right : left, slug];
}

/** What stands in both lists, in the order of the first. */
export const inBoth = (a: readonly string[], b: readonly string[]) =>
  a.filter((name) => b.includes(name));

/** "React, Redis and Kubernetes" */
export const listed = (names: readonly string[]) =>
  names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
