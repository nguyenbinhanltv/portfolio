/** What a Lab project may say, and the order projects appear in. A project that breaks these rules stops the build. */
import { z } from "astro/zod";
import { type FormName, FORMS } from "../hall/forms/registry";

const words = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .refine((s) => s.split(/\s+/).length <= max, `at most ${max} words`);

/** In the order the list shows them. */
export const KINDS = {
  tool: "Tools",
  game: "Games",
  app: "Apps",
  experiment: "Experiments",
} as const;
type Kind = keyof typeof KINDS;

export const STATUS = {
  live: "Live",
  building: "In development",
  archived: "Archived",
} as const;

export const projectSchema = z
  .strictObject({
    title: words(4),
    tag: words(2),
    kind: z.enum(Object.keys(KINDS) as [Kind, ...Kind[]]),
    /** Years, with `to` only for work that ended in another year. */
    from: z.number().int().min(2015),
    to: z.number().int().optional(),
    summary: words(25),
    role: words(5),
    status: z.enum(Object.keys(STATUS) as [keyof typeof STATUS, ...(keyof typeof STATUS)[]]),
    built: z.array(words(3)).min(1).max(4),
    /** How it stands in the hall. Each kind has a form of its own, so most projects need none. */
    form: z.enum(Object.keys(FORMS) as [FormName, ...FormName[]]).optional(),
    /** Place on the home page. Leave it out for the full list only. */
    featured: z.number().int().min(1).max(3).optional(),
    /** Drafts stay off the site until someone says otherwise. */
    published: z.boolean().default(false),
    /** Whose work it is. Anything but `own` must credit the others. */
    rights: z.enum(["own", "team", "reuse"]),
    credit: words(15).optional(),
    links: z
      .array(z.strictObject({ label: words(2), href: z.url({ protocol: /^https$/ }) }))
      .max(3)
      .default([]),
    /** Without steps a project has no page: it opens in the list, with its summary and links. */
    steps: z
      .array(z.strictObject({ name: words(6), text: words(35) }))
      .max(4)
      .default([]),
  })
  .refine((p) => p.rights === "own" || p.credit, "credit is required unless rights is own")
  .refine((p) => !p.featured || p.steps.length > 0, "a project on the home page needs steps")
  .refine((p) => !p.to || p.to > p.from, "to must be a later year than from");

export type Project = z.infer<typeof projectSchema>;
/** The part of a content entry these rules need. The id is the name of its folder. */
export interface Entry {
  id: string;
  data: Project;
}

const USUAL_FORM: Record<Kind, FormName> = {
  tool: "gauge",
  game: "level",
  app: "screens",
  experiment: "lattice",
};
export const formOf = ({ form, kind }: Project): FormName => form ?? USUAL_FORM[kind];

export const years = ({ from, to }: Project) => (to ? `${from}–${to}` : String(from));

/** Every published project under its heading, newest first. Empty headings are left out. */
export function grouped<T extends Entry>(entries: T[]): [heading: string, projects: T[]][] {
  const newest = entries
    .filter((e) => e.data.published)
    .sort(
      (a, b) =>
        (b.data.to ?? b.data.from) - (a.data.to ?? a.data.from) ||
        (a.data.featured ?? 9) - (b.data.featured ?? 9) ||
        a.data.title.localeCompare(b.data.title),
    );
  return Object.entries(KINDS)
    .map(([kind, heading]): [string, T[]] => [heading, newest.filter((e) => e.data.kind === kind)])
    .filter(([, projects]) => projects.length > 0);
}

/** The projects on the home page, in their places. */
export function featured<T extends Entry>(entries: T[]): T[] {
  const chosen = entries
    .filter((e) => e.data.published && e.data.featured)
    .sort((a, b) => a.data.featured! - b.data.featured!);
  chosen.forEach((e, i) => {
    const before = chosen[i - 1];
    if (before?.data.featured === e.data.featured)
      throw new Error(`${before!.id} and ${e.id} both ask for place ${e.data.featured}`);
  });
  return chosen;
}
