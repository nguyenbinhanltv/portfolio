import type { APIRoute } from "astro";
import { introductionsOf } from "../content/introductions";
import { systems } from "../content/systems";

/** What each part says about itself, see app/meet.ts. Fetched when somebody points at the first one. */
export const GET: APIRoute = () =>
  Response.json(Object.fromEntries(systems.map((s) => [s.slug, introductionsOf(s)])));
