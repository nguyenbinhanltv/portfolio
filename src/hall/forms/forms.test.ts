import { unpack } from "../places";
import { describe, expect, it } from "vitest";
import { poseFor } from "../shots";
import { FORMS, type FormName } from "./registry";
import { Relay } from "./relay";
import { BONES_PER_PART, MAX_PARTS } from "./types";
import { type Cut, cut, LOAD } from "./worker";

const COUNT = 8000;

describe.each(Object.keys(FORMS) as FormName[])("%s", (name) => {
  const { info, rest, facing } = cut(FORMS[name], { name, count: COUNT });

  it("comes from the file that visitors load", async () => {
    expect(await LOAD[name]()).toBe(FORMS[name]);
  });

  it("stays inside the size it claims, over the water", () => {
    expect(info.size.tall).toBeLessThanOrEqual(5.3);
    expect(info.size.wide).toBeLessThanOrEqual(5);
    let wide = 0;
    for (let i = 0; i < COUNT; i++) {
      const [x, y, z] = [unpack(rest[i * 4]!), unpack(rest[i * 4 + 1]!), unpack(rest[i * 4 + 2]!)];
      expect(Number.isFinite(x + y + z)).toBe(true);
      expect(y).toBeGreaterThan(-0.06);
      expect(y).toBeLessThan(info.size.tall);
      wide = Math.max(wide, 2 * Math.hypot(x, z));
    }
    // Forms turn, so the corner that sticks out furthest decides. Flat ones only sway.
    if (info.motion === "turn" || info.motion === "climb")
      expect(wide).toBeLessThanOrEqual(info.size.wide + 0.1);
  });

  it("gives every dot a direction of one length, or none at all", () => {
    for (let i = 0; i < COUNT; i++) {
      const n = Math.hypot(facing[i * 4]!, facing[i * 4 + 1]!, facing[i * 4 + 2]!) / 127;
      if (n > 0) expect(Math.abs(n - 1)).toBeLessThan(0.012);
    }
  });

  it("uses every part it names, and no other", () => {
    expect(info.parts.length).toBeLessThanOrEqual(MAX_PARTS);
    if (info.warm) expect(info.parts).toContain(info.warm);
    const used = new Set<number>();
    for (let i = 0; i < COUNT; i++) used.add(Math.floor(facing[i * 4 + 3]! / BONES_PER_PART));
    expect([...used].sort()).toEqual(info.parts.map((_, i) => i));
  });

  it("fits between the menu and the words on every phone", () => {
    for (const [width, height] of [
      [360, 640],
      [375, 667],
      [390, 844],
      [430, 932],
    ] as const) {
      const view = { from: "lab", to: "lab", blend: 0, textBeside: false };
      const pose = poseFor(view, { width, height, layout: "tall", statue: info.size });
      const scale = height / (2 * pose.back * Math.tan((pose.fov * Math.PI) / 360));
      const at = (metres: number) => height / 2 + (pose.look - metres) * scale - pose.lift * height;
      expect(at(info.size.tall)).toBeGreaterThan(80);
      expect(at(0.1)).toBeLessThan(height - 250);
      expect(info.size.wide * scale).toBeLessThanOrEqual(width);
      expect(pose.back).toBeLessThan(14);
    }
  });
});

describe("the hand-over between two forms", () => {
  const make = () => {
    const orders: string[] = [];
    const places: string[] = [];
    const relay = new Relay(
      (name) => orders.push(name),
      (slot, { name }) => places.push(`${name} in ${slot}`),
    );
    const deliver = (name: FormName) => relay.deliver({ name } as Cut);
    const run = (seconds: number) => {
      for (let t = 0; t < seconds; t += 0.05) relay.step(0.05, false);
    };
    return { relay, orders, places, deliver, run };
  };

  it("shows the first form where it stands, then flies back and forth", () => {
    const { relay, places, deliver, run } = make();
    relay.want("walker");
    deliver("walker");
    run(1);
    expect(relay.swap).toBe(0);
    relay.want("pixels");
    run(1);
    expect(relay.swap).toBe(0);
    deliver("pixels");
    run(0.5);
    expect(relay.swap).toBeGreaterThan(0.1);
    expect(relay.swap).toBeLessThan(0.9);
    run(2);
    expect(relay.swap).toBe(1);
    relay.want("walker");
    deliver("walker");
    run(3);
    expect(relay.swap).toBe(0);
    expect(places).toEqual(["walker in 0", "pixels in 1", "walker in 0"]);
  });

  it("ends with the last wish, however many came before", () => {
    const { relay, places, deliver, run } = make();
    relay.want("walker");
    deliver("walker");
    run(1);
    for (const name of ["pixels", "gauge", "level", "screens"] as const) relay.want(name);
    for (const name of ["pixels", "gauge", "level", "screens"] as const) deliver(name);
    run(4);
    expect(relay.shown?.name).toBe("screens");
    expect(places).toHaveLength(2);
  });

  it("never replaces a form that dots are still leaving", () => {
    const { relay, places, deliver, run } = make();
    relay.want("walker");
    deliver("walker");
    run(1);
    relay.want("pixels");
    deliver("pixels");
    run(0.3);
    relay.want("gauge");
    deliver("gauge");
    run(0.05);
    expect(places).toHaveLength(2);
    run(4);
    expect(relay.shown?.name).toBe("gauge");
  });

  it("flies from one drawing to the next, and takes only the last one", () => {
    const { relay, deliver, run, places } = make();
    const draw = (art: string) => relay.deliver({ name: "pixels", art } as Cut);
    relay.want("pixels");
    deliver("pixels");
    run(1);
    relay.want("pixels", "a");
    relay.want("pixels", "b");
    draw("a");
    run(1);
    expect(relay.shown?.art).toBeUndefined();
    draw("b");
    // A drawing arrives sooner than another form does.
    run(0.8);
    expect(relay.shown?.art).toBe("b");
    expect(relay.swap).toBe(1);
    relay.want("pixels");
    deliver("pixels");
    run(3);
    expect(relay.shown?.art).toBeUndefined();
    expect(places).toHaveLength(3);
  });

  it("goes back without asking again when a wish is taken back before the flight", () => {
    const { relay, orders, deliver, run } = make();
    relay.want("walker");
    deliver("walker");
    run(1);
    relay.want("pixels");
    relay.want("walker");
    deliver("pixels");
    run(2);
    expect(relay.shown?.name).toBe("walker");
    expect(orders).toEqual(["walker", "pixels"]);
  });
});
