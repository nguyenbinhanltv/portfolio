import { defineConfig } from "astro/config";

// The full address of the site, for example https://example.com or https://name.github.io/portfolio.
// Its path becomes the base of every link; its host is used for canonical links.
const url = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;

export default defineConfig({
  site: url?.origin,
  base: url ? url.pathname.replace(/\/*$/, "/") : "/",
  build: { inlineStylesheets: "auto" },
});
