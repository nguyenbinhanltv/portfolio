/**
 * What there is to do on this site, not only to read. The search leads there, the menu offers the first of
 * them, and the map says in which room they are. All of these addresses start something on arrival.
 */
import { type PlaceName, placeOf } from "../hall/buildings";
import { journeys } from "./follow";
import { LOSSES, type Place, placesOf } from "./places";
import { lossesOf } from "./losses";
import type { Note } from "./note";
import { stages } from "./pipeline";
import { problemPlaces, problems } from "./problems";
import { type Entry, playOf } from "./project";
import { systems } from "./systems";

export interface Act extends Place {
  act: true;
  /** Where the map offers it, and its name there. */
  room?: PlaceName;
  short?: string;
}
const act = (
  to: string,
  title: string,
  text: string,
  more: Pick<Act, "menu" | "room" | "short"> = {},
): Act => ({ to, title, tag: "Try it", says: [["", text]], act: true, ...more });

/** The one that goes from room to room, see visit.ts. */
export const VISIT = act(
  "map/#visit",
  "60-second visit",
  "Goes through the building by itself: four platforms and what fails in each, the workshop and the shaft.",
  { menu: "60-second visit" },
);

/** One piece of work, on its way through the system of a project. */
const follows = systems.map(({ slug, title }) => {
  const { name, stages } = journeys[slug]!;
  return act(
    `work/${slug}/#follow`,
    name,
    `${title}: from part to part in ${stages.length} steps, with a sentence for each.`,
    { room: placeOf(slug) },
  );
});

/** The first problem that can be tried on the page of problems. */
const tried = problems.find(({ trial }) => trial)!;

/** Those that do not depend on the projects of the Lab. */
export const acts: Act[] = [
  VISIT,
  act("#card", "My card", "Save An as a contact, or scan the code on the card with a phone.", {
    room: "surface",
  }),
  act(
    "#tour",
    "40-second tour",
    "One outage from start to finish: the load grows, the workers fail, and the queue keeps their jobs.",
    { menu: "40-second tour", room: "hall" },
  ),
  act(
    "#interview",
    "Interview me",
    "Six questions that every architect gets, and the running systems show the answers.",
    { menu: "Interview me", room: "hall" },
  ),
  act(
    "#report",
    "Incident report",
    "Takes the workers down and writes the report while it happens: timeline, impact, what held.",
    { room: "hall" },
  ),
  act("#challenge", "3-hit challenge", "Three hits and thirty seconds to make claims fail.", {
    menu: "3-hit challenge",
    room: "hall",
  }),
  act("about/#check", "Check your platform", "Five questions, and what would fail first.", {
    room: "shaft",
  }),
  act(
    `work/problems/#${tried.id}=without`,
    "With and without",
    `One outage, without and with ${tried.trial!.sides[1]!.name.replace("With ", "")}, and how much of the work fails in each.`,
  ),
  act("work/warranty/#plain", "In plain words", "Tells a project without technical terms."),
  act("work/#tool=redis", "Pick a tool", "Shows which projects were built with it, and what for."),
  act(
    "lab/pixel-kiln/#review",
    "Review sprites",
    "Four sprites from an agent: approve them or send them back, and the check says what it finds.",
    { room: "workshop" },
  ),
  act(
    "lab/pixel-kiln/#draw",
    "Draw your own",
    "A board of 16 by 16 pixels. The dust in the workshop stands as the drawing.",
    { menu: "Draw your own", room: "workshop" },
  ),
  act(
    "lab/aaa-studio/#pose",
    "Pose the figure",
    "Drag its hands and feet into two poses, and see the animation between them.",
    { room: "workshop", short: "Pose" },
  ),
  act(
    "lab/pipeline/#bug",
    "Ship a bug",
    "Sends a faulty version of a game to its players, through the four checks that stop it.",
    { room: "workshop" },
  ),
  act(
    `work/${systems[0]!.slug}/#diagram`,
    "Live architecture diagram",
    "Every platform has one: boxes and lines that move with the load, and what each part is made with.",
  ),
  ...follows,
];

/** What the projects of the Lab add: games to play, and to watch. */
export function actsOf(projects: Entry[]): Act[] {
  const pages = projects
    .filter(({ data }) => data.published && data.steps.length > 0)
    .sort((a, b) => (a.data.featured ?? 9) - (b.data.featured ?? 9));
  const first = pages.find(({ data }) => data.clip);
  return [
    ...pages
      .filter(({ data }) => data.clip)
      .map(({ id, data }) =>
        act(`lab/${id}/#watch`, `Watch ${data.title}`, data.clip!.alt, {
          ...(id === first?.id && { menu: "Watch a game" }),
        }),
      ),
    ...pages
      .filter(({ data }) => playOf(data))
      .map(({ id, data }) =>
        act(`lab/${id}/`, `Play ${data.title}`, "In the browser, with nothing to install."),
      ),
  ];
}

/** Pages that help to choose. They have no place in the menu. */
const helpers: Place[] = [
  {
    to: "lab/pipeline/",
    title: "From script to player",
    tag: "Lab",
    says: stages.map(({ name, text }): [string, string] => [name, text]),
  },
  {
    to: "work/match/",
    title: "Match a role",
    tag: "Work",
    says: [
      ["", "Paste a job description and see which of its skills and requirements my work shows."],
    ],
  },
  {
    to: "work/compare/",
    title: "Compare projects",
    tag: "Work",
    says: [
      [
        "",
        "Two side by side: role, team, what they are built with, and what happens when a part fails.",
      ],
    ],
  },
  {
    to: "work/problems/",
    title: "Problems solved",
    tag: "Work",
    says: [
      ["", `${problems.length} problems, what solved each of them, and the project where it runs.`],
    ],
  },
];

/** What the search looks through. What fails and what catches it counts less than what a page tells. */
export function searched(projects: Entry[], notes: Note[]): Place[] {
  const pages = placesOf(projects, notes).flatMap(({ places }) => places);
  for (const system of systems) {
    const page = pages.find(({ to }) => to === `work/${system.slug}/`)!;
    page.says.push(
      ...lossesOf(system).map(({ part, caught }): Place["says"][number] => [
        "What if it fails?",
        `${part}: ${caught[0]!.toLowerCase()}${caught.slice(1)}.`,
        LOSSES,
      ]),
    );
  }
  return [...pages, ...problemPlaces, ...helpers, ...acts, ...actsOf(projects)];
}
