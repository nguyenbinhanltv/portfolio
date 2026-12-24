/**
 * Everything on this site that a visitor can go to, and what stands there. The menu and the search are
 * made from it. It is built from the content of the pages, so it never says more than they do.
 */
import { nameOf } from "../app/scene";
import { CAREER, career, idOf } from "./career";
import { type Note, published } from "./note";
import { experience, facts, more, profile, storeys, SUMMARY } from "./profile";
import { type Entry, grouped } from "./project";
import { systems } from "./systems";

export interface Place {
  /** Below the first page, or a section that every page has. */
  to: string;
  title: string;
  /** The word beside it. */
  tag: string;
  /** What the page says, each line with the words above it there, and the name of that part of the page. */
  says: [where: string, text: string, at?: string][];
  /** Found by the search, but not in the menu, which has to fit the screen of a phone. */
  quiet?: true;
  /** Something starts there, see acts.ts. */
  act?: true;
  /** The name on its button in the menu, for those that have one there. */
  menu?: string;
}
/** The parts of a page that have the same name on all of them, see Facts.astro, Scenario.astro and Losses.astro. */
export const [FACTS, DRILL, LOSSES] = ["facts", "drill", "what-if"];
const inFacts = ([term, detail]: [string, string]): Place["says"][number] => [term, detail, FACTS];
const inStep = ({ name, text }: { name: string; text: string }): Place["says"][number] => [
  name,
  text,
  nameOf(name),
];
/** Which storey tells more about it. */
const STOREY: Record<string, string> = {
  MetaGRIT: nameOf(storeys.built),
  OLEQIMA: nameOf(storeys.own),
  Clouds: nameOf(storeys.runs),
  Also: nameOf(storeys.own),
  Strengths: FACTS!,
};
/** Where the page about the person says what is not on its first screen. */
const REST = nameOf(storeys.fit);
/** What a place belongs to, with the address of the full list if there is one. */
export interface Group {
  name: string;
  to?: string;
  places: Place[];
}

export const placesOf = (projects: Entry[], notes: Note[]): Group[] => [
  {
    name: "Work",
    to: "work/",
    places: systems.map(({ slug, title, tag, summary, facts, steps, scenario }) => ({
      to: `work/${slug}/`,
      title,
      tag,
      says: [
        ["", summary],
        // The role stands right under the title.
        ...facts.map(([term, detail]): Place["says"][number] =>
          term === "Role" ? [term, detail] : inFacts([term, detail]),
        ),
        ...steps.map(inStep),
        [scenario.name, scenario.text, DRILL],
      ],
    })),
  },
  {
    name: "Lab",
    to: "lab/",
    places: grouped(projects)
      .flatMap(([, group]) => group)
      .map(({ id, data }) => ({
        // Without steps it has no page, and opens in the list.
        to: data.steps.length > 0 ? `lab/${id}/` : "lab/",
        title: data.title,
        tag: data.tag,
        says: [
          ["", data.summary],
          ...[["Role", data.role] as const, ["Built with", data.built.join(", ")] as const].map(
            ([term, detail]): Place["says"][number] =>
              data.steps.length > 0 ? inFacts([term, detail]) : [term, detail],
          ),
          ...data.steps.map(inStep),
        ],
      })),
  },
  ...(published(notes).length > 0
    ? [
        {
          name: "Notes",
          to: "notes/",
          places: published(notes).map(({ id, data }) => ({
            to: `notes/${id}/`,
            title: data.title,
            tag: "Note",
            says: [["", data.description]] as Place["says"],
          })),
        },
      ]
    : []),
  {
    name: "An Nguyen",
    places: [
      {
        to: "map/",
        title: "Map",
        tag: "Every room",
        says: [["", "Every project has a room. The map shows them all, and what there is to try."]],
      },
      {
        to: "about/",
        title: "About",
        tag: profile.city,
        says: [
          ["", profile.summary],
          ...facts.map(inFacts),
          ...more.map(([term, detail]): Place["says"][number] => [
            term,
            detail,
            STOREY[term] ?? REST,
          ]),
          ...experience.map(([name, , text]): Place["says"][number] => [
            name,
            text,
            STOREY[name] ?? REST,
          ]),
        ],
      },
      {
        to: CAREER,
        title: "Career",
        tag: "Since 2020",
        quiet: true,
        says: career.flatMap((job): Place["says"] => [
          [job.name, `${job.role}, ${job.when}`, idOf(job)],
          [job.name, job.text, idOf(job)],
          ...(job.built ? [["Built with", job.built, idOf(job)] as Place["says"][number]] : []),
        ]),
      },
      {
        to: SUMMARY,
        title: "One-page summary",
        tag: "Print or PDF",
        quiet: true,
        says: [
          [
            "",
            "Role, experience, projects and strengths on one page, as a CV or resume has them. To print, save as PDF or copy.",
          ],
        ],
      },
      {
        to: "#contact",
        title: "Contact",
        tag: profile.links[0]![0],
        says: [["", `Write to me on ${profile.links.map(([label]) => label).join(", ")}.`]],
      },
    ],
  },
];
