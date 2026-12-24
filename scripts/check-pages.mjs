/** Reads every finished page the way a search engine does, and stops the build when something is off. */
import { access, readdir, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

/** Longer ones are cut off in search results. */
const LONGEST_TITLE = 60;
const DESCRIPTION = [70, 160];

const all = (html, pattern) => [...html.matchAll(pattern)].map((found) => found[1]);
const plain = (text) =>
  text
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
const meta = (html, name) =>
  all(html, new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`, "g")).map(plain);

/** Every text and address inside structured data. */
function* leaves(thing, key = "") {
  if (thing && typeof thing === "object")
    for (const [name, value] of Object.entries(thing))
      yield* leaves(value, Array.isArray(thing) ? key : name);
  else yield [key, String(thing)];
}

/** What is wrong with a page. `site` is its full address, when the build knows one. */
export function faultsOf(html, site) {
  const faults = [];
  const once = (what, found) => {
    if (found.length !== 1) faults.push(`${found.length} of ${what} instead of 1`);
    return found[0] ?? "";
  };
  const title = plain(once("<title>", all(html, /<title>([^<]*)<\/title>/g)));
  if (title.length > LONGEST_TITLE) faults.push(`the title has ${title.length} characters`);
  once("<h1>", all(html, /<h1[ >]/g));
  if (meta(html, "robots").includes("noindex")) {
    if (html.includes('rel="canonical"')) faults.push("a hidden page has a canonical address");
    return faults;
  }
  const description = once("description", meta(html, "description"));
  const [least, most] = DESCRIPTION;
  if (description.length < least || description.length > most)
    faults.push(`the description has ${description.length} characters`);
  // Astro writes an empty one, for a picture beside the name of the same thing, without "=".
  if (/<img(?![^>]*\salt[\s=>])/.test(html)) faults.push("a picture has no alt text");
  if (!site) return faults;

  const address = once("canonical", all(html, /<link rel="canonical" href="([^"]*)"/g));
  if (address !== site) faults.push(`the canonical address is ${address}`);
  const data = once(
    "structured data",
    all(html, /<script type="application\/ld\+json">(.*?)<\/script>/gs),
  );
  if (!data) return faults;
  const graph = JSON.parse(data)["@graph"];
  const known = new Set(graph.map((thing) => thing["@id"]).filter(Boolean));
  for (const [key, value] of leaves(graph)) {
    if (["undefined", "null", ""].includes(value)) faults.push(`${key} is empty`);
    if (key === "@id" && !known.has(value)) faults.push(`nothing here is called ${value}`);
    if (/@[\w-]+\.\w|\+?\d[\d ]{8,}/.test(value))
      faults.push(`${key} looks like a private contact`);
  }
  return faults;
}

/** Links of a page to other places on this site, without what comes after # and ?. */
export const linksOf = (html, base) =>
  all(html, /<a [^>]*?href="([^"]*)"/g)
    .filter((href) => href.startsWith(base))
    .map((href) => href.slice(base.length).replace(/[?#].*/, ""));

/**
 * Pictures for link previews that no page needs, neither for its link nor in place of the hall. Shapes of
 * the Lab have one before a project uses them.
 */
export const unusedIn = (pictures, pages) =>
  pictures.filter((name) => {
    const signs = [`share/${name}`, `data-form="${name.replace(/\.\w+$/, "")}"`];
    return !pages.some((html) => signs.some((sign) => html.includes(sign)));
  });

export const checkPages = {
  name: "check-pages",
  hooks: {
    "astro:config:done": ({ config }) => {
      checkPages.site = config.site && new URL(config.base, config.site).href;
      checkPages.base = config.base;
    },
    "astro:build:done": async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const pages = (await readdir(root, { recursive: true })).filter((f) => f.endsWith(".html"));
      const faults = [];
      const seen = new Map();
      const texts = [];
      for (const page of pages) {
        const html = await readFile(join(root, page), "utf8");
        texts.push(html);
        const path = page.replace(/index\.html$/, "");
        for (const fault of faultsOf(html, checkPages.site && checkPages.site + path))
          faults.push(`${page}: ${fault}`);
        for (const link of linksOf(html, checkPages.base))
          await access(join(root, link, link.endsWith("/") || !link ? "index.html" : "")).catch(
            () => faults.push(`${page}: links to ${link}, which is not there`),
          );
        const [title] = all(html, /<title>([^<]*)<\/title>/g);
        if (seen.has(title)) faults.push(`${page}: has the title of ${seen.get(title)}`);
        seen.set(title, page);
      }
      if (faults.length) throw new Error(`Some pages are not ready:\n${faults.join("\n")}`);
      logger.info(`${pages.length} pages are fit for search engines`);
      const unused = unusedIn(await readdir(join(root, "share")), texts);
      for (const name of unused) await rm(join(root, "share", name));
      if (unused.length) logger.info(`left out ${unused.join(", ")}: no page shows them`);
    },
  },
};
