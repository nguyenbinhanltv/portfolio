/** When two people in two time zones can talk. Everything comes from the clock of the visitor. */

/** Where An is, see the facts of About. */
export const HERE = { place: "Ho Chi Minh City", zone: "Asia/Ho_Chi_Minh" };
/** A call may begin between these hours, and better between the inner two. For both sides. */
const MAY = [8, 20] as const;
const BETTER = [9, 16] as const;
/** Hours that An has to read the message first. */
const NOTICE = 18;
/** Days with a fixed date on which one side or the other rests. The first three are holidays in Vietnam. */
const RESTS = ["1 January", "30 April", "2 September", "1 May", "25 December"];
const HOUR = 3_600_000;

interface Clock {
  /** 0 is Sunday. */
  weekday: number;
  date: string;
  hour: number;
  minute: number;
}
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const readers = new Map<string, Intl.DateTimeFormat>();

/** What the clock on the wall says in a time zone. */
export function clockIn(zone: string, at: Date): Clock {
  let reader = readers.get(zone);
  if (!reader)
    readers.set(
      zone,
      (reader = new Intl.DateTimeFormat("en-GB", {
        timeZone: zone,
        weekday: "short",
        day: "numeric",
        month: "long",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      })),
    );
  const parts = Object.fromEntries(reader.formatToParts(at).map((p) => [p.type, p.value]));
  return {
    weekday: DAYS.indexOf(parts.weekday!),
    date: `${parts.day} ${parts.month}`,
    hour: Number(parts.hour),
    minute: Number(parts.minute),
  };
}

/** Minutes that An is ahead of a zone. Negative for whoever lives further east. */
export function aheadOf(zone: string, at: Date): number {
  const [here, there] = [clockIn(HERE.zone, at), clockIn(zone, at)];
  // On another date it is the day before or the day after, never further.
  const days = [0, 1, -1].find((d) => (there.weekday + d + 7) % 7 === here.weekday) ?? 0;
  return (days * 24 + here.hour - there.hour) * 60 + here.minute - there.minute;
}

const two = (n: number) => String(n).padStart(2, "0");
/** "16:00", or "4:00 PM" for people who are used to that. */
export const timeOf = ({ hour, minute }: Clock, noon = false) =>
  noon
    ? `${hour % 12 || 12}:${two(minute)} ${hour < 12 ? "AM" : "PM"}`
    : `${two(hour)}:${two(minute)}`;

/** "It is 16:32 in Ho Chi Minh City, 6 hours ahead of you." */
export function nowHere(zone: string, at: Date, noon = false): string {
  const ahead = aheadOf(zone, at);
  const [hours, minutes] = [Math.floor(Math.abs(ahead) / 60), Math.abs(ahead) % 60];
  const apart = minutes ? `${hours} h ${minutes} min` : `${hours} hour${hours === 1 ? "" : "s"}`;
  const how = ahead
    ? `, ${apart} ${ahead > 0 ? "ahead of" : "behind"} you`
    : ", the same as for you";
  return `It is ${timeOf(clockIn(HERE.zone, at), noon)} in ${HERE.place}${how}.`;
}

/** Browsers may still use the names that these cities had when the zones were written down. */
const NAMES: Record<string, string> = {
  Calcutta: "Kolkata",
  Katmandu: "Kathmandu",
  Rangoon: "Yangon",
  Kiev: "Kyiv",
};
/** "Europe/Berlin" is in Berlin. Zones without a city are named as they are. */
export function placeOf(zone: string): string {
  if (/^(Etc\/|UTC|GMT)/.test(zone) || !zone.includes("/")) return zone.replace("Etc/", "");
  const city = zone.split("/").at(-1)!.replaceAll("_", " ");
  return `in ${NAMES[city] ?? city}`;
}

const works = ({ weekday, date }: Clock) => weekday > 0 && weekday < 6 && !RESTS.includes(date);
const may = ({ hour, minute }: Clock) => hour >= MAY[0] && hour + minute / 60 <= MAY[1];
/** Hours outside of what suits most people. */
const early = ({ hour, minute }: Clock) =>
  Math.max(0, BETTER[0] - hour, hour + minute / 60 - BETTER[1]);

/** Three moments on three days, at a full hour for the visitor, on a working day for both. */
export function moments(zone: string, now: Date): Date[] {
  const first = now.getTime() + NOTICE * HOUR;
  const start = first - (first % 60_000) + (60 - clockIn(zone, new Date(first)).minute) * 60_000;
  const days = new Map<string, { at: Date; hour: number; cost: number }[]>();
  for (let i = 0; i < 24 * 14; i++) {
    const at = new Date(start + i * HOUR);
    const [you, here] = [clockIn(zone, at), clockIn(HERE.zone, at)];
    if (![you, here].every((c) => works(c) && may(c))) continue;
    const hours = days.get(you.date) ?? [];
    hours.push({ at, hour: you.hour, cost: early(you) + early(here) });
    days.set(you.date, hours);
  }
  return [...days.values()].slice(0, 3).map((hours, day) => {
    const least = Math.min(...hours.map(({ cost }) => cost));
    const good = hours.filter(({ cost }) => cost < least + 0.5);
    // The middle of the morning first, and on the second day the hour furthest from it.
    const from = (h: { hour: number }) => Math.abs(h.hour - 10);
    good.sort((a, b) => from(a) - from(b) || b.hour - a.hour);
    return (day === 1 ? good.at(-1)! : good[0]!).at;
  });
}

/** "Mon 28 Dec, 10:00", for whoever chooses. */
export function shown(zone: string, at: Date, noon = false): string {
  const clock = clockIn(zone, at);
  const [day, month] = clock.date.split(" ") as [string, string];
  const date = noon ? `${month.slice(0, 3)} ${day}` : `${day} ${month.slice(0, 3)}`;
  return `${DAYS[clock.weekday]} ${date}, ${timeOf(clock, noon)}`;
}

/** " on Mon 28 December, 16:00 your time (10:00 in Berlin)", for An, who reads it. */
export function proposed(zone: string, at: Date, noon = false): string {
  const [here, you] = [clockIn(HERE.zone, at), clockIn(zone, at)];
  const mine = `${DAYS[here.weekday]} ${here.date}, ${timeOf(here)}`;
  if (!aheadOf(zone, at)) return ` on ${mine}`;
  const day = you.weekday === here.weekday ? "" : `${DAYS[you.weekday]} `;
  return ` on ${mine} your time (${day}${timeOf(you, noon)} ${placeOf(zone)})`;
}
