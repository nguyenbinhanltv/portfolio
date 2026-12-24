/** The visit that goes through the building by itself: where it stops, and what is said there. */
import type { PlaceName } from "../hall/buildings";
import { profile, years } from "./profile";
import { type Entry, grouped } from "./project";
import { rooms } from "./rooms";
import { systems } from "./systems";
import type { Break } from "./types";

export interface Stop {
  /** Below the first page. */
  to: string;
  room: string;
  title: string;
  /** One sentence after the other, each for so many seconds. */
  says: [text: string, seconds: number][];
  /** What happens to the system with the second sentence. */
  drill?: { slug: string; load: number; broken?: Break };
}

/** Seconds for the way to a room and its first sentence, for what fails there, and for a room without a system. */
const [ARRIVE, FAILS, LOOK] = [5.5, 6, 7];

const COUNTS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
const several = (count: number, one: string) =>
  `${COUNTS[count] ?? count} ${one}${count === 1 ? "" : "s"}`;
const listed = (names: string[]) =>
  names.length < 2 ? names.join() : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;

const roomOf = (id: PlaceName) => rooms.find((room) => room.id === id)!;

export function stopsOf(projects: Entry[]): Stop[] {
  const groups = grouped(projects);
  const kinds = groups.map(([heading, { length }], i) => {
    const said = several(length, heading.toLowerCase().replace(/s$/, ""));
    return i ? said.toLowerCase() : said;
  });
  const names = groups.flatMap(([, group]) => group.map(({ data }) => data.title));
  const lab = roomOf("workshop");
  const about = roomOf("shaft");
  return [
    ...systems.map(({ slug, title, brief, scenario }): Stop => {
      const { load, drop, text } = scenario;
      return {
        to: `work/${slug}/`,
        room: rooms.find(({ to }) => to === `work/${slug}/`)!.name,
        title,
        says: [
          [brief, ARRIVE],
          [text, FAILS],
        ],
        drill: { slug, load, ...(drop && { broken: ["all", drop] satisfies Break }) },
      };
    }),
    {
      to: lab.to,
      room: lab.name,
      title: "Lab",
      says: [[`${listed(kinds)} that I make myself: ${listed(names)}.`, LOOK]],
    },
    {
      to: about.to,
      room: about.name,
      title: profile.name,
      says: [[`${profile.brief.join(" ")}. ${years}.`, LOOK]],
    },
  ];
}

/** What the button promises. */
export const secondsOf = (stops: Stop[]) =>
  stops.reduce((sum, { says }) => sum + says.reduce((all, [, seconds]) => all + seconds, 0), 0);
