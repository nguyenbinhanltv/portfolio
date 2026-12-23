import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { placesOf } from "../content/places";

/** What the search of the menu looks through. Fetched when somebody opens it. */
export const GET: APIRoute = async () =>
  Response.json(
    placesOf(await getCollection("lab"), await getCollection("notes")).flatMap((g) => g.places),
  );
