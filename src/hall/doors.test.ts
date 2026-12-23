import * as THREE from "three";
import { expect, it } from "vitest";
import build from "../../art/build.py?raw";
import { systems } from "../content/systems";
import { DOORS, doorInView, IDLE, lightDoors } from "./doors";

const view = (from: string, to = from, blend = 0) => ({ from, to, blend, textBeside: false });

it("has one door for each project, where the building has them", () => {
  expect(DOORS.map((d) => d.slug)).toEqual(systems.map((s) => s.slug));
  const bays = /^PORTALS = \((.+?)\)/m.exec(build)![1]!.split(",").map(Number);
  expect(DOORS.map((d) => d.bay)).toEqual(bays);
});

it("knows the door of the project in view", () => {
  expect(doorInView(view("opening", "warranty", 0.2))).toBe(-1);
  expect(doorInView(view("opening", "warranty", 0.8))).toBe(0);
  expect(doorInView(view("vitachain"))).toBe(3);
  expect(doorInView(view("about"))).toBe(-1);
});

it("lights that door and dims the others, then all alike again", () => {
  const doors = new THREE.Vector4().setScalar(IDLE);
  for (let i = 0; i < 180; i++) lightDoors(doors, 1, 1 / 60);
  expect(doors.y).toBeGreaterThan(IDLE * 2);
  expect(Math.max(doors.x, doors.z, doors.w)).toBeLessThan(IDLE);
  for (let i = 0; i < 180; i++) lightDoors(doors, -1, 1 / 60);
  for (const v of doors.toArray()) expect(v).toBeCloseTo(IDLE, 2);
});
