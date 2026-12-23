import { describe, expect, it } from "vitest";
import { silence, type Heard } from "./heard";
import { beatOf, mixOf, noteOf, type Mix } from "./mix";
import { CHORD, ROOMS } from "./rooms";

const heard = (change: Partial<Heard> = {}): Heard => {
  const h = silence();
  h.power = 1;
  h.system = "any";
  h.services = 7;
  h.up.fill(1);
  h.strain.fill(0.3);
  return Object.assign(h, change);
};
const mix = (change?: Partial<Heard>) => mixOf(heard(change), {} as Mix);

describe("the mix", () => {
  it("rains louder the more it rains, and loudest under the open sky", () => {
    expect(mix().rain).toBe(0);
    expect(mix({ rain: 1 }).rain).toBeGreaterThan(mix({ rain: 0.3 }).rain);
    expect(mix({ rain: 1, place: "surface" }).rain).toBeGreaterThan(mix({ rain: 1 }).rain);
    expect(mix({ rain: 1, place: "shaft" }).rain).toBeLessThan(mix({ rain: 1 }).rain);
  });

  it("holds its breath while a hand holds the time", () => {
    const still = mix({ pace: 0, rain: 1 });
    expect([still.rain, still.water, still.drops]).toEqual([0, 0, 0]);
    expect(still.pitch).toBeLessThan(mix().pitch);
  });

  it("is dull under water, and clear again above", () => {
    expect(mix({ under: 1 }).through).toBeCloseTo(420);
    expect(mix().through).toBeCloseTo(18000);
  });

  it("has the wind of the flight, and a hum only while there is power", () => {
    expect(mix({ speed: 16 }).wind).toBeGreaterThan(3 * mix().wind);
    expect(mix({ power: 0, place: "station" }).hum).toBe(0);
  });

  it("never leaves the range of a slider, in any place", () => {
    for (const place of Object.keys(ROOMS) as (keyof typeof ROOMS)[])
      for (const wild of [{}, { rain: 9, speed: 400, kiln: 7, under: 3 }, { above: -4, pace: 6 }]) {
        const m = mix({ place, ...wild });
        for (const level of [m.water, m.rain, m.pour, m.wind, m.hum, m.fire, m.near])
          expect(level >= 0 && level <= 1).toBe(true);
      }
  });
});

describe("the note of a service", () => {
  it("is gone while the service is down, and with the mains", () => {
    const h = heard();
    h.up[2] = 0;
    expect(noteOf(h, 1)).toBeGreaterThan(0);
    expect(noteOf(h, 2)).toBe(0);
    expect(noteOf(heard({ power: 0 }), 1)).toBe(0);
    expect(noteOf(heard(), 7)).toBe(0);
  });

  it("leaves two lamps of the room where no system stands", () => {
    const h = heard({ system: undefined });
    expect([0, 1, 2, 6].map((i) => noteOf(h, i) > 0)).toEqual([true, true, false, false]);
  });

  it("trembles only near its limit", () => {
    expect(beatOf(0.4)).toBeCloseTo(beatOf(0));
    expect(beatOf(1.3)).toBeGreaterThan(5);
  });

  it("has a tone of its own, in a chord of nothing but fifths and octaves", () => {
    expect(new Set(CHORD).size).toBe(CHORD.length);
    for (const tone of CHORD) {
      let rest = tone * 8;
      for (const step of [2, 3]) while (rest % step === 0) rest /= step;
      expect(rest).toBe(1);
    }
  });

  it("is missed when it is gone, whichever it is", () => {
    const h = heard({ services: 8 });
    for (let i = 0; i < 8; i++) expect(noteOf(h, i)).toBeGreaterThan(noteOf(h, 0) / 2);
  });
});
