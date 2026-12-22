import { defineConfig } from "astro/config";

// SITE_URL is only needed for canonical links. Set it once the domain is chosen.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  build: { inlineStylesheets: "auto" },
});
