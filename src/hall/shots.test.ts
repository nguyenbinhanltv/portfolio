import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import {
  atTheWater,
  dip,
  dissolved,
  gathered,
  lookBack,
  OPENING,
  overlook,
  poseFor,
  poseOnPaper,
  Rig,
  standStill,
  travel,
  type Frame,
  type Pose,
  type View,
} from "./shots";
import { ROOF } from "./outside";

const desktop: Frame = { width: 1920, height: 1080, layout: "wide" };
const phone: Frame = { width: 390, height: 844, layout: "tall" };
const at = (name: string): View => ({ from: name, to: name, blend: 0, textBeside: false });

describe("the shot at the water", () => {
  it("has the whole system above the water, and as much room below it", () => {
    for (const frame of [desktop, phone]) {
      const { width, height, layout } = frame;
      const pose = atTheWater(poseFor(at(OPENING), frame), layout, width / height);
      // A level look puts the horizon in the middle.
      expect(pose.look).toBe(pose.height);
      // Inside the baked wall.
      expect(pose.back).toBeLessThan(12.9);
      const seen = pose.height + pose.back * Math.tan((pose.fov * Math.PI) / 360);
      expect(seen).toBeGreaterThan(layout === "tall" ? 7.5 : 6);
    }
  });
});

describe("shots", () => {
  it("gives every system its own angle", () => {
    const names = [OPENING, ...systems.map((s) => s.slug)];
    const turns = names.map((n) => poseFor(at(n), desktop).turn);
    expect(new Set(turns).size).toBe(names.length);
  });

  it("never turns past the baked part of the wall", () => {
    for (const name of [...systems.map((s) => s.slug), "lab", "about", "contact"]) {
      expect(Math.abs(poseFor(at(name), desktop).turn)).toBeLessThanOrEqual(35);
    }
  });

  it("takes the system apart after the work and puts it back at the end", () => {
    const last = systems.at(-1)!.slug;
    const way = (from: string, to: string, blend: number) =>
      dissolved({ from, to, blend, textBeside: false });
    expect([way(last, "lab", 0), way(last, "lab", 1)]).toEqual([0, 1]);
    expect(way("lab", "about", 0.5)).toBe(1);
    expect([way("about", "contact", 0), way("about", "contact", 1)]).toEqual([1, 0]);
  });

  it("holds a shot at both ends of the way", () => {
    expect([travel(0), travel(0.2), travel(0.5), travel(0.8), travel(1)]).toEqual([
      0, 0, 0.5, 1, 1,
    ]);
  });

  it("steps back for a table on phones, and stands where it was on laptops", () => {
    const table = { from: "warranty+table", to: "warranty+table", blend: 0, textBeside: true };
    const plain = { ...table, from: "warranty", to: "warranty" };
    const laptop = { width: 1280, height: 720, layout: "wide" } as const;
    expect(poseFor(table, laptop)).toEqual(poseFor(plain, laptop));
    for (const [width, height, words] of [
      [390, 844, 398],
      [375, 667, 333],
    ] as const) {
      const pose = poseFor(table, { width, height, layout: "tall" });
      const scale = height / (2 * pose.back * Math.tan((pose.fov * Math.PI) / 360));
      const middle = (0.5 - pose.lift) * height + 0.45 * scale;
      expect(middle + 3.65 * scale).toBeLessThanOrEqual(height - words + 1);
      expect(pose.back).toBeGreaterThan(poseFor(plain, { width, height, layout: "tall" }).back);
    }
  });

  it("keeps the system above the words on every phone", () => {
    for (const [width, height, hidden] of [
      [390, 844, 0],
      [390, 844, 90],
      [375, 667, 0],
      [360, 640, 60],
      [768, 1024, 0],
    ] as const) {
      const pose = poseFor(at(OPENING), { width, height, hidden, layout: "tall" });
      const scale = height / (2 * pose.back * Math.tan((pose.fov * Math.PI) / 360));
      const middle = (0.5 - pose.lift) * height + 0.45 * scale;
      expect(middle + 3.65 * scale).toBeLessThanOrEqual(height - hidden - 249);
      expect(middle - 3.65 * scale).toBeGreaterThanOrEqual(87);
      expect(4.5 * scale).toBeLessThanOrEqual(width);
    }
  });

  it("keeps the system beside the words on phones held sideways", () => {
    for (const [width, height] of [
      [844, 390],
      [932, 430],
      [667, 375],
    ] as const) {
      const pose = poseFor(at(OPENING), { width, height, layout: "side" });
      const scale = height / (2 * pose.back * Math.tan((pose.fov * Math.PI) / 360));
      const middle = (0.5 + pose.shift) * width;
      expect(middle - 3.65 * scale).toBeGreaterThan(width * 0.41);
      expect(middle + 3.65 * scale).toBeLessThan(width - 40);
    }
  });

  it("hides the cut in the dark when motion is reduced", () => {
    expect(dip(0.5)).toBe(0);
    expect(dip(0)).toBe(1);
    expect(dip(1)).toBe(1);
    expect(dip(0.4)).toBeCloseTo(dip(0.6), 6);
    expect(dip(0.4)).toBeLessThan(dip(0.35));
  });

  it("lands on the contact shot without a jump, wherever the visitor comes from", () => {
    const last = systems.at(-1)!.slug;
    for (const frame of [desktop, phone]) {
      const arriving = { from: last, to: "contact", blend: 1, textBeside: true };
      const there = poseFor(at("contact"), frame);
      for (const [key, value] of Object.entries(poseFor(arriving, frame)))
        expect(value, key).toBeCloseTo(there[key as keyof typeof there], 6);
    }
  });

  it("sees the contact from the roof, where there is one", () => {
    for (const frame of [desktop, phone]) {
      const [above, inside] = [true, false].map((roof) =>
        poseFor(at("contact"), { ...frame, roof }),
      ) as [Pose, Pose];
      expect(above.height).toBeGreaterThan(ROOF + 2);
      expect(inside.height).toBeLessThan(6);
      expect(poseFor(at("about"), { ...frame, roof: true })).toEqual(poseFor(at("about"), frame));
    }
  });

  it("moves the roof up on short phones, where the last title would stand on its bright edge", () => {
    const lift = (height: number, hidden = 0) =>
      poseFor(at("contact"), { ...phone, height, hidden, roof: true }).lift;
    expect(lift(844)).toBe(lift(1000));
    expect(lift(664)).toBeGreaterThan(lift(844) + 0.03);
    expect(lift(568)).toBeGreaterThan(lift(664));
    // Behind the bar of the browser nothing can stand.
    expect(lift(844, 180)).toBeGreaterThan(lift(844));
    // The lights of the valley stay in the picture.
    expect(lift(480)).toBeLessThan(0.3);
  });

  it("travels from one shot to the next", () => {
    const [a, b] = systems.map((s) => s.slug) as [string, string];
    for (const frame of [desktop, phone]) {
      const half = poseFor({ from: a, to: b, blend: 0.5, textBeside: false }, frame);
      const middle = (poseFor(at(a), frame).height + poseFor(at(b), frame).height) / 2;
      expect(half.height).toBeCloseTo(middle);
    }
  });
});

describe("rig", () => {
  const start = poseFor(at(OPENING), desktop);
  const goal = poseFor(at("dashcam"), desktop);

  const run = (fps: number, seconds: number) => {
    const rig = new Rig(start);
    const turns: number[] = [];
    for (let i = 0; i < fps * seconds; i++) {
      rig.follow(goal, 1 / fps, 4);
      turns.push(rig.pose.turn);
    }
    return turns;
  };

  it("moves the same at 30 and 120 frames a second", () => {
    expect(run(30, 0.5).at(-1)).toBeCloseTo(run(120, 0.5).at(-1)!, 6);
  });

  it("settles on the goal without swinging past it", () => {
    const turns = run(60, 4);
    expect(turns.at(-1)).toBeCloseTo(goal.turn, 3);
    expect(Math.min(...turns)).toBeGreaterThanOrEqual(goal.turn);
  });
});

it("the dust stands as one picture at a time", () => {
  const at = (from: string, to: string, blend: number) => {
    const view = { from, to, blend, textBeside: false };
    return [gathered(view, "lab"), gathered(view, "about")];
  };
  expect(at("vitachain", "lab", 0)).toEqual([0, 0]);
  expect(at("vitachain", "lab", 1)).toEqual([1, 0]);
  expect(at("lab", "about", 1)).toEqual([0, 1]);
  expect(at("about", "contact", 1)).toEqual([0, 0]);
  // On the way the two never add up to more than one picture.
  for (let b = 0; b <= 1; b += 0.1) {
    const [lab, about] = at("lab", "about", b);
    expect(lab! + about!).toBeCloseTo(1);
  }
});

it("fits the figure and the tower between the menu and the words on every phone", () => {
  for (const [width, height] of [
    [360, 640],
    [375, 667],
    [390, 844],
    [430, 932],
  ] as const) {
    for (const name of ["lab", "about"]) {
      const view = { from: name, to: name, blend: 0, textBeside: false };
      const pose = poseFor(view, { width, height, layout: "tall" });
      const scale = height / (2 * pose.back * Math.tan((pose.fov * Math.PI) / 360));
      const at = (metres: number) => height / 2 + (pose.look - metres) * scale - pose.lift * height;
      expect(at(4.9)).toBeGreaterThan(80);
      // The foot may stand behind the heading, never behind the list.
      expect(at(0.2)).toBeLessThan(height - 250);
      // Inside the wall of the hall.
      expect(pose.back).toBeLessThan(14);
    }
  }
});

describe("the look back at an outage", () => {
  const pose = poseFor(
    { from: "warranty", to: "warranty", blend: 0, textBeside: false },
    { width: 1440, height: 860, layout: "wide" },
  );

  it("comes from the other side and stays inside the baked wall", () => {
    for (const side of [-1, 1])
      for (let seconds = 0; seconds < 40; seconds += 0.5) {
        const { turn, height, back } = lookBack(pose, { x: 3 }, side, seconds, "wide");
        expect(Math.sign(turn)).toBe(side);
        // The pointer adds four degrees, and the wall ends at 35.
        expect(Math.abs(turn)).toBeLessThanOrEqual(31);
        expect(height).toBeGreaterThan(0.6);
        expect(back).toBeLessThan(pose.back);
      }
  });

  it("keeps the whole system in the picture on phones", () => {
    const { back, pan } = lookBack(pose, { x: 3 }, 1, 2, "tall");
    expect(back / pose.back).toBeGreaterThan(0.95);
    expect(pan).toBe(pose.pan);
  });
});

it("comes closer for a print than for a page, and stays in the middle", () => {
  for (const { slug } of systems)
    for (const layout of ["tall", "side"] as const) {
      const frame = { width: layout === "tall" ? 632 : 1372, height: 680, layout };
      const [page, paper] = [
        poseFor({ from: slug, to: slug, blend: 0, textBeside: true }, frame),
        poseOnPaper(slug, frame),
      ];
      expect(paper.back).toBeLessThan(page.back);
      expect(paper.shift).toBe(0);
      expect(paper.turn).toBe(page.turn);
    }
});

describe("the look down on the embers", () => {
  const wall = 12;
  const names = [OPENING, ...systems.map((s) => s.slug)];

  it("only starts once they move", () => {
    const pose = poseFor(at(OPENING), desktop);
    expect(overlook(pose, 0, "wide")).toBe(pose);
  });

  it("rises over the basin from every shot, and never sinks", () => {
    for (const frame of [desktop, phone])
      for (const name of names) {
        const pose = poseFor(at(name), frame);
        const above = overlook(pose, 1, frame.layout);
        expect(above.height).toBeGreaterThanOrEqual(pose.height);
        expect(above.height).toBeLessThan(wall);
        expect(above.look).toBeLessThanOrEqual(pose.look);
      }
  });
});

it("comes close to what hangs in the air, and never turns by itself", () => {
  for (const frame of [desktop, phone])
    for (const { slug } of systems) {
      const pose = poseFor(at(slug), frame);
      const close = standStill(pose, { x: 2, y: 1.4 }, frame.layout);
      expect(close.turn).toBe(pose.turn);
      expect(close.back).toBeLessThan(pose.back);
      // Far enough to stay outside of the shapes.
      expect(close.back).toBeGreaterThan(6);
    }
});
