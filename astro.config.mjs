import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

// The full address of the site, for example https://example.com or https://name.github.io/portfolio.
// Its path becomes the base of every link; its host is used for canonical links.
const url = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;

/** Each pod downloads the whole site when it starts, and gives up after 60 seconds. */
const MOST_MEGABYTES = 15;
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

export default defineConfig({
  site: url?.origin,
  base: url ? url.pathname.replace(/\/*$/, "/") : "/",
  build: { inlineStylesheets: "auto" },
  integrations: [sizeLimit],
});
