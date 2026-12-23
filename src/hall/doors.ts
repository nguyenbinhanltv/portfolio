import type { View } from "./shots";

interface Door {
  /** The project behind it, or the view that shows all of them. */
  slug: string;
  bay: number;
  tint: readonly [number, number, number];
  /** Metres from the floor of the hall to its sill. */
  floor?: number;
}

/**
 * The doors in the wall of the hall, one to each project, and one to the workshop at the top of the stairs.
 * They stand in the bays that art/build.py calls PORTALS and UPSTAIRS, where the camera sees them while it
 * looks at what they lead to: degrees, 0 is the back. The tint is what burns behind the door, as a share of
 * the light of the lamps.
 */
export const DOORS: readonly Door[] = [
  { slug: "warranty", bay: -18, tint: [1.05, 0.86, 0.66] },
  { slug: "dashcam", bay: 36, tint: [0.34, 0.86, 2.15] },
  { slug: "pinbus", bay: 54, tint: [0.52, 1.28, 1.35] },
  { slug: "vitachain", bay: -54, tint: [0.78, 1.05, 1.75] },
  { slug: "lab", bay: 18, tint: [1.3, 0.8, 0.4], floor: 5.7 },
];

/** How bright it is behind a door: usually, while its project is shown, and behind the others then. */
export const IDLE = 1.3;
const HERE = 3;
const BESIDE = 0.55;
/** Per second. Most of the way takes about 0.7 s. */
const EASE = 4.3;

const vec3 = (v: readonly number[]) => `vec3(${v.map((x) => x.toFixed(3)).join(", ")})`;
/** One case for each door, from left to right, up to half way to the next one. */
const cases = DOORS.map(({ bay, tint }, i) => ({ bay, light: `${vec3(tint)} * uDoors[${i}]` }))
  .sort((a, b) => a.bay - b.bay)
  .map(({ bay, light }, i, all) => {
    const next = all[i + 1];
    return next
      ? `if (a < ${((bay + next.bay) / 2).toFixed(1)}) return ${light};`
      : `return ${light};`;
  });

export const DOORS_GLSL = /* glsl */ `
uniform float uDoors[${DOORS.length}];
// What burns behind the door in this direction: its colour, and how much of it there is.
vec3 behindDoor(vec3 p) {
  float a = degrees(atan(p.x, -p.z));
  ${cases.join("\n  ")}
}`;

/** The door of the project in view, or -1. Whoever is in the room behind that door has no use for it. */
export function doorInView({ from, to, blend, places }: View): number {
  const [slug, place] = blend < 0.5 ? [from, places?.[0]] : [to, places?.[1]];
  return place && place !== "hall" ? -1 : DOORS.findIndex((door) => door.slug === slug);
}

/** Which of these lights burns behind a door in this direction. Other buildings share them. */
export const lightAt = (bay: number): number =>
  DOORS.reduce(
    (best, d, i) => (Math.abs(d.bay - bay) < Math.abs(DOORS[best]!.bay - bay) ? i : best),
    0,
  );

/** Moves the light toward one door, or evenly behind all of them. */
export function lightDoors(doors: number[], shown: number, dt: number): void {
  doors.forEach((now, i) => {
    const goal = shown < 0 ? IDLE : i === shown ? HERE : BESIDE;
    doors[i] = now + (goal - now) * (1 - Math.exp(-dt * EASE));
  });
}
