import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { placesOf } from "../content/places";
import { problemPlaces } from "../content/problems";

/** What the search of the menu looks through. Fetched when somebody opens it. */
export const GET: APIRoute = async () =>
  Response.json([
    ...placesOf(await getCollection("lab"), await getCollection("notes")).flatMap((g) => g.places),
    ...problemPlaces,
    {
      to: "work/match/",
      title: "Match a role",
      tag: "Work",
      says: [
        ["", "Paste a job description and see which of its skills and requirements my work shows."],
      ],
    },
  ]);
