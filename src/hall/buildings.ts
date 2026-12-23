import { DOORS } from "./doors";

/**
 * The buildings of this site. Each has its own files in public/hall, see files.ts. The shaft lies under the
 * basin of all others. No system stands there.
 */
export const PLACES = ["hall", "archive", "shaft"] as const;
export type PlaceName = (typeof PLACES)[number];

/** The systems that have a room of their own. The others stand in the hall. */
const ROOMS: Record<string, PlaceName> = { warranty: "archive" };

/** Where the page of a system plays. */
export const placeOf = (slug: string): PlaceName => ROOMS[slug] ?? "hall";

/** The door on, in a room that has only one: degrees, 0 is the back. The same as EXIT in art/archive.py. */
const EXIT: Record<Exclude<PlaceName, "hall" | "shaft">, number> = { archive: 18 };

/** The direction of the door that leads from one place to another. The way to the shaft has none. */
export function doorTo(from: Exclude<PlaceName, "shaft">, to: PlaceName): number {
  if (from !== "hall") return EXIT[from];
  return DOORS.find(({ slug }) => placeOf(slug) === to)?.bay ?? DOORS[0].bay;
}
