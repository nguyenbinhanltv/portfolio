/** Everything the hall is made of, in public/hall. Built by art/make.sh. */
export const HALL_FILES = {
  manifest: "hall.json",
  data: "hall.bin",
  tCool: "light-cool.webp",
  tWarm: "light-warm.webp",
  tHolo: "light-holo.webp",
  tTone: "concrete-tone.webp",
  tRelief: "concrete-relief.webp",
  tLeaves: "leaves.webp",
} as const;

export type HallFile = keyof typeof HALL_FILES;

/**
 * Where a file is. The version is part of the address, because browsers may keep a file for a year:
 * after a rebuild they must not pair an old one with a new one. astro.config.mjs works it out.
 */
export const hallUrl = (base: string, file: HallFile) =>
  `${base}hall/${HALL_FILES[file]}?v=${import.meta.env.HALL_VERSION}`;
