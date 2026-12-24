import { describe, expect, it } from "vitest";
import { aheadOf, clockIn, HERE, moments, nowHere, placeOf, proposed, shown } from "./hours";
import { CALL, MOST, topics, withCall } from "./letter";

/** A Thursday, and the next day is Christmas. */
const NOW = new Date("2026-12-24T08:32:00Z");
const ZONES = [
  "Europe/Berlin",
  "Europe/London",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "America/Argentina/Buenos_Aires",
  "Asia/Tokyo",
  "Asia/Kolkata",
  "Asia/Kathmandu",
  "Asia/Ho_Chi_Minh",
  "Asia/Dubai",
  "Australia/Sydney",
  "Pacific/Auckland",
  "Pacific/Honolulu",
  "UTC",
];

it("knows how far apart two places are", () => {
  expect(aheadOf("Europe/Berlin", NOW)).toBe(6 * 60);
  expect(aheadOf("Europe/Berlin", new Date("2026-07-01T08:00:00Z"))).toBe(5 * 60);
  expect(aheadOf("America/Los_Angeles", NOW)).toBe(15 * 60);
  expect(aheadOf("Asia/Tokyo", NOW)).toBe(-2 * 60);
  expect(aheadOf("Asia/Kolkata", NOW)).toBe(90);
  expect(aheadOf(HERE.zone, NOW)).toBe(0);
});

it("says what time it is there", () => {
  expect(nowHere("Europe/Berlin", NOW)).toBe(
    "It is 15:32 in Ho Chi Minh City, 6 hours ahead of you.",
  );
  expect(nowHere("Asia/Tokyo", NOW)).toContain("2 hours behind you");
  expect(nowHere("Asia/Bangkok", NOW)).toContain("the same as for you");
  expect(nowHere("Asia/Kolkata", NOW)).toContain("1 h 30 min ahead of you");
  expect(nowHere("Asia/Taipei", NOW)).toContain("1 hour behind");
  expect(nowHere("America/New_York", NOW, true)).toContain("It is 3:32 PM in");
});

describe.each(ZONES)("from %s", (zone) => {
  const found = moments(zone, NOW);

  it("finds three days, when both work and nobody has to get up at night", () => {
    expect(found).toHaveLength(3);
    expect(new Set(found.map((at) => clockIn(zone, at).date)).size).toBe(3);
    for (const at of found) {
      expect(at.getTime() - NOW.getTime()).toBeGreaterThan(18 * 3_600_000);
      expect(clockIn(zone, at).minute).toBe(0);
      for (const clock of [clockIn(zone, at), clockIn(HERE.zone, at)]) {
        expect([1, 2, 3, 4, 5]).toContain(clock.weekday);
        expect(clock.hour).toBeGreaterThanOrEqual(8);
        expect(clock.hour + clock.minute / 60).toBeLessThanOrEqual(20);
      }
    }
  });

  it("keeps every message short enough for an invitation on LinkedIn", () => {
    const reads = [undefined, { title: "VitaChain rewards platform", lab: false }];
    for (const at of found)
      for (const read of reads)
        for (const { text } of topics(read))
          expect(withCall(text, proposed(zone, at, true)).length).toBeLessThanOrEqual(MOST);
  });
});

it("offers the hours that suit both", () => {
  const hours = (zone: string) => moments(zone, NOW).map((at) => shown(zone, at));
  expect(hours("Europe/Berlin")).toEqual([
    "Mon 28 Dec, 10:00",
    "Tue 29 Dec, 09:00",
    "Wed 30 Dec, 10:00",
  ]);
  // Morning there is evening here, and the other way round.
  expect(new Set(hours("America/New_York").map((h) => h.slice(-5)))).toEqual(
    new Set(["08:00", "20:00"]),
  );
});

it("leaves out the days on which people rest", () => {
  const days = (now: string) =>
    moments("Europe/Berlin", new Date(now)).map((at) => clockIn(HERE.zone, at).date);
  expect(days("2026-12-31T01:00:00Z")).toEqual(["4 January", "5 January", "6 January"]);
  expect(days("2026-04-28T12:00:00Z")).toEqual(["29 April", "4 May", "5 May"]);
});

it("writes the time of the reader first, and the day where it differs", () => {
  const at = new Date("2026-12-28T09:00:00Z");
  expect(proposed("Europe/Berlin", at)).toBe(
    " on Mon 28 December, 16:00 your time (10:00 in Berlin)",
  );
  const late = new Date("2026-12-29T01:00:00Z");
  expect(proposed("America/New_York", late, true)).toBe(
    " on Tue 29 December, 08:00 your time (Mon 8:00 PM in New York)",
  );
  expect(proposed("Asia/Bangkok", at)).toBe(" on Mon 28 December, 16:00");
});

it("names zones as people do", () => {
  expect(placeOf("America/Argentina/Buenos_Aires")).toBe("in Buenos Aires");
  expect(placeOf("Etc/UTC")).toBe("UTC");
  expect(placeOf("Asia/Calcutta")).toBe("in Kolkata");
});

it("puts the time where the message asks for a call, or asks for one", () => {
  const when = " on Mon 28 December, 16:00";
  expect(withCall(`Hi An. ${CALL}`, when)).toBe(
    "Hi An. Do you have time for a short call on Mon 28 December, 16:00?",
  );
  expect(withCall("Hi An, I like it.", when)).toBe(
    "Hi An, I like it. Could we talk on Mon 28 December, 16:00?",
  );
  // Taken out again and put back in, it is still asked once.
  expect(withCall("Hi An, I like it. Could we talk?", when)).toBe(
    "Hi An, I like it. Could we talk on Mon 28 December, 16:00?",
  );
  expect(withCall("Hi An, I have a question about your work: ", when)).toBe(
    "Hi An, I have a question about your work. Could we talk on Mon 28 December, 16:00?",
  );
});
