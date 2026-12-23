export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Pixels between a line and what it had to step aside for: below a name, and to the right of a text. */
const [BELOW, BESIDE] = [4, 40];

/**
 * Finds a place for a line of text that belongs to a point in the picture. Names of shapes push it down,
 * and texts of the page push it to the right. Returns nothing if there is no room for it.
 */
export function findRoom(
  at: { x: number; y: number },
  { wide, tall }: { wide: number; tall: number },
  names: readonly Box[],
  texts: readonly Box[],
  edge: { right: number; bottom: number },
): { x: number; y: number } | undefined {
  let { x } = at;
  let y = Math.min(at.y, edge.bottom - tall / 2);
  const hits = ({ left, right, top, bottom }: Box) =>
    x + wide / 2 > left && x - wide / 2 < right && y + tall / 2 > top && y - tall / 2 < bottom;
  // One can push it into another.
  for (let pass = 0; pass < 3; pass++) {
    for (const name of names) if (hits(name)) y = name.bottom + tall / 2 + BELOW;
    for (const text of texts) if (hits(text)) x = text.right + wide / 2 + BESIDE;
  }
  const outside = x + wide / 2 > edge.right || y + tall / 2 > edge.bottom;
  return outside || names.some(hits) || texts.some(hits) ? undefined : { x, y };
}
