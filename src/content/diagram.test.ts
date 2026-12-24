import { describe, expect, it } from "vitest";
import { routes, runsLater, sheetFor } from "../app/wires";
import { createWorld, nextConnection } from "../sim/engine";
import { diagrams, drawingOf } from "./diagram";
import { systems } from "./systems";

/** Rooms from a laptop, a large screen, an upright phone, a small one, and a phone on its side. */
const ROOMS = [
  { wide: 660, tall: 440 },
  { wide: 980, tall: 760 },
  { wide: 350, tall: 246 },
  { wide: 280, tall: 214 },
  { wide: 470, tall: 246 },
];

describe.each(systems)("the drawing of $slug", (system) => {
  const drawing = diagrams[system.slug]!;

  it("shows every part, each in a place of its own", () => {
    for (const { at } of [drawing.wide, drawing.tall]) {
      expect(Object.keys(at).sort()).toEqual(system.nodes.map((n) => n.id).sort());
      expect(new Set(Object.values(at).map(String)).size).toBe(system.nodes.length);
    }
  });

  it("only says what the page says", () => {
    const page = [
      system.summary,
      ...system.facts.flat(),
      ...system.steps.flatMap((s) => [s.name, s.text]),
    ]
      .join(" ")
      .toLowerCase();
    for (const [id, words] of Object.entries(drawing.with)) {
      expect(system.nodes.map((n) => n.id)).toContain(id);
      for (const word of words.toLowerCase().split(/,? /)) expect(page).toContain(word);
    }
  });

  it("knows what the visitor waits for, with and without each queue", () => {
    const drawn = drawingOf(system);
    expect(runsLater(drawn, new Set())).toEqual(createWorld(system).later);
    for (const { id, kind } of system.nodes) {
      if (kind !== "queue") continue;
      const world = createWorld(system);
      nextConnection(world, id);
      expect(runsLater(drawn, new Set([id]))).toEqual(world.later);
    }
  });

  it.each(ROOMS)("draws no line through a part, in $wide by $tall", (room) => {
    const sheet = sheetFor(drawing, room);
    const { box, at } = sheet;
    for (const [x, y] of Object.values(at)) {
      expect(x + box.wide).toBeLessThanOrEqual(room.wide + 0.01);
      expect(y + box.tall).toBeLessThanOrEqual(room.tall + 0.01);
    }
    const lines = routes(sheet, system.links);
    lines.forEach((points, i) => {
      const { from, to } = system.links[i]!;
      for (let k = 1; k < points.length; k++) {
        const [[a, b], [c, d]] = [points[k - 1]!, points[k]!];
        // Every piece runs along an edge of the sheet.
        expect(Math.min(Math.abs(a - c), Math.abs(b - d))).toBeLessThan(0.01);
        for (const [id, [x, y]] of Object.entries(at)) {
          const inside =
            Math.max(a, c) > x + 1 &&
            Math.min(a, c) < x + box.wide - 1 &&
            Math.max(b, d) > y + 1 &&
            Math.min(b, d) < y + box.tall - 1;
          expect(inside, `${from} to ${to} runs through ${id}`).toBe(false);
        }
      }
    });
  });

  it.each(ROOMS)("crosses no lines, in $wide by $tall", (room) => {
    const pieces = routes(sheetFor(drawing, room), system.links).flatMap((points, line) =>
      points.slice(1).map((end, k) => ({ line, a: points[k]!, b: end })),
    );
    for (const p of pieces)
      for (const q of pieces) {
        if (p.line >= q.line) continue;
        const apart = (axis: 0 | 1) =>
          Math.max(p.a[axis], p.b[axis]) < Math.min(q.a[axis], q.b[axis]) + 0.5 ||
          Math.max(q.a[axis], q.b[axis]) < Math.min(p.a[axis], p.b[axis]) + 0.5;
        const [one, two] = [p, q].map(({ line }) => system.links[line]!);
        expect(apart(0) || apart(1), `${one!.from}>${one!.to} and ${two!.from}>${two!.to}`).toBe(
          true,
        );
      }
  });
});
