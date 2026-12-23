import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { dropAt, Fall, GAP } from "./fall";
import { ROOF } from "./outside";
import type { Layout } from "./shapes";
import { Stand } from "./trip";

/** The first shot of the front page. */
function first(): Stand {
  const end = new Stand();
  end.position.set(-2, 1.9, 12.4);
  const camera = new THREE.PerspectiveCamera();
  camera.position.copy(end.position);
  camera.lookAt(0, 2.5, 0);
  end.turn.copy(camera.quaternion);
  return Object.assign(end, { fov: 40, shift: 0.1, lift: 0.05 });
}

const STEP = 1 / 60;

describe.each<Layout>(["wide", "tall", "side"])("the fall on a %s screen", (layout) => {
  const end = first();
  const watch = () => {
    const fall = new Fall();
    const seen: { y: number; back: number; moved: number }[] = [];
    let last: THREE.Vector3 | undefined;
    for (let i = 0; i < 600 && !fall.over; i++) {
      fall.step(STEP, true);
      const now = new Stand();
      fall.stand(end, layout, now);
      const { position } = now;
      seen.push({
        y: position.y,
        back: Math.hypot(position.x, position.z),
        moved: last ? position.distanceTo(last) : 0,
      });
      last = position;
    }
    return { fall, seen };
  };

  it("begins over the roof and ends where the page wants the camera", () => {
    const { fall, seen } = watch();
    expect(seen[0]!.y).toBeGreaterThan(ROOF + 5);
    const now = new Stand();
    fall.stand(end, layout, now);
    expect(now.position.distanceTo(end.position)).toBeLessThan(0.01);
    expect(now.turn.angleTo(end.turn)).toBeLessThan(0.01);
    expect([now.fov, now.shift, now.lift]).toEqual([
      expect.closeTo(end.fov),
      expect.closeTo(end.shift),
      expect.closeTo(end.lift),
    ]);
  });

  it("goes through the gap between the bars, outside of the lamp ring, and never jumps", () => {
    const { seen } = watch();
    for (const { y, back, moved } of seen) {
      // A step through the gap is the fastest one.
      expect(moved).toBeLessThan(0.75);
      if (Math.abs(y - GAP.y) < 0.4) expect(Math.abs(back - GAP.z)).toBeLessThan(0.5);
      // The ring with its lamps ends 3.2 m from the middle.
      if (Math.abs(y - 7.6) < 0.6) expect(back).toBeGreaterThan(3.6);
      expect(y).toBeGreaterThan(1);
    }
  });
});

describe("the time that the fall takes", () => {
  /** Seconds until it is over, and how far the power has come on by then. */
  const last = (fps: number, { ready = 0, hurry = false } = {}) => {
    const fall = new Fall();
    if (hurry) fall.hurry();
    let [seconds, power] = [0, 0];
    while (!fall.over && seconds < 30) {
      power += fall.step(1 / fps, seconds >= ready);
      seconds += 1 / fps;
    }
    return { seconds, power };
  };

  it("is about four seconds, and much less for whoever scrolls or clicks", () => {
    expect(last(60).seconds).toBeGreaterThan(3);
    expect(last(60).seconds).toBeLessThan(4.5);
    expect(last(60, { hurry: true }).seconds).toBeLessThan(1.4);
  });

  it("does not depend on the frame rate", () => {
    const [slow, fast] = [last(24), last(120)];
    expect(Math.abs(slow.seconds - fast.seconds)).toBeLessThan(0.1);
    expect(Math.abs(slow.power - fast.power)).toBeLessThan(0.15);
  });

  it("waits over the roof until the hall can be shown", () => {
    const fall = new Fall();
    for (let i = 0; i < 600; i++) expect(fall.step(STEP, false)).toBe(0);
    expect([fall.since, fall.hit]).toEqual([0, false]);
    expect(last(60, { ready: 5 }).seconds).toBeCloseTo(5 + last(60).seconds - 1.25, 1);
  });

  it("brings no power before the drop has hit the water", () => {
    const fall = new Fall();
    for (let i = 0; i < 400; i++) {
      const on = fall.step(STEP, true);
      expect(on > 0).toBe(fall.hit && on !== 0);
      if (!fall.hit) expect(dropAt(fall.since)).toBeGreaterThan(0);
    }
    expect(dropAt(0)).toBeGreaterThan(ROOF);
  });
});
