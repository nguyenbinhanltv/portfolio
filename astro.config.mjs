import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import { bareSystems } from "./scripts/bare-copy.mjs";
import { bareShaders } from "./scripts/bare-glsl.mjs";
import { bareThree } from "./scripts/bare-three.mjs";
import { checkPages } from "./scripts/check-pages.mjs";

// The full address of the site, for example https://example.com or https://name.github.io/portfolio.
// Its path becomes the base of every link; its host is used for canonical links.
const url = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;

/** Each pod downloads the whole site when it starts: 27 MB took about 3 seconds. It gives up after 60. */
const MOST_MEGABYTES = 35;
const sizeLimit = {
  name: "size-limit",
  hooks: {
    "astro:build:done": async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const files = await readdir(root, { recursive: true });
      const sizes = await Promise.all(files.map(async (f) => (await stat(join(root, f))).size));
      const megabytes = sizes.reduce((a, b) => a + b, 0) / 1e6;
      if (megabytes > MOST_MEGABYTES)
        throw new Error(`The site is ${megabytes.toFixed(1)} MB, over ${MOST_MEGABYTES} MB.`);
      logger.info(`${megabytes.toFixed(1)} of ${MOST_MEGABYTES} MB`);
    },
  },
};

/** Changes when any file of any place does. It is part of their addresses, see src/hall/files.ts. */
async function hallVersion() {
  const folder = fileURLToPath(new URL("public/hall", import.meta.url));
  const hash = createHash("sha256");
  const files = await readdir(folder, { recursive: true, withFileTypes: true });
  const paths = files.filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name));
  for (const path of paths.sort()) hash.update(await readFile(path));
  return hash.digest("hex").slice(0, 10);
}

/** Scripts of pages are called `Page.astro_astro_type_script_index_0_lang`, and every page repeats it. */
const short = ({ name }) => `_astro/${name.replace(/\.astro_.*/, "")}.[hash].js`;

export default defineConfig({
  site: url?.origin,
  base: url ? url.pathname.replace(/\/*$/, "/") : "/",
  build: { inlineStylesheets: "auto" },
  // In this order: checkPages leaves out pictures that no page shows, and only the rest is weighed.
  integrations: [checkPages, sizeLimit],
  vite: {
    environments: { client: { build: { rolldownOptions: { output: { entryFileNames: short } } } } },
    define: { "import.meta.env.HALL_VERSION": JSON.stringify(await hallVersion()) },
    plugins: [bareSystems, bareShaders, bareThree],
    // Lets the thread that cuts the forms load each one from a file of its own.
    worker: { format: "es" },
  },
});
