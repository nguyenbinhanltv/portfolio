import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { grouped } from "../content/project";
import { systems } from "../content/systems";

/** Every page a search engine should know. */
export const GET: APIRoute = async ({ site }) => {
  const projects = grouped(await getCollection("lab")).flatMap(([, group]) => group);
  const paths = [
    "",
    ...systems.map(({ slug }) => `work/${slug}/`),
    "lab/",
    ...projects.filter(({ data }) => data.steps.length > 0).map(({ id }) => `lab/${id}/`),
  ];
  const home = new URL(import.meta.env.BASE_URL, site ?? "http://localhost:4321");
  const urls = paths.map((path) => `  <url><loc>${new URL(path, home)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
