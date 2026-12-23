import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import type { SystemDef } from "../content/types";
import {
  advance,
  canLose,
  type Controls,
  createWorld,
  failOver,
  hasStandby,
  loseOne,
  nextConnection,
  shutDown,
  STEP,
  toggleOutage,
  wake,
  type World,
} from "../sim/engine";
import { type Line, readingTime, Story } from "./story";

const CALM: Controls = { load: 2, autoscale: true, limit: false };
/** Seconds after which something is done to a system. */
const AT = 0.5;

interface Said extends Line {
  at: number;
  /** How long it stood there, how things were at its start, and what share had failed until then. */
  stood: number;
  success: number;
  failed: number;
}

/** Runs a system, does something to it, and writes down every line. */
function play(
  def: SystemDef,
  act: (world: World, controls: Controls, story: Story) => void,
  { controls = CALM, seconds = 40, later = [] as [number, typeof act][] } = {},
) {
  const world = createWorld(def);
  const now = { ...controls };
  advance(world, now, 20);
  const story = new Story(world, now, "Click");
  const said: Said[] = [];
  /** What came in since then, and what of it failed. */
  const sum = { came: 0, failed: 0 };
  const acts: [number, typeof act][] = [[AT, act], ...later];
  let last: Line | undefined;
  for (let at = 0; at < seconds; at += STEP) {
    if (acts[0] && at >= acts[0][0]) acts.shift()![1](world, now, story);
    advance(world, now, STEP);
    if (at >= AT) {
      sum.came += now.load * STEP;
      sum.failed += now.load * (1 - world.success) * STEP;
    }
    const line = story.step(now, STEP);
    if (line && line !== last) {
      const failed = (100 * sum.failed) / sum.came;
      said.push({ ...line, at, stood: 0, success: world.success, failed });
    }
    if (line) said.at(-1)!.stood += STEP;
    last = line;
  }
  return { said, silent: !last };
}
const takeDown = (id: string) => (world: World) => toggleOutage(world, id);

const parts = systems.flatMap((def) =>
  def.nodes.flatMap((node) =>
    [2, 6].map((load) => ({ name: `${def.slug}, ${node.label}, ${load}×`, def, node, load })),
  ),
);

describe("the words about something that falls", () => {
  it.each(parts)("agree with the simulation: $name", ({ def, node, load }) => {
    const { said, silent } = play(def, takeDown(node.id), {
      controls: { ...CALM, load },
      seconds: 60,
    });
    expect(said[0]!.text).toMatch(new RegExp(`^${node.label} (is|are) down[.,]`));
    expect(said[0]!.at).toBeLessThan(AT + 2 * STEP);
    // It ends with a result, and then there is nothing more to say.
    expect(silent).toBe(true);
    const result = said.at(-1)!;
    expect(result.success).toBeGreaterThan(0.99);
    if (result.text.includes(". No ")) expect(result.failed).toBeLessThan(0.1);
    else if (result.text.includes("Hardly any")) expect(result.failed).toBeLessThan(1);
    else expect(result.text).toContain(` ${Math.round(result.failed)}% of ${def.work} failed`);
    for (const { text, success, stood } of said) {
      if (text.includes("still go through")) expect(success).toBeGreaterThan(0.97);
      if (text.includes("start to fail")) expect(success).toBeLessThan(0.98);
      expect(stood, text).toBeGreaterThan(1);
    }
  });

  it("say what the one that is left does", () => {
    for (const def of systems) {
      const { id, label } = def.nodes.find((n) => n.kind === "service")!;
      const { said, silent } = play(def, (w) => loseOne(w, id));
      expect(said[0]!.text).toBe(
        `One of 2 ${label} instances is gone. The other one takes its work.`,
      );
      expect(said.at(-1)!.text).toMatch(/^A new instance is up\./);
      expect(silent).toBe(true);
    }
  });

  it("go as soon as it is brought back", () => {
    const [def] = systems;
    const { said } = play(def!, takeDown("work"), { later: [[2, takeDown("work")]] });
    expect(said[0]!.stood).toBeLessThan(1.6);
    expect(said[1]!.text).toMatch(/^Workers are back/);
  });

  it("offer the standby, until somebody has called for it", () => {
    const [def] = systems;
    const { said } = play(def!, takeDown("pg"), { later: [[3, (w) => failOver(w, "pg")]] });
    expect(said[0]!.next).toBe("Click it again for its standby.");
    expect(said.some((s) => s.text === "PostgreSQL is down. Its standby takes over.")).toBe(true);
    expect(said.at(-1)!.text).toMatch(/^The standby has taken over\./);
  });

  it("do not mention a system that only wakes up", () => {
    for (const def of systems) {
      const { said } = play(def, wake, { later: [], seconds: 20 });
      expect(said).toEqual([]);
      const world = createWorld(def);
      shutDown(world);
      const story = new Story(world, CALM, "Click");
      wake(world);
      for (let t = 0; t < 15; t += STEP) {
        advance(world, CALM, STEP);
        expect(story.step(CALM, STEP)).toBeUndefined();
      }
    }
  });
});

describe("what the button breaks", () => {
  const breaks = systems.flatMap((def) =>
    def.breaks.map((next) => ({ name: `${def.slug}, ${next.join(" ")}`, def, next })),
  );

  it.each(breaks)("is possible, and explained: $name", ({ def, next }) => {
    const [way, id] = next;
    const { said } = play(def, (world, _, story) => {
      story.stage(next);
      if (way === "one") {
        expect(canLose(world, id)).toBe(true);
        return loseOne(world, id);
      }
      toggleOutage(world, id);
      if (way === "standby") expect(hasStandby(world, id)).toBe(true);
    });
    const { label } = def.nodes.find((n) => n.id === id)!;
    expect(said[0]!.text).toContain(label);
    if (way === "standby") expect(said[0]!.text).toMatch(/standby takes over\.$/);
    expect(said.at(-1)!.next).toBe("Now click a shape yourself.");
  });

  it("does no harm the first time", () => {
    for (const { breaks, ...def } of systems) {
      const [[way, id]] = breaks as [SystemDef["breaks"][number]];
      const { said } = play({ ...def, breaks }, takeDown(id), {
        later: way === "standby" ? [[AT + 0.5, (w) => failOver(w, id)]] : [],
      });
      expect(said.at(-1)!.text).toMatch(/ No \w+ failed\.$/);
    }
  });
});

describe("the words about the controls", () => {
  const turn = (to: Partial<Controls>) => (_: World, controls: Controls) => {
    Object.assign(controls, to);
  };

  it("tell what more load does, and then go", () => {
    for (const def of systems) {
      const { said, silent } = play(def, turn({ load: 6 }));
      expect(said[0]!.text).toBe("6× the load. Autoscale adds instances where work piles up.");
      expect(said.length).toBeLessThan(5);
      expect(silent).toBe(true);
    }
  });

  it("stay while it is too much, and go when it is not", () => {
    for (const def of systems) {
      const controls = { ...CALM, autoscale: false };
      const { said } = play(def, turn({ load: 10 }), { controls });
      const worst = said.at(-1)!;
      expect(worst.text).toMatch(/^Too much for \d+ instances: \d+% of \w+ fail\.$/);
      expect(worst.next).toBe("Try Autoscale.");
      // It says so as soon as it is clear, and does not change with every percent.
      expect(worst.stood).toBeGreaterThan(15);
      expect(said.length).toBeLessThan(5);

      const calmed = play(def, turn({ load: 10 }), {
        controls,
        later: [[25, turn({ load: 1 })]],
        seconds: 27,
      });
      expect(calmed.silent).toBe(true);
    }
  });

  it("say nothing while the hand is still on the slider", () => {
    const [def] = systems;
    const { said } = play(def!, turn({ load: 3 }), {
      later: [4, 5, 6, 7].map((load, i) => [AT + 0.4 * (i + 1), turn({ load })]),
      seconds: 4,
    });
    expect(said.map((s) => s.text)).toEqual([
      "7× the load. Autoscale adds instances where work piles up.",
    ]);
  });

  it("explain every connection behind a queue", () => {
    for (const def of systems)
      for (const queue of def.nodes.filter((n) => n.kind === "queue")) {
        const texts = [1, 2, 3, 4].map((times) => {
          const { said } = play(def, (world) => {
            for (let i = 0; i < times; i++) nextConnection(world, queue.id);
          });
          return said[0]?.text;
        });
        expect(texts[0]).toMatch(/^Without the queue, /);
        expect(new Set(texts).size).toBeGreaterThan(2);
      }
  });
});

it("fits beside the button on a phone, and can be read in time", () => {
  for (const { def, node, load } of parts) {
    const { said } = play(def, takeDown(node.id), { controls: { ...CALM, load } });
    for (const line of said) {
      expect(line.text.length, line.text).toBeLessThanOrEqual(84);
      expect(readingTime(line)).toBeLessThan(5.5);
    }
  }
});
