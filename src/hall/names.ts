import type { Target } from "./pick";

/** The name under a shape with its note, in pixels: the middle of its upper edge, and its size. */
export interface Name {
  x: number;
  y: number;
  wide: number;
  tall: number;
  /** How far it has been moved out of the way of others. */
  dx: number;
  dy: number;
}

/** Where a name may go when its place is taken: a little to a side, up or down, or both. */
const SIDEWAYS = [0, 10, 20, 32, 46, 62];
const DOWN = [0, -9, 7, 14];
const PLACES = DOWN.flatMap((dy) =>
  SIDEWAYS.flatMap((d) => (d ? [[d, dy] as const, [-d, dy] as const] : [[0, dy] as const])),
);
/** A name over another name is hard to read. Over a shape it is only untidy. Per square pixel. */
const OVER_NAME = 2;
const OVER_SHAPE = 0.6;
/** What a pixel of distance from its own shape costs, and what a new place has to gain. */
const AWAY = 5;
const WORTH_IT = 90;
/** Pixels between two names, and between a name and the edge of the screen. */
const GAP = 3;

/** How many pixels two stretches share. */
const shared = (a: number, b: number, c: number, d: number) =>
  Math.max(0, Math.min(b, d) - Math.max(a, c));

/** What it costs to have the name `i` at this distance from its usual place. */
function cost(
  names: readonly Name[],
  shapes: readonly Target[],
  i: number,
  dx: number,
  dy: number,
  width: number,
): number {
  const { x, y, wide, tall } = names[i]!;
  const [left, right] = [x + dx - wide / 2 - GAP, x + dx + wide / 2 + GAP];
  const [top, bottom] = [y + dy, y + dy + tall];
  let sum = AWAY * Math.hypot(dx, dy * 2);
  // Outside the screen nobody reads it.
  sum += 40 * (Math.max(0, -left) + Math.max(0, right - width));
  names.forEach((o, k) => {
    if (k === i || !o.wide) return;
    const ox = o.x + o.dx;
    const oy = o.y + o.dy;
    const across = shared(left, right, ox - o.wide / 2, ox + o.wide / 2);
    if (across) sum += OVER_NAME * across * shared(top, bottom, oy, oy + o.tall);
  });
  shapes.forEach((s, k) => {
    if (k === i) return;
    const across = shared(left, right, s.x - s.halfWidth, s.x + s.halfWidth);
    if (across)
      sum += OVER_SHAPE * across * shared(top, bottom, s.y - s.halfHeight, s.y + s.halfHeight);
  });
  return sum;
}

/**
 * Finds places in which the names cover neither each other nor the shapes. Each takes the best one
 * while the others stay, twice around. `shapes` come in the same order, and a name may touch its own.
 */
export function settle(names: readonly Name[], shapes: readonly Target[], width: number): void {
  for (let round = 0; round < 2; round++)
    names.forEach((name, i) => {
      if (!name.wide) return;
      const at = (dx: number, dy: number) => cost(names, shapes, i, dx, dy, width);
      // It stays where it is unless it gains something, or it would jump while the camera moves.
      let least = at(name.dx, name.dy) - (name.dx || name.dy ? WORTH_IT : 0);
      for (const [dx, dy] of PLACES) {
        const c = at(dx, dy);
        if (c < least - 1) [least, name.dx, name.dy] = [c, dx, dy];
      }
    });
}
