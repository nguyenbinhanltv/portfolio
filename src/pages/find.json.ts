import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { searched } from "../content/acts";

/** What the search of the menu looks through. Fetched when somebody opens it. */
export const GET: APIRoute = async () =>
  Response.json(searched(await getCollection("lab"), await getCollection("notes")));
