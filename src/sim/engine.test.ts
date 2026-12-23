import { describe, expect, it } from "vitest";
import { findSystem, systems } from "../content/systems";
import {
  carries,
  createWorld,
  failOver,
  FAILOVER_SECONDS,
  fallbackOf,
  FIRST_PAUSE,
  GIVES_WAY,
  HANDOVER,
  hasStandby,
  isOverloaded,
  LONGEST_PAUSE,
  nextConnection,
  OUTAGE_SECONDS,
  RESTORE,
  RETRY,
  shutDown,
  squeeze,
  STEP,
  step,
  TIMEOUT,
  toggleBypass,
  toggleOutage,
  TRANSIT,
  TRIP,
  wake,
  type World,
} from "./engine";

const run = (w: World, load: number, seconds: number, autoscale = true) => {
  let worst = 1;
  let slowest = 0;
  let mostWaiting = 0;
  for (let i = 0; i < seconds * 60; i++) {
    step(w, { load, autoscale });
    worst = Math.min(worst, w.success);
    slowest = Math.max(slowest, w.latency);
    mostWaiting = Math.max(mostWaiting, w.waiting);
  }
  return { worst, slowest, mostWaiting };
};

describe.each(systems)("$slug definition", (def) => {
  const order = def.nodes.map((n) => n.id);

  it("has unique nodes, listed upstream first", () => {
    expect(new Set(order).size).toBe(order.length);
    for (const l of def.links) {
      expect(order).toContain(l.from);
      expect(order).toContain(l.to);
      expect(order.indexOf(l.from)).toBeLessThan(order.indexOf(l.to));
    }
  });

  it("explains itself in steps that point at its own nodes", () => {
    const ids = def.nodes.map((n) => n.id);
    expect(def.steps.length).toBeGreaterThan(2);
    for (const step of def.steps) for (const id of step.nodes) expect(ids).toContain(id);
  });

  it("keeps the home page to a name and one tag", () => {
    expect(def.title.split(" ").length).toBeLessThanOrEqual(4);
    expect(def.tag.split(" ").length).toBeLessThanOrEqual(2);
  });

  it("splits all incoming traffic between known entry nodes", () => {
    for (const id of Object.keys(def.entry)) expect(order).toContain(id);
    expect(Object.values(def.entry).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
  });

  it("is healthy at the default load", () => {
    const w = createWorld(def);
    run(w, 2, 20);
    expect(w.success).toBeCloseTo(1);
    expect(w.latency).toBeLessThan(0.4);
    expect(Object.values(w.nodes).some(isOverloaded)).toBe(false);
  });

  it("recovers from losing any single node at six times the load", () => {
    for (const id of order) {
      const w = createWorld(def);
      run(w, 6, 20);
      toggleOutage(w, id);
      run(w, 6, 70);
      expect(w.success, id).toBeGreaterThan(0.99);
      expect(w.nodes[id]!.down, id).toBe(0);
    }
  });
});

describe("engine", () => {
  const def = findSystem("warranty");

  it("is deterministic", () => {
    const [a, b] = [createWorld(def), createWorld(def)];
    run(a, 7, 30);
    run(b, 7, 30);
    expect(a).toEqual(b);
  });

  it("adds instances under load only when autoscale is on", () => {
    const [on, off] = [createWorld(def), createWorld(def)];
    run(on, 8, 20, true);
    run(off, 8, 20, false);
    expect(on.nodes.api!.instances).toBeGreaterThan(2);
    expect(off.nodes.api!.instances).toBe(2);
    expect(on.latency).toBeLessThan(off.latency);
  });

  it("removes them again when the load drops", () => {
    const w = createWorld(def);
    run(w, 8, 20);
    run(w, 1, 60);
    expect(w.nodes.api!.instances).toBe(2);
  });

  it("brings a node back after the outage, or at once when toggled again", () => {
    const w = createWorld(def);
    toggleOutage(w, "api");
    run(w, 2, OUTAGE_SECONDS - 1);
    expect(w.nodes.api!.down).toBeGreaterThan(0);
    run(w, 2, 2);
    expect(w.nodes.api!.down).toBe(0);
    toggleOutage(w, "api");
    toggleOutage(w, "api");
    step(w, { load: 2, autoscale: true });
    expect(w.nodes.api!.down).toBe(0);
  });
});

/** The site promises these outcomes in words, so they are tested. */
describe("scenarios keep their promises", () => {
  it.each(["warranty", "pinbus", "vitachain"])(
    "%s: users are unaffected while jobs wait",
    (slug) => {
      const def = findSystem(slug);
      const w = createWorld(def);
      run(w, def.scenario.load, 25);
      const before = w.waiting;
      toggleOutage(w, def.scenario.drop!);
      const { worst, slowest, mostWaiting } = run(w, def.scenario.load, OUTAGE_SECONDS);
      expect(worst).toBeGreaterThan(0.99);
      expect(slowest).toBeLessThan(0.4);
      expect(mostWaiting).toBeGreaterThan(before + 5);
      run(w, def.scenario.load, 90);
      expect(w.waiting).toBeLessThan(before + 1);
    },
  );

  it.each(["warranty", "pinbus", "vitachain"])(
    "%s: nothing is lost when the button is pressed cold",
    (slug) => {
      const def = findSystem(slug);
      const w = createWorld(def);
      run(w, 2, 5);
      toggleOutage(w, def.scenario.drop!);
      expect(run(w, def.scenario.load, OUTAGE_SECONDS + 20).worst).toBeGreaterThan(0.99);
    },
  );

  it("dashcam: a rush slows responses, then scaling fixes it", () => {
    const def = findSystem("dashcam");
    const w = createWorld(def);
    run(w, 2, 10);
    const calm = { latency: w.latency, instances: w.instances };
    const { slowest } = run(w, def.scenario.load, 15);
    expect(slowest).toBeGreaterThan(calm.latency * 4);
    run(w, def.scenario.load, 45);
    expect(w.latency).toBeLessThan(0.4);
    expect(w.instances).toBeGreaterThan(calm.instances);
    expect(w.success).toBeGreaterThan(0.99);
  });

  it("stays down after a shutdown, and comes back node by node when woken", () => {
    const def = systems[0]!;
    const w = createWorld(def);
    shutDown(w);
    run(w, 2, 60);
    expect(w.success).toBeLessThan(0.01);
    expect(w.instances).toBe(0);
    wake(w);
    run(w, 2, 1);
    const up = def.nodes.map((n) => w.nodes[n.id]!.down === 0);
    expect(up[0]).toBe(true);
    expect(up.at(-1)).toBe(false);
    run(w, 2, 20);
    expect(w.success).toBeGreaterThan(0.99);
    expect(def.nodes.every((n) => w.nodes[n.id]!.down === 0)).toBe(true);
  });
});

describe("a queue that is left out", () => {
  const outage = (bypassed: boolean) => {
    const w = createWorld(findSystem("warranty"));
    if (bypassed) toggleBypass(w, "bull");
    run(w, 2, 4);
    const before = w.latency;
    toggleOutage(w, "work");
    return { w, before, ...run(w, 2, OUTAGE_SECONDS - 1) };
  };

  it("makes an outage of the workers an outage for the visitor", () => {
    const [kept, lost] = [outage(false), outage(true)];
    expect(kept.worst).toBe(1);
    expect(kept.slowest).toBeLessThan(0.12);
    // Two claims in five start a job, and all of those fail.
    expect(lost.worst).toBeCloseTo(0.6, 1);
    expect(lost.slowest).toBeGreaterThan(TIMEOUT);
  });

  it("costs response time on a good day as well", () => {
    expect(outage(true).before).toBeGreaterThan(outage(false).before + 0.03);
  });

  it("recovers once the callers have got through or given up", () => {
    const { w } = outage(true);
    run(w, 2, 12);
    expect(w.success).toBeGreaterThan(0.99);
    expect(w.nodes.bull!.again).toBeLessThan(0.1);
  });

  it("is forgotten when the queue is put back", () => {
    const w = createWorld(findSystem("pinbus"));
    const { sync, later } = w;
    toggleBypass(w, "mqtt");
    expect(w.later).not.toEqual(later);
    toggleBypass(w, "mqtt");
    expect([w.sync, w.later]).toEqual([sync, later]);
  });

  it("counts the time of a failed call once", () => {
    const w = createWorld(findSystem("pinbus"));
    toggleBypass(w, "mqtt");
    run(w, 2, 2);
    toggleOutage(w, "core");
    expect(run(w, 2, OUTAGE_SECONDS - 1).slowest).toBeLessThan(TIMEOUT + 0.2);
  });

  it("only makes the visitor wait up to the next queue", () => {
    const w = createWorld(findSystem("pinbus"));
    toggleBypass(w, "mqtt");
    const waits = w.def.nodes.filter((_, i) => w.sync[i]).map((n) => n.id);
    expect(waits).toContain("core");
    expect(waits).not.toContain("ej");
  });
});

describe("callers that try again", () => {
  /** How often the reader of the queue falls once more after an outage, and whether all is well then. */
  const storm = (load: number, connect: (w: World) => void, slug = "warranty") => {
    const w = createWorld(findSystem(slug));
    const queue = w.def.nodes.find((n) => n.kind === "queue")!.id;
    const reader = w.nodes[w.def.links.find((l) => l.from === queue)!.to]!;
    w.nodes[queue]!.again = 0;
    connect(w);
    run(w, load, 8);
    toggleOutage(w, w.def.links.find((l) => l.from === queue)!.to);
    let falls = 0;
    let most = 0;
    for (let i = 0; i < 60 * 26; i++) {
      const before = reader.overrun;
      step(w, { load, autoscale: true });
      if (reader.overrun > before) falls++;
      most = Math.max(most, w.nodes[queue]!.again);
    }
    return { falls, most, w };
  };
  const bare = (w: World) => nextConnection(w, w.def.nodes.find((n) => n.kind === "queue")!.id);
  const patient = (w: World) => (bare(w), bare(w));
  const guarded = (w: World) => (patient(w), bare(w));

  it("run a service over that is back too soon, and more often under more load", () => {
    expect([1, 2, 6].map((load) => storm(load, bare).falls)).toEqual([0, 1, 2]);
  });

  it.each(["warranty", "pinbus", "vitachain"])("%s: get over it by themselves", (slug) => {
    for (const load of [2, 6, 10]) {
      const { w } = storm(load, bare, slug);
      expect(w.success).toBeGreaterThan(0.99);
      expect(w.def.nodes.every((n) => w.nodes[n.id]!.down === 0)).toBe(true);
    }
  });

  it("do not exist behind a queue or a breaker", () => {
    for (const connect of [() => {}, guarded]) {
      const { falls, most } = storm(8, connect);
      expect([falls, most]).toEqual([0, 0]);
    }
  });

  it.each(["warranty", "pinbus", "vitachain"])("%s: do no harm if they back off", (slug) => {
    for (const load of [2, 6, 10]) {
      const { falls, w } = storm(load, patient, slug);
      expect(falls).toBe(0);
      expect(w.success).toBeGreaterThan(0.99);
    }
  });

  it.each(["warranty", "pinbus", "vitachain"])("%s: do no harm within their budget", (slug) => {
    const def = findSystem(slug);
    const queue = def.nodes.find((n) => n.kind === "queue")!.id;
    const most = carries(def, queue);
    const within = (budget: number) => (w: World) => (bare(w), (w.nodes[queue]!.budget = budget));
    for (const load of [4, 6, 10]) {
      expect(storm(load, within(most), slug).falls).toBe(0);
      expect(storm(load, within(most / 2), slug).falls).toBe(0);
      // A little more, and they run it over as before.
      expect(storm(load, within(most * 1.1), slug).falls).toBeGreaterThan(0);
    }
  });

  it("leave at once when a hand makes the budget smaller", () => {
    const w = createWorld(findSystem("warranty"));
    const s = w.nodes.bull!;
    bare(w);
    squeeze(w, "bull", 1);
    expect(s.budget).toBe(0);
    toggleOutage(w, "work");
    run(w, 6, 5);
    const before = s.again;
    expect([before > 4, s.shed]).toEqual([true, 0]);
    for (let i = 0; i < 60; i++) {
      squeeze(w, "bull", STEP);
      step(w, { load: 6, autoscale: true });
    }
    expect(s.again).toBeLessThan(before / 2);
    expect(s.again).toBeLessThanOrEqual(s.budget);
    expect(s.shed).toBeGreaterThan(0);
    // The next kind of connection has no use for it.
    nextConnection(w, "bull");
    expect(s.budget).toBe(0);
  });

  it("wait twice as long after every try, but never longer than the longest pause", () => {
    const w = createWorld(findSystem("warranty"));
    patient(w);
    run(w, 4, 2);
    expect(w.nodes.bull!.pause).toBe(0);
    toggleOutage(w, "work");
    w.nodes.work!.down = 40;
    const pauses: number[] = [];
    for (let i = 0; i < 60 * 30; i++) {
      step(w, { load: 4, autoscale: true });
      const { pause, next } = w.nodes.bull!;
      if (pause !== pauses.at(-1)) pauses.push(pause);
      expect(next).toBeGreaterThan(0);
      expect(next).toBeLessThanOrEqual(pause);
    }
    expect(pauses).toEqual([FIRST_PAUSE, 2, 4, LONGEST_PAUSE]);
    // Far fewer calls on the line than there are callers.
    const line = w.def.links.findIndex((l) => l.to === "work");
    expect(w.nodes.bull!.again).toBeGreaterThan(5);
    expect(w.flow[line]!).toBeLessThan(w.nodes.bull!.again / 2);
  });

  it("stop when a breaker is fitted in the middle of it", () => {
    const w = createWorld(findSystem("warranty"));
    bare(w);
    run(w, 6, 4);
    toggleOutage(w, "work");
    run(w, 6, 6);
    expect(w.nodes.bull!.again).toBeGreaterThan(5);
    patient(w);
    run(w, 6, 3.5);
    expect(w.nodes.bull!.again).toBeLessThan(0.05);
    run(w, 6, 6);
    expect(w.nodes.work!.overrun).toBe(0);
    expect(w.nodes.work!.down).toBe(0);
  });
});

describe("a fallback behind the breaker", () => {
  const ready = (slug = "warranty", queue = "bull") => {
    const w = createWorld(findSystem(slug));
    for (let i = 0; i < 4; i++) nextConnection(w, queue);
    run(w, 2, 4);
    return w;
  };

  it.each([
    ["warranty", "bull", "work"],
    ["pinbus", "rab", "ej"],
    ["vitachain", "sns", "idx"],
  ])("%s: answers everyone while the service is down", (slug, queue, reader) => {
    const w = ready(slug, queue);
    toggleOutage(w, reader);
    for (let i = 0; i < 6 * 60; i++) {
      step(w, { load: 2, autoscale: true });
      // Not a single moment without an answer.
      if (w.nodes[reader]!.down > 0) expect(w.nodes[queue]!.served).toBeGreaterThan(0);
    }
    expect(w.nodes[reader]!.down).toBeGreaterThan(0);
    expect(w.success).toBeGreaterThan(0.99);
    expect(w.latency).toBeLessThan(0.2);
  });

  it("gives answers that grow old, until the service is back", () => {
    const w = ready();
    expect(w.nodes.bull!.age).toBe(0);
    toggleOutage(w, "work");
    run(w, 2, 6);
    expect(w.nodes.bull!.age).toBeCloseTo(6, 1);
    run(w, 2, 8);
    expect(w.nodes.bull!.age).toBe(0);
    expect(w.nodes.bull!.served).toBe(0);
  });

  it("makes the store work for it", () => {
    const w = ready();
    const before = w.nodes.pg!.throughput;
    toggleOutage(w, "work");
    run(w, 2, 6);
    expect(w.nodes.pg!.throughput).toBeGreaterThan(before);
  });

  it("is of no use once the store is down as well", () => {
    const w = ready();
    toggleOutage(w, "work");
    toggleOutage(w, "pg");
    run(w, 2, 6);
    expect(w.nodes.bull!.served).toBe(0);
    expect(w.success).toBeLessThan(0.7);
  });
});

describe("a circuit breaker on the direct call", () => {
  const guarded = (slug = "warranty", queue = "bull") => {
    const w = createWorld(findSystem(slug));
    for (let i = 0; i < 3; i++) nextConnection(w, queue);
    run(w, 2, 4);
    return w;
  };

  const connections = (slug: string, queue: string) => {
    const w = createWorld(findSystem(slug));
    return Array.from({ length: 6 }, () => {
      const { bypassed, backoff, breaker, fallback } = w.nodes[queue]!;
      nextConnection(w, queue);
      return +bypassed + +backoff + +breaker + +fallback;
    });
  };

  it("comes after the bare call and callers that back off, then a store helps out", () => {
    expect(connections("warranty", "bull")).toEqual([0, 1, 2, 3, 4, 0]);
  });

  it("has nothing to fall back on where the caller keeps no data", () => {
    expect(fallbackOf(findSystem("pinbus"), "mqtt")).toBeUndefined();
    expect(connections("pinbus", "mqtt")).toEqual([0, 1, 2, 3, 0, 1]);
  });

  it("costs nothing on a good day", () => {
    const w = guarded();
    expect(w.nodes.bull!.open).toBe(0);
    expect(w.success).toBe(1);
  });

  it.each(["warranty", "pinbus", "vitachain"])(
    "%s: gives the response time back while the service is still down",
    (slug) => {
      const def = findSystem(slug);
      const queue = def.nodes.find((n) => n.kind === "queue")!.id;
      const reader = def.links.find((l) => l.from === queue)!.to;
      const w = guarded(slug, queue);
      const calm = w.latency;
      toggleOutage(w, reader);
      expect(run(w, 2, TRIP + 0.5).slowest).toBeGreaterThan(calm * 4);
      run(w, 2, 5);
      expect(w.nodes[reader]!.down).toBeGreaterThan(0);
      expect(w.nodes[queue]!.open).toBeGreaterThan(0);
      expect(w.latency).toBeLessThan(calm + 0.05);
      // It saves nobody's job. Only a queue does that.
      expect(w.success).toBeLessThan(0.9);
    },
  );

  it("sends no calls while it is open", () => {
    const w = guarded();
    const into = w.def.links.findIndex((l) => l.to === "bull");
    const outOf = w.def.links.findIndex((l) => l.from === "bull");
    toggleOutage(w, "work");
    run(w, 2, 4);
    expect([w.flow[into], w.flow[outOf]]).toEqual([0, 0]);
    // The rest of the caller's work goes on.
    expect(w.flow[w.def.links.findIndex((l) => l.to === "pg")]).toBeGreaterThan(1);
  });

  it("closes by itself, at the first try after the service is back", () => {
    const w = guarded();
    toggleOutage(w, "work");
    run(w, 2, OUTAGE_SECONDS + RETRY);
    expect(w.nodes.bull!.open).toBe(0);
    run(w, 2, 5);
    expect(w.success).toBeGreaterThan(0.99);
  });
});

describe("a rate limit", () => {
  const LOADS = [2, 4, 6, 8, 10];
  /** Runs one system at a load and returns it with the slowest answer on the way. */
  const guarded = (
    slug: string,
    load: number,
    seconds: number,
    autoscale: boolean,
    limit = true,
  ) => {
    const w = createWorld(findSystem(slug));
    let slowest = 0;
    for (let i = 0; i < seconds * 60; i++) {
      step(w, { load, autoscale, limit });
      slowest = Math.max(slowest, w.latency);
    }
    return { w, slowest };
  };

  it.each(systems.map((s) => s.slug))("%s: whoever gets in is answered at once", (slug) => {
    for (const load of LOADS) {
      for (const autoscale of [true, false])
        // Even while some of the instances are still cold.
        expect(guarded(slug, load, 30, autoscale).slowest).toBeLessThan(0.12);
    }
  });

  it.each(systems.map((s) => s.slug))("%s: turns nobody away at the usual load", (slug) => {
    const { w } = guarded(slug, 2, 20, true);
    expect(w.share).toBe(1);
    expect(w.refused.every((r) => r === 0)).toBe(true);
    expect(w.success).toBeGreaterThan(0.999);
  });

  it.each(systems.map((s) => s.slug))("%s: opens again as instances arrive", (slug) => {
    const early = guarded(slug, 10, 1, true).w.share!;
    expect(early).toBeLessThan(0.8);
    expect(guarded(slug, 10, 20, true).w.share).toBeGreaterThan(0.95);
    // Without them it stays as it is.
    expect(guarded(slug, 10, 20, false).w.share).toBeCloseTo(early, 1);
  });

  it("serves about as many as an overloaded system does, only faster", () => {
    const [open, closed] = [false, true].map((limit) => guarded("warranty", 10, 40, false, limit));
    expect(Math.abs(open!.w.success - closed!.w.success)).toBeLessThan(0.08);
    expect(open!.w.latency).toBeGreaterThan(closed!.w.latency * 20);
  });

  it("counts a request once, however many services it asks", () => {
    const { w } = guarded("warranty", 10, 30, false);
    expect(w.success).toBeCloseTo(w.share!, 1);
  });

  it("stands where visitors come in, and not before a queue", () => {
    const doors = (slug: string) => {
      const { def, doors } = createWorld(findSystem(slug));
      return def.links.filter((_, i) => doors[i]).map((l) => `${l.from}-${l.to}`);
    };
    expect(doors("warranty")).toEqual(["portal-api", "portal-sock"]);
    expect(doors("pinbus")).toEqual(["app-core"]);
  });

  it("is gone without a trace when it is switched off", () => {
    const { w } = guarded("warranty", 10, 5, false);
    step(w, { load: 10, autoscale: false });
    expect(w.share).toBeUndefined();
    expect(w.refused.every((r) => r === 0)).toBe(true);
  });
});

describe("the standby of a store", () => {
  const settled = (slug: string, load: number) => {
    const world = createWorld(findSystem(slug));
    run(world, load, 20);
    return world;
  };
  /** How long the system does worse than it should, in seconds, after PostgreSQL has failed. */
  const troubleOf = (saved: boolean) => {
    const world = settled("warranty", 6);
    toggleOutage(world, "pg");
    let seconds = 0;
    for (let t = 0; t < 30; t += STEP) {
      if (saved && Math.abs(t - 1) < STEP / 2) failOver(world, "pg");
      step(world, { load: 6, autoscale: true });
      if (world.success < 0.995 || world.latency > 0.5) seconds += STEP;
    }
    return { seconds, world };
  };

  it("ends the trouble long before the first copy is repaired", () => {
    const [without, saved] = [troubleOf(false), troubleOf(true)];
    expect(without.seconds).toBeGreaterThan(OUTAGE_SECONDS);
    expect(saved.seconds).toBeLessThan(without.seconds * 0.6);
    expect(saved.world.nodes.pg).toMatchObject({ down: 0, standby: 0 });
  });

  it("is there for stores only, and only while they are down", () => {
    const world = settled("warranty", 2);
    expect(hasStandby(world, "pg")).toBe(false);
    for (const id of ["pg", "work"]) toggleOutage(world, id);
    expect(hasStandby(world, "pg")).toBe(true);
    expect(hasStandby(world, "work")).toBe(false);
    failOver(world, "work");
    expect(world.nodes.work!.down).toBe(OUTAGE_SECONDS);
  });

  it("is the only one: when it falls as well, both are down until one is repaired", () => {
    const world = settled("warranty", 2);
    toggleOutage(world, "pg");
    failOver(world, "pg");
    run(world, 2, 2);
    expect(world.nodes.pg!.down).toBe(0);
    toggleOutage(world, "pg");
    expect(hasStandby(world, "pg")).toBe(false);
    run(world, 2, OUTAGE_SECONDS + 1);
    toggleOutage(world, "pg");
    expect(hasStandby(world, "pg")).toBe(true);
  });

  it("does not wake a page that was shut down", () => {
    const world = settled("warranty", 2);
    shutDown(world);
    expect(hasStandby(world, "pg")).toBe(false);
  });
});

describe("the copy of a standby", () => {
  const lagAt = (load: number, seconds: number) => {
    const world = createWorld(findSystem("warranty"));
    run(world, load, seconds);
    return world;
  };

  it("keeps up at normal load, and falls behind when more is written than it can take", () => {
    expect(lagAt(2, 20).nodes.pg!.lag).toBeCloseTo(TRANSIT);
    const world = lagAt(9, 12);
    const { lag } = world.nodes.pg!;
    expect(lag).toBeGreaterThan(1);
    run(world, 9, 60);
    expect(world.nodes.pg!.lag).toBeLessThanOrEqual(4);
    run(world, 2, 4);
    expect(world.nodes.pg!.lag).toBeCloseTo(TRANSIT);
  });

  it("exists for stores only", () => {
    const { def, nodes } = lagAt(9, 12);
    for (const n of def.nodes) if (n.kind !== "store") expect(nodes[n.id]!.lag).toBe(0);
  });

  it("stays as it was at the outage, until the log of the first copy can be read", () => {
    const world = lagAt(9, 12);
    toggleOutage(world, "pg");
    const { lag } = world.nodes.pg!;
    run(world, 9, 1);
    failOver(world, "pg");
    run(world, 9, 3);
    expect(world.nodes.pg).toMatchObject({ down: 0, lag, lost: lag });
    // Then the missing seconds count down evenly, and are gone before the first copy moves back.
    run(world, 9, world.nodes.pg!.standby - HANDOVER - RESTORE / 2);
    expect(world.nodes.pg!.lag).toBeCloseTo((lag + TRANSIT) / 2, 1);
    expect(world.nodes.pg!.lost).toBe(lag);
    run(world, 9, RESTORE / 2);
    expect(world.nodes.pg!.standby).toBeGreaterThan(1);
    expect(world.nodes.pg!.lag).toBeCloseTo(TRANSIT);
    run(world, 2, OUTAGE_SECONDS);
    expect(world.nodes.pg).toMatchObject({ standby: 0, lost: 0 });
    expect(world.nodes.pg!.lag).toBeCloseTo(TRANSIT);
  });

  it("is whole again as well when the standby came late", () => {
    const world = lagAt(9, 12);
    toggleOutage(world, "pg");
    run(world, 9, OUTAGE_SECONDS - FAILOVER_SECONDS - 0.4);
    failOver(world, "pg");
    run(world, 2, 4);
    expect(world.nodes.pg).toMatchObject({ down: 0, standby: 0, lost: 0 });
    expect(world.nodes.pg!.lag).toBeCloseTo(TRANSIT);
  });

  it("loses nothing when nobody uses it", () => {
    const world = lagAt(9, 12);
    const { lag } = world.nodes.pg!;
    toggleOutage(world, "pg");
    run(world, 0, OUTAGE_SECONDS - 0.5);
    expect(world.nodes.pg!.lag).toBe(lag);
    run(world, 0, 3);
    expect(world.nodes.pg!.lag).toBeCloseTo(TRANSIT);
  });
});

describe("a store that answers for a service", () => {
  const systems = [
    ["warranty", "bull", "work", "pg", 6],
    ["pinbus", "rab", "ej", "redis", 10],
    ["vitachain", "sns", "idx", "redis", 10],
  ] as const;
  const play = (slug: string, queue: string, load: number, limit = false) => {
    const w = createWorld(findSystem(slug));
    for (let i = 0; i < 4; i++) nextConnection(w, queue);
    const go = (seconds: number, on = limit) => {
      for (let i = 0; i < seconds * 60; i++) step(w, { load, autoscale: true, limit: on });
    };
    go(20);
    return { w, go };
  };

  it.each(systems)(
    "%s: falls as well when there is too much to do",
    (slug, queue, reader, store, load) => {
      const { w, go } = play(slug, queue, load);
      toggleOutage(w, reader);
      let fell = false;
      for (let t = 0; t < 8 && !fell; t += 0.1) {
        go(0.1);
        fell = w.nodes[store]!.down > 0;
      }
      expect(fell).toBe(true);
      expect(w.nodes[store]!.overrun).toBe(1);
      expect(w.nodes[reader]!.down).toBeGreaterThan(0);
      go(1);
      expect(w.nodes[queue]!.served).toBe(0);
      expect(w.success).toBeLessThan(0.8);
      // Everything comes back by itself.
      go(30);
      expect(w.nodes[store]!.down).toBe(0);
      expect(w.nodes[store]!.overrun).toBe(0);
      expect(w.success).toBeGreaterThan(0.99);
    },
  );

  it.each(systems)("%s: holds out behind a rate limit", (slug, queue, reader, store, load) => {
    const { w, go } = play(slug, queue, load, true);
    toggleOutage(w, reader);
    for (let i = 0; i < 9; i++) {
      go(1);
      expect(w.nodes[store]!.down).toBe(0);
    }
    expect(w.nodes[store]!.overrun).toBe(0);
  });

  it("can be saved at the last moment", () => {
    const { w, go } = play("warranty", "bull", 8);
    toggleOutage(w, "work");
    while (w.nodes.pg!.strain < GIVES_WAY - 0.3) go(0.05);
    for (let i = 0; i < 40; i++) {
      go(0.1, true);
      expect(w.nodes.pg!.down).toBe(0);
    }
    expect(w.nodes.pg!.strain).toBe(0);
  });

  it("stands a load that is not too high", () => {
    const { w, go } = play("warranty", "bull", 5);
    toggleOutage(w, "work");
    go(8);
    expect(w.nodes.pg!.strain).toBe(0);
    expect(w.success).toBeGreaterThan(0.99);
  });
});
