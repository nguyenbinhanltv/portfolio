import { expect, it } from "vitest";
import type { Stop } from "../content/visit";
import { Walk } from "./walk";

const stop = (title: string, ...seconds: number[]): Stop => ({
  to: `${title}/`,
  room: "Room",
  title,
  says: seconds.map((s, i) => [`${title} ${i}`, s]),
});
const walk = () => new Walk([stop("a", 2, 3), stop("b", 4)]);

it("says one sentence after the other, and then goes on", () => {
  const w = walk();
  expect(w.step(1.9)).toBeUndefined();
  expect(w.step(0.1)).toBe("sentence");
  expect(w.text).toBe("a 1");
  expect(w.step(3)).toBe("room");
  expect([w.stop.title, w.text]).toEqual(["b", "b 0"]);
  expect(w.step(4)).toBe("over");
});

it("waits for a room, but not for one that never comes", () => {
  const w = walk();
  expect(w.step(2, false)).toBeUndefined();
  expect(w.step(1, true)).toBe("sentence");
  w.next();
  expect(w.step(11.9, false)).toBeUndefined();
  expect(w.step(0.1, false)).toBe("over");
});

it("goes on at once if somebody asks for it", () => {
  const w = walk();
  w.step(1);
  expect(w.next()).toBe("room");
  expect(w.step(3.9)).toBeUndefined();
  expect(w.next()).toBe("over");
});

it("fills the line of a room over all of its sentences", () => {
  const w = walk();
  w.step(1);
  expect([w.share(0), w.share(1)]).toEqual([0.2, 0]);
  w.step(1);
  w.step(1.5);
  expect(w.share(0)).toBeCloseTo(0.7);
  w.next();
  expect([w.share(0), w.share(1)]).toEqual([1, 0]);
});
