import type { PlaceName } from "./buildings";

/** Everything the hall is made of, in public/hall. Built by art/make.sh. */
export const HALL_FILES = {
  manifest: "hall.json",
  data: "hall.bin",
  rest: "hall-rest.bin",
  tCool: "light-cool.webp",
  tWarm: "light-warm.webp",
  tHolo: "light-holo.webp",
  tConcrete: "concrete.webp",
  tLeaves: "leaves.webp",
} as const;

/** What a phone gets instead: a third of the bytes, and a quarter of the memory. */
export const SMALL_FILES: Partial<Record<HallFile, string>> = {
  tCool: "light-cool-small.webp",
  tWarm: "light-warm-small.webp",
  tHolo: "light-holo-small.webp",
  tLeaves: "leaves-small.webp",
  tConcrete: "concrete-small.webp",
};

/** Whether this is a phone: a finger, on a screen whose short side is this many CSS pixels wide. */
export const isSmall = (touch: boolean, short: number) => touch && short < 600;

export type HallFile = keyof typeof HALL_FILES;

/** What the hall cannot begin without. The page asks for these before the scripts have run. */
export const FIRST_FILES: readonly HallFile[] = ["manifest", "data"];

/** Every place is made of the same concrete. */
const SHARED: ReadonlySet<HallFile> = new Set(["tConcrete"]);
/** Nothing grows there. */
const BARE: ReadonlySet<PlaceName> = new Set(["archive", "shaft"]);

/**
 * The files of another place lie in a folder with its name, and are called like those of the hall.
 * None if the place has nothing of this kind.
 */
export function fileOf(place: PlaceName, file: HallFile, small = false): string | undefined {
  const name = (small && SMALL_FILES[file]) || HALL_FILES[file];
  if (place === "hall" || SHARED.has(file)) return name;
  if (file === "tLeaves" && BARE.has(place)) return undefined;
  return `${place}/${name.replace(/^hall/, place)}`;
}

/**
 * Where a file is. The version is part of the address, because browsers may keep a file for a year:
 * after a rebuild they must not pair an old one with a new one. astro.config.mjs works it out.
 */
export function placeUrl(
  base: string,
  place: PlaceName,
  file: HallFile,
  small = false,
): string | undefined {
  const name = fileOf(place, file, small);
  return name && `${base}hall/${name}?v=${import.meta.env.HALL_VERSION}`;
}
