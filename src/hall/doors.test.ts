import { expect, it } from "vitest";
import build from "../../art/build.py?raw";
import { systems } from "../content/systems";
import { DOORS, doorInView, IDLE, lightDoors } from "./doors";

const view = (from: string, to = from, blend = 0) => ({ from, to, blend, textBeside: false });

it("has one door for each project and one for the Lab, where the building has them", () => {
  expect(DOORS.map((d) => d.slug)).toEqual([...systems.map((s) => s.slug), "lab"]);
  const bays = /^PORTALS = \((.+?)\)/m.exec(build)![1]!.split(",").map(Number);
  const [bay, floor] = /^UPSTAIRS, FLOOR, LIFT = ([\d., ]+)/m
    .exec(build)![1]!
    .split(",")
    .map(Number);
  expect(DOORS.map((d) => d.bay)).toEqual([...bays, bay]);
  expect(DOORS.map((d) => d.floor ?? 0)).toEqual([...bays.map(() => 0), floor]);
});

it("knows the door of the project in view", () => {
  expect(doorInView(view("opening", "warranty", 0.2))).toBe(-1);
  expect(doorInView(view("opening", "warranty", 0.8))).toBe(0);
  expect(doorInView(view("vitachain"))).toBe(3);
  expect(doorInView(view("lab"))).toBe(4);
  expect(doorInView(view("about"))).toBe(-1);
});

it("lights that door and dims the others, then all alike again", () => {
  const doors = DOORS.map((): number => IDLE);
  for (let i = 0; i < 180; i++) lightDoors(doors, 1, 1 / 60);
  expect(doors[1]).toBeGreaterThan(IDLE * 2);
  expect(Math.max(...doors.toSpliced(1, 1))).toBeLessThan(IDLE);
  for (let i = 0; i < 180; i++) lightDoors(doors, -1, 1 / 60);
  for (const v of doors) expect(v).toBeCloseTo(IDLE, 2);
});
