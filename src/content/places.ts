/**
 * Everything on this site that a visitor can go to, and what stands there. The menu and the search are
 * made from it. It is built from the content of the pages, so it never says more than they do.
 */
import { type Note, published } from "./note";
import { experience, facts, profile } from "./profile";
import { type Entry, grouped } from "./project";
import { systems } from "./systems";

export interface Place {
  /** Below the first page, or a section that every page has. */
  to: string;
  title: string;
  /** The word beside it. */
  tag: string;
  /** What the page says, each line with the words above it there. */
  says: [where: string, text: string][];
}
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
        ...facts,
        ...steps.map(({ name, text }): [string, string] => [name, text]),
        [scenario.name, scenario.text],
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
          ["Role", data.role],
          ["Built with", data.built.join(", ")],
          ...data.steps.map(({ name, text }): [string, string] => [name, text]),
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
        to: "about/",
        title: "About",
        tag: profile.city,
        says: [
          ["", profile.summary],
          ...facts,
          ...experience.map(([name, , text]): [string, string] => [name, text]),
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
