import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { changedFiles, changedSystem } from "../../scripts/changed.mjs";
import { published } from "../content/note";
import { grouped } from "../content/project";
import { systems } from "../content/systems";

/** Every page a search engine should know. */
export const GET: APIRoute = async ({ site }) => {
  const projects = grouped(await getCollection("lab")).flatMap(([, group]) => group);
  const notes = published(await getCollection("notes"));
  const folder = (id: string) => `src/content/lab/${id}`;
  const pages: [path: string, changed: string | undefined][] = [
    ["", changedFiles("src/pages/index.astro", "src/content/profile.ts")],
    ["work/", changedFiles("src/pages/work/index.astro", "src/content/systems.ts")],
    ["work/problems/", changedFiles("src/pages/work/problems.astro", "src/content/problems.ts")],
    ["work/match/", changedFiles("src/pages/work/match.astro", "src/content/systems.ts")],
    ...systems.map(({ slug }): [string, string | undefined] => [
      `work/${slug}/`,
      changedSystem(slug),
    ]),
    ["map/", changedFiles("src/pages/map.astro", "src/content/rooms.ts")],
    ["about/", changedFiles("src/pages/about.astro", "src/content/profile.ts")],
    ["about/career/", changedFiles("src/pages/about/career.astro", "src/content/career.ts")],
    ["lab/", changedFiles("src/pages/lab/index.astro", "src/content/lab")],
    ["lab/pipeline/", changedFiles("src/pages/lab/pipeline.astro", "src/content/pipeline.ts")],
    ...projects
      .filter(({ data }) => data.steps.length > 0)
      .map(({ id }): [string, string | undefined] => [`lab/${id}/`, changedFiles(folder(id))]),
    ...(notes.length > 0
      ? [["notes/", changedFiles("src/content/notes")] as [string, string | undefined]]
      : []),
    ...notes.map(({ id }): [string, string | undefined] => [
      `notes/${id}/`,
      changedFiles(`src/content/notes/${id}.md`),
    ]),
  ];
  const home = new URL(import.meta.env.BASE_URL, site ?? "http://localhost:4321");
  const urls = pages.map(
    ([path, changed]) =>
      `  <url><loc>${new URL(path, home)}</loc>${changed ? `<lastmod>${changed}</lastmod>` : ""}</url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
