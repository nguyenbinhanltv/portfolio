import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { FAR_END, mouthFor, Stand, Trip } from "./trip";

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
