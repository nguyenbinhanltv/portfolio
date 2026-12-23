import { expect, it } from "vitest";
import { systems } from "../content/systems";
import { doorTo, placeOf, PLACES, roomOf } from "./buildings";
import { doorInView, DOORS, lightAt } from "./doors";

it("has one system at most in every room, and the rest in the hall", () => {
  const rooms = systems.map(({ slug }) => placeOf(slug)).filter((place) => place !== "hall");
  expect(new Set(rooms).size).toBe(rooms.length);
  // The shaft and the roof are for people, not for systems, and the workshop is for the Lab.
  expect(new Set(["hall", "shaft", "surface", "workshop", ...rooms])).toEqual(new Set(PLACES));
  expect(placeOf("lab")).toBe("workshop");
});

it("leads to a room through the door of its project, and back through the only one there", () => {
  const bay = (slug: string) => DOORS.find((d) => d.slug === slug)!.bay;
  expect(doorTo("hall", "archive")).toEqual({ bay: bay("warranty"), floor: 0 });
  expect(doorTo("archive", "hall")).toEqual({ bay: 18, floor: 0 });
  expect(doorTo("hall", "dispatch")).toEqual({ bay: bay("dashcam"), floor: 0 });
  expect(doorTo("dispatch", "archive")).toEqual({ bay: 54, floor: 0 });
});

it("leads up to the workshop, and down again on the ground", () => {
  expect(doorTo("hall", "workshop")).toEqual({ bay: 18, floor: 5.7 });
  expect(doorTo("vault", "workshop").floor).toBe(0);
  expect(doorTo("workshop", "hall")).toEqual({ bay: 54, floor: 0 });
});

it("finds the light that burns behind a door in any building", () => {
  for (const [i, { bay }] of DOORS.entries()) expect(lightAt(bay)).toBe(i);
  expect(lightAt(18)).toBeGreaterThanOrEqual(0);
});

it("lights no door for a project whose room this is", () => {
  const view = { from: "warranty", to: "dashcam", blend: 0, textBeside: true };
  expect(doorInView({ ...view, places: ["archive", "hall"] })).toBe(-1);
  expect(doorInView({ ...view, places: ["hall", "hall"] })).toBe(0);
  expect(doorInView({ ...view, blend: 1, places: ["archive", "hall"] })).toBe(1);
});

it("runs a room on services of its own system, which a visitor can take down", () => {
  for (const { slug, nodes } of systems)
    for (const id of roomOf(placeOf(slug)).runsOn)
      expect(nodes.find((n) => n.id === id)?.kind).toBe("service");
});
