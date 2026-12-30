/** What a Lab project may say, and the order projects appear in. A project that breaks these rules stops the build. */
import type { ImageMetadata } from "astro";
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

/** Where to read what each licence allows. */
export const LICENCES = {
  MIT: "https://opensource.org/license/mit",
  "Apache-2.0": "https://www.apache.org/licenses/LICENSE-2.0",
  "AGPL-3.0": "https://www.gnu.org/licenses/agpl-3.0.html",
} as const;

const secure = z.url({ protocol: /^https$/ });

/** A small MP4 beside the text, or the address of a larger one. */
const film = <T extends z.ZodType>(picture: T) =>
  z.strictObject({
    src: z.union([secure, z.string().regex(/^\.\/[\w-]+\.mp4$/)]),
    poster: picture,
    alt: words(20),
  });

/** `picture` is the image rule of Astro, which finds the file next to the text. */
export const projectSchema = <T extends z.ZodType>(picture: T) =>
  z
    .strictObject({
      title: words(4),
      /** The title in search results, where nothing around it says what this is. */
      search: words(10).optional(),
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
      licence: z
        .enum(Object.keys(LICENCES) as [keyof typeof LICENCES, ...(keyof typeof LICENCES)[]])
        .optional(),
      /** Another project of the Lab that helped to make this one, and what it made. */
      madeWith: z.strictObject({ project: z.string(), what: words(4) }).optional(),
      /** Megabytes that "Play" downloads. Whoever pays for them is told first. */
      loads: z.number().int().positive().optional(),
      /** The game only plays on a phone that lies on its side. */
      sideways: z.boolean().default(false),
      links: z
        .array(z.strictObject({ label: words(2), href: secure }))
        .max(3)
        .default([]),
      /** Without steps a project has no page: it opens in the list, with its summary and links. */
      steps: z
        .array(
          z.strictObject({
            name: words(6),
            text: words(35),
            /** Parts of the form to light. Leave it out to light all of it. */
            parts: z.array(z.string()).default([]),
            /** What a reader can check for themselves, or try on this page: "#review". */
            proof: z
              .array(
                z.strictObject({
                  text: words(10),
                  href: z.union([secure, z.string().regex(/^#[a-z]+$/)]),
                }),
              )
              .max(2)
              .default([]),
          }),
        )
        .max(4)
        .default([]),
      /** What it looks like when it runs. Only your own work, or work you may show. */
      pictures: z
        .array(z.strictObject({ file: picture, alt: words(20) }))
        .max(4)
        .default([]),
      /** How it looks in the list, if its clip and its first picture say too little there. */
      look: picture.optional(),
      /** A few seconds of it, or a short film about it. */
      clip: film(picture).optional(),
      /** The clip in another language, or longer. They come after the pictures. */
      versions: z.array(film(picture)).max(2).default([]),
    })
    .refine((p) => p.rights === "own" || p.credit, "credit is required unless rights is own")
    .refine((p) => !p.featured || p.steps.length > 0, "a project on the home page needs steps")
    .refine(
      (p) => !p.links.some(({ label }) => label === "Play") || p.loads,
      "say in `loads` how many megabytes Play downloads",
    )
    .refine((p) => p.clip || !p.versions.length, "versions of what? There is no clip")
    .refine((p) => !p.to || p.to > p.from, "to must be a later year than from")
    .superRefine((p, issue) => {
      const form = formOf(p);
      for (const part of p.steps.flatMap((s) => s.parts))
        if (!(FORMS[form].parts as readonly string[]).includes(part))
          issue.addIssue(
            `${form} has no part called ${part}, only ${FORMS[form].parts.join(", ")}`,
          );
    });

export type Project = z.infer<ReturnType<typeof projectSchema<z.ZodType<ImageMetadata>>>>;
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
export const formOf = ({ form, kind }: Pick<Project, "form" | "kind">): FormName =>
  form ?? USUAL_FORM[kind];

/** What it is, for a list: the first sentence of the summary. */
export const gist = ({ summary }: Pick<Project, "summary">): string =>
  summary.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? summary;

/** The same for a phone, in one line: what its title in search results says after the name. */
export const inShort = (project: Pick<Project, "summary" | "search">): string => {
  const said = project.search?.split(": ")[1];
  return said ? said[0]!.toUpperCase() + said.slice(1) : gist(project);
};

/** What stands beside its name in the list. */
export const lookOf = ({ clip, pictures, look }: Pick<Project, "clip" | "pictures" | "look">) =>
  look ?? clip?.poster ?? pictures[0]?.file;

/** Where it can be played at once, if it can. */
export const playOf = ({ links }: Pick<Project, "links">): string | undefined =>
  links.find(({ label }) => label === "Play")?.href;

/** Its name, if it stands beside this site and lets this site frame it, see app/arcade.ts. */
export const framed = ({ title }: Pick<Project, "title">, href: string): string | undefined =>
  /^https:\/\/[\w-]+\.alandev\.io\.vn\//.test(href) ? title : undefined;

export const years = ({ from, to }: Project) => (to ? `${from}–${to}` : String(from));

/** Where its code is, if everyone can read it: "owner/name". */
export const repoOf = ({ links }: Pick<Project, "links">): string | undefined =>
  links
    .map(({ href }) => /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)$/.exec(href)?.[1])
    .find(Boolean);

/** The published projects that were made with this one. */
export const madeWith = <T extends Entry>(entries: T[], id: string): T[] =>
  entries.filter(({ data }) => data.published && data.madeWith?.project === id);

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
