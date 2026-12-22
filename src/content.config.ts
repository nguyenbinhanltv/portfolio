import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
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

export const collections = { lab };
