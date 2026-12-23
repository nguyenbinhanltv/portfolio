import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { noteSchema } from "./content/note";
import { projectSchema } from "./content/project";

/** One folder per project. The folder's name is its address. */
const lab = defineCollection({
  loader: glob({
    base: "./src/content/lab",
    pattern: "*/index.md",
    generateId: ({ entry }) => entry.split("/")[0]!,
  }),
  schema: ({ image }) => projectSchema(image()),
});

/** One file per note. Its name is its address. */
const notes = defineCollection({
  loader: glob({ base: "./src/content/notes", pattern: "*.md" }),
  schema: noteSchema,
});

export const collections = { lab, notes };
