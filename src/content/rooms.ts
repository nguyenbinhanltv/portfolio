/** The rooms of the building: what is in each, and what there is to try. The map is made from it. */
import { nameOf, STANDARD, writeScene } from "../app/scene";
import { placeOf, type PlaceName } from "../hall/buildings";
import { acts } from "./acts";
import { CAREER } from "./career";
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

/** What starts something there. */
const triesIn = (id: PlaceName): Room["tries"] =>
  acts.flatMap(({ room, short, title, to }) => (room === id ? [[short ?? title, to]] : []));

export const rooms: Room[] = [
  {
    id: "surface",
    name: "Roof",
    picture: "surface",
    title: "Get in touch",
    to: "#contact",
    tries: triesIn("surface"),
  },
  {
    id: "hall",
    name: "Hall",
    picture: "home",
    title: "Front page",
    to: "",
    tries: triesIn("hall"),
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
      // The way through its system, and the drill of its page. Both start on arrival.
      tries: [
        ...triesIn(placeOf(slug)),
        [action, to + writeScene({ ...STANDARD, load, down: falls })],
      ],
    };
  }),
  {
    id: "workshop",
    name: "Workshop",
    picture: "lab",
    title: "Lab: games and tools",
    to: "lab/",
    tries: [...triesIn("workshop"), ["Watch a game", "lab/soul-stealer/#watch"]],
  },
  {
    id: "shaft",
    name: "Shaft",
    picture: "about",
    title: `About ${profile.name}`,
    to: "about/",
    tries: [...triesIn("shaft"), [storeys.fit, `about/#${nameOf(storeys.fit)}`]],
  },
];

/** For people who hire. These have no room of their own. */
export const desk: Room["tries"] = [
  ["One-page summary", SUMMARY],
  ["Career", CAREER],
  ["Match a role", "work/match/"],
  ["Compare projects", "work/compare/"],
  ["Problems solved", "work/problems/"],
];
