import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { FARTHEST, Orbit, resist, walkAround } from "./orbit";
import { OPENING, poseFor } from "./shots";

const FRAME = 1 / 60;
const shot = { turn: 0, height: 2 };
const run = (orbit: Orbit, seconds: number, at = shot) => {
  for (let t = 0; t < seconds; t += FRAME) orbit.step(FRAME, at);
};

describe("orbit", () => {
  it("follows the hand one to one at first and never passes the end", () => {
    expect(resist(1, 30)).toBeCloseTo(1, 1);
    expect(resist(-1, 30)).toBeCloseTo(-1, 1);
    expect(resist(1000, 30)).toBeLessThanOrEqual(30);
    expect(resist(10, 0)).toBe(0);
  });

  it("answers at once when the hand turns back at the end", () => {
    const orbit = new Orbit(false);
    orbit.grab();
    for (let i = 0; i < 30; i++) {
      orbit.drag(-0.2, 0);
      orbit.step(FRAME, shot);
    }
    const end = orbit.turn;
    orbit.drag(0.25, 0);
    run(orbit, 1);
    expect(end - orbit.turn).toBeGreaterThan(8);
  });

  it("keeps the camera in front of the baked wall and above the water in every shot", () => {
    const desktop = { width: 1920, height: 1080, layout: "wide" } as const;
    for (const name of [OPENING, ...systems.map((s) => s.slug), "lab", "about", "contact"]) {
      const at = poseFor({ from: name, to: name, blend: 0, textBeside: false }, desktop);
      for (const way of [-1, 1]) {
        const orbit = new Orbit(false);
        orbit.grab();
        for (let i = 0; i < 40; i++) orbit.drag(way * 0.2, way * 0.2);
        run(orbit, 3, at);
        expect(Math.abs(at.turn + orbit.turn)).toBeLessThanOrEqual(FARTHEST);
        expect(at.height + orbit.height).toBeGreaterThanOrEqual(0.79);
        expect(at.height + orbit.height).toBeLessThanOrEqual(6.21);
      }
    }
  });

  it("lets a wide screen walk the whole circle, and takes the short way back", () => {
    const orbit = new Orbit(false);
    orbit.grab();
    let [far, before, jumps] = [0, 0, 0];
    for (let i = 0; i < 300; i++) {
      orbit.drag(-0.01, 0);
      orbit.step(FRAME, shot, true);
      far = Math.max(far, orbit.turn);
      const moved = orbit.turn - before;
      // It may count from the other side, but the camera itself never jumps.
      jumps = Math.max(jumps, Math.abs(moved - Math.round(moved / 360) * 360));
      before = orbit.turn;
    }
    expect(far).toBeGreaterThan(170);
    expect(jumps).toBeLessThan(2);
    expect(Math.abs(orbit.turn)).toBeLessThan(190);
  });

  it("stays clear of the fins and the plants on that walk", () => {
    const at = { back: 12.6, fov: 49 };
    expect(walkAround(at, 0, 1.9)).toEqual({ back: 12.6, fov: 49, height: 1.9 });
    for (const turn of [90, 180, -90, 270, -200]) {
      const { back, height } = walkAround(at, turn, 0.8);
      expect(back).toBeLessThan(10.45);
      expect(height).toBeGreaterThan(2);
    }
    // One that is close to a service already stays there.
    expect(walkAround({ back: 4, fov: 40 }, 90, 1)).toEqual({ back: 4, fov: 40, height: 1 });
  });

  it("glides on when let go, then stays where it stopped", () => {
    const orbit = new Orbit(false);
    orbit.grab();
    for (let i = 0; i < 12; i++) {
      orbit.drag(-0.01, 0);
      orbit.step(FRAME, shot);
    }
    const letGo = orbit.turn;
    orbit.release();
    run(orbit, 3);
    const stopped = orbit.turn;
    expect(stopped).toBeGreaterThan(letGo + 2);
    run(orbit, 3);
    expect(orbit.turn).toBeCloseTo(stopped, 1);
  });

  it("goes back when the page moves to another shot", () => {
    const orbit = new Orbit(false);
    orbit.grab();
    orbit.drag(-0.2, 0.2);
    run(orbit, 1);
    orbit.release();
    expect(orbit.turn).toBeGreaterThan(8);
    run(orbit, 4, { turn: 18, height: 1 });
    expect(orbit.turn).toBeCloseTo(0, 1);
    expect(orbit.height).toBeCloseTo(0, 1);
  });

  it("turns by hand without gliding for visitors who asked for less motion", () => {
    const orbit = new Orbit(true);
    orbit.grab();
    orbit.drag(-0.1, 0);
    orbit.step(FRAME, shot);
    const letGo = orbit.turn;
    expect(letGo).toBeGreaterThan(5);
    orbit.release();
    run(orbit, 2);
    expect(orbit.turn).toBe(letGo);
    orbit.step(FRAME, { turn: 18, height: 1 });
    expect(orbit.turn).toBe(0);
  });
});
