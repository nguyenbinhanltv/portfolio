/** What a note may say about itself. The text below it is plain Markdown. */
import { z } from "astro/zod";
import { systems } from "./systems";

/** Search results cut longer ones off, and the name of the site follows. */
const LONGEST_TITLE = 48;

export const noteSchema = z.strictObject({
  /** The question it answers, as the heading. */
  title: z.string().trim().min(1).max(70),
  /** The title in search results. */
  search: z.string().trim().min(1).max(LONGEST_TITLE),
  description: z.string().trim().min(70).max(160),
  date: z.coerce.date(),
  /** The system that stands beside the text, and runs its experiments. */
  system: z.enum(systems.map(({ slug }) => slug) as [string, ...string[]]),
  /** Drafts stay off the site until someone says otherwise. */
  published: z.boolean().default(false),
});

export interface Note {
  id: string;
  data: z.infer<typeof noteSchema>;
}

/** What readers may see, newest first. */
export const published = <T extends Note>(notes: T[]): T[] =>
  notes
    .filter(({ data }) => data.published)
    .sort((a, b) => +b.data.date - +a.data.date || a.data.title.localeCompare(b.data.title));

/** As in "23 December 2026". */
export const dated = (date: Date): string =>
  date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
