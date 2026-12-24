import type { Diagram, Drawing, Plan, Route } from "../content/diagram";
import type { SystemLink } from "../content/types";

type Link = Pick<SystemLink, "from" | "to">;

/** Where the parts of a drawing stand, and the lines between them. All in pixels, without a page. */

export interface Room {
  wide: number;
  tall: number;
}
export interface Sheet {
  plan: Plan;
  /** The size of every box. */
  box: Room;
  /** The upper left corner of each. */
  at: Record<string, readonly [x: number, y: number]>;
}
type Point = readonly [x: number, y: number];

/** The size at which all words of a box fit, and the size it may grow to on large screens. */
const GOOD: Room = { wide: 164, tall: 84 };
const LARGEST: Room = { wide: 200, tall: 100 };
/** Lines have at least this much room between two boxes. */
const GAP: Room = { wide: 26, tall: 18 };
const SMALL_GAP: Room = { wide: 14, tall: 16 };
/** On rooms narrower than this the gaps are small. */
const NARROW = 440;
/** Pixels between two lines that share a side of a box, and the round of a corner. */
const [BESIDE, ROUND] = [11, 7];

function lay(plan: Plan, room: Room): Sheet {
  const cells = Object.values(plan.at);
  const [columns, rows] = [0, 1].map((i) => Math.max(...cells.map((c) => c[i]!)) + 1) as [
    number,
    number,
  ];
  const gap = room.wide < NARROW ? SMALL_GAP : GAP;
  const box = {
    wide: Math.min(LARGEST.wide, (room.wide - gap.wide * (columns - 1)) / columns),
    tall: Math.min(LARGEST.tall, (room.tall - gap.tall * (rows - 1)) / rows),
  };
  const step = (all: number, one: number, n: number) => (n > 1 ? (all - one) / (n - 1) : 0);
  const [across, down] = [step(room.wide, box.wide, columns), step(room.tall, box.tall, rows)];
  return {
    plan,
    box,
    at: Object.fromEntries(
      Object.entries(plan.at).map(([id, [column, row]]) => [id, [column * across, row * down]]),
    ),
  };
}

/** From this share of the good size on, there is room enough. Below this width a name breaks. */
const [ENOUGH, NAME] = [0.8, 84];

/** From left to right if that fits, as such drawings are read. Else the plan with the larger boxes. */
export function sheetFor({ wide, tall }: Diagram, room: Room): Sheet {
  const [a, b] = [lay(wide, room), lay(tall, room)];
  const fit = ({ box }: Sheet) => Math.min(box.wide / GOOD.wide, box.tall / GOOD.tall);
  return a.box.wide >= NAME && fit(a) >= Math.min(ENOUGH, fit(b)) ? a : b;
}

type Side = "left" | "right" | "top" | "bottom";
interface Way {
  from: string;
  to: string;
  route: Route | "straight";
  leaves: Side;
  enters: Side;
}

function wayOf({ plan }: Sheet, { from, to }: Link): Way {
  const [a, b] = [plan.at[from]!, plan.at[to]!];
  const across: [Side, Side] = b[0] > a[0] ? ["right", "left"] : ["left", "right"];
  const down: [Side, Side] = b[1] > a[1] ? ["bottom", "top"] : ["top", "bottom"];
  if (a[1] === b[1]) return { from, to, route: "straight", leaves: across[0], enters: across[1] };
  if (a[0] === b[0]) return { from, to, route: "straight", leaves: down[0], enters: down[1] };
  const route = plan.ways[`${from}>${to}`];
  if (!route) throw new Error(`The drawing does not say how to go from ${from} to ${to}`);
  return {
    from,
    to,
    route,
    leaves: route === "vh" ? down[0] : across[0],
    enters: route === "hv" ? down[1] : across[1],
  };
}

const lies = (side: Side) => side === "left" || side === "right";

/** The points of every line, in the order of the links. */
export function routes(sheet: Sheet, links: readonly Link[]): Point[][] {
  const { box, at } = sheet;
  const ways = links.map((link) => wayOf(sheet, link));
  /** Lines that go straight keep the middle of a side. Others make room for them, and for each other. */
  const port = (way: Way, end: "from" | "to"): Point => {
    const [id, other] = end === "from" ? [way.from, way.to] : [way.to, way.from];
    const side = end === "from" ? way.leaves : way.enters;
    const [x, y] = at[id]!;
    const middle: Point = [x + box.wide / 2, y + box.tall / 2];
    const shared =
      ways.filter((w) => (w.from === id && w.leaves === side) || (w.to === id && w.enters === side))
        .length > 1;
    const axis = lies(side) ? 1 : 0;
    const aside =
      way.route === "straight" || !shared
        ? 0
        : Math.sign(at[other]![axis]! - at[id]![axis]!) * BESIDE;
    if (lies(side)) return [side === "left" ? x : x + box.wide, middle[1] + aside];
    return [middle[0] + aside, side === "top" ? y : y + box.tall];
  };
  return ways.map((way) => {
    const [a, b] = [port(way, "from"), port(way, "to")];
    const half = (a[0] + b[0]) / 2;
    const turns: Point[] =
      way.route === "straight"
        ? []
        : way.route === "hv"
          ? [[b[0], a[1]]]
          : way.route === "vh"
            ? [[a[0], b[1]]]
            : [
                [half, a[1]],
                [half, b[1]],
              ];
    return [a, ...turns, b];
  });
}

/**
 * Which lines run later, while the visitor already has an answer. Without its queue, a service and all that
 * it calls is waited for. The simulation counts the same way, see couple() in engine.ts.
 */
export function runsLater(
  { links, kinds }: Pick<Drawing, "links" | "kinds">,
  without: ReadonlySet<string>,
): boolean[] {
  const direct = new Set<string>();
  return links.map(({ from, to, async }) => {
    const waits = without.has(to) || (direct.has(from) && kinds[to] !== "queue");
    if (waits) direct.add(to);
    return !!async && !waits;
  });
}

const toward = ([x, y]: Point, [u, v]: Point, by: number): Point => {
  const far = Math.hypot(u - x, v - y) || 1;
  return [x + ((u - x) / far) * by, y + ((v - y) / far) * by];
};
const say = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** The line as a path with round corners. */
export function pathOf(points: readonly Point[]): string {
  return points
    .map((p, i) => {
      if (i === 0) return `M${say(p)}`;
      const next = points[i + 1];
      if (!next) return `L${say(p)}`;
      const last = points[i - 1]!;
      const room = (q: Point) => Math.hypot(q[0] - p[0], q[1] - p[1]) / 2;
      const round = Math.min(ROUND, room(last), room(next));
      return `L${say(toward(p, last, round))}Q${say(p)} ${say(toward(p, next, round))}`;
    })
    .join("");
}

/** The head of the arrow at its end. */
export function headOf(points: readonly Point[]): string {
  const [last, end] = points.slice(-2) as [Point, Point];
  const [x, y] = toward(end, last, 7);
  // Half as wide as it is long, across the way it points.
  const [dx, dy] = [(y - end[1]) / 1.8, (end[0] - x) / 1.8];
  return `M${say([x + dx, y + dy])}L${say(end)}L${say([x - dx, y - dy])}`;
}
