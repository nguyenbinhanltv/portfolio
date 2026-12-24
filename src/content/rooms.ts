/** The rooms of the building: what is in each, and what there is to try. The map is made from it. */
import { nameOf, STANDARD, writeScene } from "../app/scene";
import { placeOf, type PlaceName } from "../hall/buildings";
import { profile, storeys, SUMMARY } from "./profile";
import { systems } from "./systems";

export interface Room {
  /** Its place on the map. */
  id: PlaceName;
  name: string;
  /** The picture of it in public/share. */
  picture: string;
  title: string;
  /** Below the first page, or a section that every page has. */
  to: string;
  tries: [name: string, to: string][];
}

const NAMES: Partial<Record<PlaceName, string>> = {
  archive: "Archive",
  dispatch: "Dispatch room",
  station: "Battery station",
  vault: "Vault",
};

export const rooms: Room[] = [
  {
    id: "surface",
    name: "Roof",
    picture: "surface",
    title: "Get in touch",
    to: "#contact",
    tries: [],
  },
  {
    id: "hall",
    name: "Hall",
    picture: "home",
    title: "Front page",
    to: "",
    tries: [
      ["40-second tour", "#tour"],
      ["3-hit challenge", "#challenge"],
    ],
  },
  ...systems.map(({ slug, title, scenario, nodes }): Room => {
    const { action, load, drop } = scenario;
    const falls = nodes.filter(({ id }) => id === drop).map(({ label }) => nameOf(label));
    const to = `work/${slug}/`;
    return {
      id: placeOf(slug),
      name: NAMES[placeOf(slug)]!,
      picture: slug,
      title,
      to,
      // The drill of its page, which starts on arrival.
      tries: [[action, to + writeScene({ ...STANDARD, load, down: falls })]],
    };
  }),
  {
    id: "workshop",
    name: "Workshop",
    picture: "lab",
    title: "Lab: games and tools",
    to: "lab/",
    tries: [
      ["Draw your own", "lab/pixel-kiln/#draw"],
      ["Play a game", "lab/soul-stealer/"],
    ],
  },
  {
    id: "shaft",
    name: "Shaft",
    picture: "about",
    title: `About ${profile.name}`,
    to: "about/",
    tries: [[storeys.fit, `about/#${nameOf(storeys.fit)}`]],
  },
];

/** For people who hire. These have no room of their own. */
export const desk: Room["tries"] = [
  ["One-page summary", SUMMARY],
  ["Match a role", "work/match/"],
  ["Compare projects", "work/compare/"],
  ["Problems solved", "work/problems/"],
];
