import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { landing, TOP, WALL } from "./shaft";
import { ROOF } from "./outside";
import type { PlaceName } from "./buildings";
import { Climb, Dive, FAR_END, mouthFor, setOut, Stand, Trip, wayFrom } from "./trip";

function standAt(x: number, y: number, z: number): Stand {
  const stand = new Stand();
  stand.position.set(x, y, z);
  const camera = new THREE.PerspectiveCamera();
  camera.position.copy(stand.position);
  camera.lookAt(0, 2.5, 0);
  stand.turn.copy(camera.quaternion);
  return Object.assign(stand, { fov: 40, shift: 0.2, lift: 0.05 });
}

/** From the shot of one project to the shot of another, on a desktop or outside of the wall. */
const ways = [
  { name: "a desktop", start: standAt(-3, 1.9, 12.2), end: standAt(3.5, 1, 10.8) },
  { name: "a phone", start: standAt(2, 3, 18), end: standAt(-1, 2.6, 18.1) },
];

describe.each(ways)("the way between two buildings on $name", ({ start, end }) => {
  const at = (share: number) => {
    const trip = new Trip("hall", "archive", -18, share);
    trip.lay(start, end);
    const now = new Stand();
    trip.stand(start, end, now);
    return { trip, now };
  };

  it("begins and ends where the camera stands", () => {
    for (const [share, stand] of [
      [0, start],
      [1, end],
    ] as const) {
      const { now } = at(share);
      expect(now.position.distanceTo(stand.position)).toBeLessThan(0.01);
      expect(now.turn.angleTo(stand.turn)).toBeLessThan(0.01);
      expect([now.fov, now.shift, now.lift]).toEqual([
        expect.closeTo(stand.fov),
        expect.closeTo(stand.shift),
        expect.closeTo(stand.lift),
      ]);
    }
  });

  it("changes the building only while the picture is black", () => {
    let last = at(0).trip.place;
    let changes = 0;
    for (let i = 1; i <= 1000; i++) {
      const { trip } = at(i / 1000);
      if (trip.place !== last) {
        changes++;
        expect(trip.veil).toBeGreaterThan(0.99);
      }
      last = trip.place;
    }
    expect([changes, last]).toEqual([1, "archive"]);
  });

  it("shows both ends in full light", () => {
    expect([at(0).trip.veil, at(1).trip.veil]).toEqual([0, 0]);
  });

  it("never jumps, except in the dark", () => {
    let before = at(0);
    for (let i = 1; i <= 400; i++) {
      const next = at(i / 400);
      if (next.trip.place === before.trip.place)
        expect(next.now.position.distanceTo(before.now.position)).toBeLessThan(0.35);
      before = next;
    }
  });

  it("stays over the water and the floor, and inside of the door", () => {
    for (let i = 0; i <= 200; i++) {
      const { now, trip } = at(i / 200);
      expect(now.position.y).toBeGreaterThan(0.6);
      const { x, z } = now.position;
      if (trip.place !== "hall" || Math.hypot(x, z) < 15 || z > 0) continue;
      const a = THREE.MathUtils.degToRad(-18);
      // The corridor is three metres wide.
      expect(Math.abs(x * Math.cos(a) + z * Math.sin(a))).toBeLessThan(1.1);
      expect(Math.hypot(x, z)).toBeLessThanOrEqual(FAR_END + 0.01);
    }
  });

  it("comes in through a passage that ends behind the camera", () => {
    expect(mouthFor(end)).toBeGreaterThan(Math.hypot(end.position.x, end.position.z) + 1);
  });
});

describe.each(ways)("the way up to the workshop on $name", ({ start, end }) => {
  const at = (share: number) => {
    const trip = wayFrom("hall", "workshop", share) as Trip;
    trip.lay(start, end);
    const now = new Stand();
    trip.stand(start, end, now);
    return { trip, now };
  };
  const up = Array.from({ length: 400 }, (_, i) => at(i / 400)).filter(
    ({ trip }) => trip.place === "hall",
  );
  const outOf = ({ x, z }: THREE.Vector3) => Math.hypot(x, z);

  it("goes over the rail of the gallery, and through the door behind it", () => {
    for (const { now } of up) {
      const { x, y, z } = now.position;
      const r = outOf(now.position);
      // The rail stands 11.5 m out, and its upper edge is at 6.98 m.
      if (r > 10.9 && z < 0) expect(y).toBeGreaterThan(7.15);
      if (r < 15 || z > 0) continue;
      const a = THREE.MathUtils.degToRad(18);
      expect(Math.abs(x * Math.cos(a) + z * Math.sin(a))).toBeLessThan(1.1);
      expect(y).toBeLessThan(5.7 + 2.9);
    }
  });

  it("passes beside whatever stands in the middle, and under or outside of the lamp ring", () => {
    for (const { now } of up) {
      const r = outOf(now.position);
      expect(r).toBeGreaterThan(2.4);
      if (now.position.y > 7) expect(r).toBeGreaterThan(4.6);
    }
  });

  it("comes back on the ground", () => {
    const back = wayFrom("workshop", "hall") as Trip;
    expect([back.door, back.floor]).toEqual([54, 0]);
  });
});

describe("setting out", () => {
  const ready = new Set<PlaceName>(["hall", "surface", "workshop"]);

  it("follows a page that leads from this building to the next", () => {
    expect(setOut("hall", "hall", "surface", "hall", ready)).toBe("follow");
    expect(setOut("surface", "hall", "surface", "surface", ready)).toBe("follow");
  });

  it("leaves a building that the page has nothing to do with", () => {
    // From the Lab to the list of work: it begins in the hall, and ends on the roof.
    expect(setOut("workshop", "hall", "surface", "hall", ready)).toBe("leave");
    expect(setOut("workshop", "hall", "hall", "hall", ready)).toBe("leave");
  });

  it("stays while the other building is not there yet", () => {
    expect(setOut("hall", "archive", "archive", "archive", ready)).toBeUndefined();
    expect(setOut("hall", "hall", "archive", "hall", ready)).toBeUndefined();
    expect(setOut("hall", "hall", "hall", "hall", ready)).toBeUndefined();
  });
});

describe("the pace", () => {
  const settle = (fps: number, hurry = false) => {
    const trip = new Trip("hall", "archive", -18);
    if (hurry) trip.hurry();
    let seconds = 0;
    while (trip.at < 1 && seconds < 20) {
      trip.step(1 / fps, 1);
      seconds += 1 / fps;
    }
    return seconds;
  };

  it("takes about three seconds, and much less in a hurry", () => {
    expect(settle(60)).toBeGreaterThan(2);
    expect(settle(60)).toBeLessThan(4);
    expect(settle(60, true)).toBeLessThan(1);
  });

  it("does not depend on the frame rate", () => {
    expect(Math.abs(settle(30) - settle(120))).toBeLessThan(0.15);
  });

  it("follows a page that is scrolled back", () => {
    const trip = new Trip("hall", "archive", -18);
    for (let i = 0; i < 60; i++) trip.step(1 / 60, 0.8);
    for (let i = 0; i < 400; i++) trip.step(1 / 60, 0);
    expect(trip.at).toBe(0);
  });
});

describe("the way through the water", () => {
  const above = standAt(-3, 1.9, 12.2);
  /** Over the edge of a landing, anywhere around. */
  const below = (storey: number, turn: number) =>
    standAt(Math.sin(turn) * 3.4, landing(storey) + 2.5, Math.cos(turn) * 3.4);
  const ways = [
    { name: "down to the first storey", from: "hall", to: "shaft", start: above, end: below(0, 0) },
    { name: "up from the fourth", from: "shaft", to: "hall", start: below(3, 2.8), end: above },
    {
      name: "up from the bottom",
      from: "shaft",
      to: "archive",
      start: standAt(-1, 1.3, -2.7),
      end: above,
    },
  ] as const;

  it.each(ways)("begins, ends, and never jumps in the light: $name", ({ from, to, start, end }) => {
    let last: { place: string; position: THREE.Vector3 } | undefined;
    for (let i = 0; i <= 400; i++) {
      const dive = new Dive(from, to, i / 400);
      dive.lay(start, end);
      const now = new Stand();
      dive.stand(start, end, now);
      const place = dive.place;
      if (i === 0) expect(now.position.distanceTo(start.position)).toBeLessThan(0.01);
      if (i === 400) {
        expect(now.position.distanceTo(end.position)).toBeLessThan(0.01);
        expect(now.turn.angleTo(end.turn)).toBeLessThan(0.01);
        expect(dive.veil).toBe(0);
      }
      if (last && last.place !== place) expect(dive.veil).toBeGreaterThan(0.95);
      else if (last) expect(now.position.distanceTo(last.position)).toBeLessThan(0.5);
      if (place === "shaft") {
        // Between the landings, over the water, and under the glass.
        expect(Math.hypot(now.position.x, now.position.z)).toBeLessThan(WALL - 1.35);
        expect(now.position.y).toBeGreaterThan(0.8);
        expect(now.position.y).toBeLessThan(TOP);
      } else expect(now.position.y).toBeGreaterThan(0);
      last = { place, position: now.position };
    }
  });

  it("leads to and from the shaft, and doors lead everywhere else", () => {
    expect(wayFrom("hall", "shaft")).toBeInstanceOf(Dive);
    expect(wayFrom("shaft", "archive")).toBeInstanceOf(Dive);
    expect(wayFrom("hall", "archive")).toBeInstanceOf(Trip);
  });
});

describe("the way to the roof", () => {
  const room = standAt(-3, 1.9, 12.2);
  const deep = standAt(1, landing(5) + 2.5, 3.2);
  const roof = standAt(0, ROOF + 3.9, 9.3);
  const ways = [
    { name: "from the hall", from: "hall", to: "surface", start: room, end: roof },
    { name: "back into a room", from: "surface", to: "archive", start: roof, end: room },
    { name: "from the shaft", from: "shaft", to: "surface", start: deep, end: roof },
    { name: "down into the shaft", from: "surface", to: "shaft", start: roof, end: deep },
  ] as const;

  it.each(ways)("ends where the camera stands, and never jumps: $name", (way) => {
    const { from, to, start, end } = way;
    let last: { place: string; position: THREE.Vector3 } | undefined;
    const places: string[] = [];
    for (let i = 0; i <= 600; i++) {
      const climb = new Climb(from, to, i / 600);
      climb.lay(start, end);
      const now = new Stand();
      climb.stand(start, end, now);
      const { place } = climb;
      if (places.at(-1) !== place) places.push(place);
      if (i % 600 === 0) {
        const there = i ? end : start;
        expect(now.position.distanceTo(there.position)).toBeLessThan(0.01);
        expect(now.turn.angleTo(there.turn)).toBeLessThan(0.01);
        expect(climb.veil).toBe(0);
      }
      const { x, y, z } = now.position;
      // The oculus needs no dark. The water does.
      if (last && last.place !== place && [last.place, place].includes("shaft"))
        expect(climb.veil).toBeGreaterThan(0.95);
      else if (last) expect(now.position.distanceTo(last.position)).toBeLessThan(0.6);
      if (place === "surface") expect(y).toBeGreaterThan(ROOF - 1);
      // Through the hole in the roof, and past the ring of projectors.
      if (place !== "shaft" && Math.abs(y - ROOF) < 0.6) expect(Math.hypot(x, z)).toBeLessThan(4.8);
      if (place !== "shaft" && Math.abs(y - 7.6) < 0.5)
        expect(Math.hypot(x, z)).toBeGreaterThan(3.6);
      last = { place, position: now.position };
    }
    const through = [from, to].includes("shaft" as never) ? ["hall"] : [];
    expect(places).toEqual([from, ...through, to]);
  });

  it("has the building of the visitor under the roof", () => {
    expect(new Climb("archive", "surface").building).toBe("archive");
    expect(new Climb("surface", "station").building).toBe("station");
    expect(new Climb("shaft", "surface").building).toBe("hall");
  });

  it("is the only one that leads there", () => {
    expect(wayFrom("station", "surface")).toBeInstanceOf(Climb);
    expect(wayFrom("surface", "shaft")).toBeInstanceOf(Climb);
  });
});
