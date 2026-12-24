import type { FormName } from "../hall/forms/registry";
import { placeOf, type PlaceName } from "../hall/buildings";
import { systems } from "./systems";

/** The rooms in which a system can stand, for people who do not see the picture. */
const ROOMS: Partial<Record<PlaceName, string>> = {
  hall: "A round concrete hall",
  archive: "A round archive with three floors of files",
  dispatch: "A control room around the model of a city",
  station: "A round room walled with power bank lockers",
  vault: "A dark vault with three columns of glowing blocks",
};
const FIGURES: Record<FormName, string> = {
  walker: "a walking figure",
  pixels: "a lantern made of pixels",
  blades: "a swordsman with a fan of five blades at his back",
  storm: "a seal with three planted weapons and a bolt of lightning",
  whip: "a developer with a long whip, and a robot that types at its desk",
  sprite: "a pixel character on a pose card",
  gates: "a belt that carries a box through four checks to three players",
  scales: "a balance with two sides of fighters, all chained to one stall",
  memories: "a swordsman under seven glowing cards, and an old man",
  gauge: "a round gauge",
  lattice: "a lattice of points",
  level: "the steps of a game level",
  screens: "a row of screens",
};

/** Every picture in public/share, made by `pnpm pictures`, and what it shows. */
export const PICTURES: Record<string, string> = {
  home: "A round concrete hall at night. Seven services hang in light over a pool of water.",
  work: "Moonlight falls through the roof of a round concrete hall onto a system of services.",
  lab: "A round timber workshop with drawings and tools on its walls, and a walking figure made of light.",
  about: "A shaft with six lit floors, seen from the one on top.",
  surface: "A concrete roof at night with a round opening, over a valley full of lights.",
  ...Object.fromEntries(
    systems.map(({ slug, title }) => [
      slug,
      `${ROOMS[placeOf(slug)]}. The services of the ${title} hang in light over the water.`,
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(FIGURES).map(([form, figure]) => [
      form,
      `A round timber workshop. Over the water stands ${figure}, made of points of light.`,
    ]),
  ),
};
