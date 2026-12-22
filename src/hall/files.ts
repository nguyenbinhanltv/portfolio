/** Everything the hall is made of, in public/hall. Built by art/make.sh. */
export const HALL_FILES = {
  manifest: "hall.json",
  data: "hall.bin",
  tCool: "light-cool.webp",
  tWarm: "light-warm.webp",
  tHolo: "light-holo.webp",
  tConcrete: "concrete.webp",
  tLeaves: "leaves.webp",
} as const;

export type HallFile = keyof typeof HALL_FILES;

/** What the hall cannot begin without. The page asks for these before the scripts have run. */
export const FIRST_FILES: readonly HallFile[] = ["manifest", "data"];

/**
 * Where a file is. The version is part of the address, because browsers may keep a file for a year:
 * after a rebuild they must not pair an old one with a new one. astro.config.mjs works it out.
 */
export const hallUrl = (base: string, file: HallFile) =>
  `${base}hall/${HALL_FILES[file]}?v=${import.meta.env.HALL_VERSION}`;
