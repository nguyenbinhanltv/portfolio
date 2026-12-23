import { DOORS } from "./doors";

/**
 * The places of this site. Each has its own files in public/hall, see files.ts. The shaft lies under the
 * basin of all others, and the surface over their roofs. No system stands in these two, nor in the workshop.
 */
export const PLACES = [
  "hall",
  "archive",
  "dispatch",
  "station",
  "vault",
  "workshop",
  "shaft",
  "surface",
] as const;
export type PlaceName = (typeof PLACES)[number];

/** The systems that have a room of their own, and the Lab. The others stand in the hall. */
const ROOMS: Record<string, PlaceName> = {
  warranty: "archive",
  dashcam: "dispatch",
  pinbus: "station",
  vitachain: "vault",
  lab: "workshop",
};

/** Where the page of a system plays, or those of the Lab. */
export const placeOf = (slug: string): PlaceName => ROOMS[slug] ?? "hall";

interface Room {
  /** The door on, there is only one: degrees, 0 is the back. The same as EXIT in the file of the room in art. */
  exit: number;
  /** The colour of its lamps, as a share of those in the hall. */
  lamps: readonly [number, number, number];
  /** How much of the light that the water throws back is seen on its walls, 0 to 1. */
  ripples: number;
  /** Metres behind the system where things begin to blur, and where they are at their softest. */
  sharp: readonly [number, number];
  /** While one of these services is down, everything that moves in the room stands still. */
  runsOn: readonly string[];
  /** How much faster everything moves there under the highest load: 1 is twice as fast. */
  hurry?: number;
  /** The floor is made of boards. */
  boards?: true;
}
const BLUR = [3, 13] as const;
type Indoors = Exclude<PlaceName, "shaft" | "surface">;
export const ROOM: Record<Exclude<Indoors, "hall">, Room> = {
  archive: { exit: 18, lamps: [1, 1, 1], ripples: 1, sharp: BLUR, runsOn: [] },
  dispatch: {
    exit: 54,
    lamps: [0.86, 0.96, 1.2],
    ripples: 0.35,
    sharp: [6.5, 20],
    runsOn: ["api", "slot"],
  },
  station: {
    exit: 54,
    lamps: [0.84, 1, 1.02],
    ripples: 0.7,
    sharp: [4, 17],
    runsOn: ["core"],
  },
  vault: {
    exit: 54,
    lamps: [0.74, 0.94, 1.3],
    ripples: 0.8,
    sharp: [6, 20],
    runsOn: ["idx"],
    hurry: 1.4,
  },
  workshop: {
    exit: 54,
    lamps: [0.96, 0.99, 1.1],
    ripples: 0.55,
    sharp: [4.5, 18],
    runsOn: [],
    boards: true,
  },
};
const isRoom = (place: string): place is keyof typeof ROOM => place in ROOM;
const OTHERS: Room = { exit: 0, lamps: [1, 1, 1], ripples: 1, sharp: BLUR, runsOn: [] };
/** From the roof, the valley is sharp, and what lies behind it nearly so. */
const SURFACE: Room = { ...OTHERS, sharp: [30, 150] };
/** What is special about a place. */
export const roomOf = (place: string): Room =>
  isRoom(place) ? ROOM[place] : place === "surface" ? SURFACE : OTHERS;

/** The door that leads from one place to another: its direction, and its sill. The ways up and down have none. */
export function doorTo(from: Indoors, to: PlaceName): { bay: number; floor: number } {
  if (from !== "hall") return { bay: ROOM[from].exit, floor: 0 };
  const { bay, floor = 0 } = DOORS.find(({ slug }) => placeOf(slug) === to) ?? DOORS[0]!;
  return { bay, floor };
}
