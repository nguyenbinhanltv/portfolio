import type { APIRoute } from "astro";
import { logo } from "../../scripts/logo.mjs";
import { vcard } from "../content/vcard";

/** What "Save contact" on the card saves, see src/app/card.ts. */
export const GET: APIRoute = ({ site }) => {
  const home = new URL(import.meta.env.BASE_URL, site ?? "http://localhost:4321").href;
  return new Response(vcard(home, logo()), {
    headers: { "Content-Type": "text/vcard; charset=utf-8" },
  });
};
