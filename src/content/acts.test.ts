import { describe, expect, it } from "vitest";
import { find } from "../app/find";
import { nameOf } from "../app/scene";
import { acts, actsOf, searched, VISIT } from "./acts";
import { findSystem } from "./systems";
import type { Entry } from "./project";
import { rooms } from "./rooms";
import { secondsOf, stopsOf } from "./visit";

const game = (id: string, title: string, featured?: number) =>
  ({
    id,
    data: {
      title,
      tag: "Action RPG",
      kind: "game",
      from: 2026,
      summary: "A game. It runs.",
      role: "Solo project",
      built: ["three.js"],
      links: [{ label: "Play", href: "https://example.com" }],
      steps: [{ name: "Rules", text: "They come first." }],
      clip: { src: "./play.mp4", alt: `A bot fights in ${title}.` },
      published: true,
      featured,
    },
  }) as unknown as Entry;
const projects = [game("b", "Second"), game("a", "First", 1)];
const all = searched(projects, []);
const titles = (typed: string) => find(all, typed).found.map(({ place }) => place.title);

describe("what there is to do", () => {
  it("is found by the words that people have for it", () => {
    const wanted: Record<string, string> = {
      draw: "Draw your own",
      tour: "40-second tour",
      visit: "60-second visit",
      challenge: "3-hit challenge",
      animation: "Animate the figure",
      diagram: "Live architecture diagram",
      follow: "Follow a claim",
      "follow booking": "Follow a booking",
      video: "Watch First",
      watch: "Watch First",
      play: "Play First",
      compare: "Compare projects",
      match: "Match a role",
    };
    for (const [typed, title] of Object.entries(wanted)) {
      expect(find(all, typed).close, typed).toBe(false);
      expect(titles(typed)[0], typed).toBe(title);
    }
    expect(titles("demo")).toEqual(expect.arrayContaining(["60-second visit", "40-second tour"]));
  });

  it("does not get in the way of what a project says", () => {
    expect(titles("redis")[0]).toBe("Warranty claims platform");
    expect(titles("first")[0]).toBe("First");
    for (const typed of ["kafka", "terraform", "cobol"]) expect(titles(typed)).toEqual([]);
  });

  it("leads from the word standby to the table that has it", () => {
    const [found] = find(all, "standby").found;
    expect(found!.to).toBe("work/warranty/#what-if");
  });

  it("fits into the menu of a phone", () => {
    const menu = [...acts, ...actsOf(projects)].flatMap(({ menu }) => menu ?? []);
    expect(menu).toEqual([
      "60-second visit",
      "40-second tour",
      "Interview me",
      "3-hit challenge",
      "Draw your own",
      "Watch a game",
    ]);
  });

  it("has the same address on the map", () => {
    const tries = rooms.flatMap(({ tries }) => tries.map(([, to]) => to));
    for (const { room, to } of acts) if (room) expect(tries).toContain(to);
  });
});

describe("the visit", () => {
  const stops = stopsOf(projects);

  it("takes as long as its button says", () => {
    expect(VISIT.title).toBe(`${secondsOf(stops)}-second visit`);
  });

  it("goes to every room but the hall, where people come from, and the roof, where it ends", () => {
    const seen = stops.map(({ to }) => rooms.find((r) => r.to === to)!.id);
    expect(seen).toEqual(["archive", "dispatch", "station", "vault", "workshop", "shaft"]);
  });

  it("breaks only what the system has", () => {
    for (const { drill } of stops) {
      if (!drill?.broken) continue;
      const { nodes } = findSystem(drill.slug);
      expect(nodes.map(({ id }) => id)).toContain(drill.broken[1]);
      expect(nameOf(nodes.find(({ id }) => id === drill.broken![1])!.label)).toBeTruthy();
    }
  });

  it("says nothing that takes longer to read than it stays", () => {
    // The way to a room takes a part of its time, but the words are there from its start.
    for (const [text, seconds] of stops.flatMap(({ says }) => says))
      expect(text.split(" ").length, text).toBeLessThanOrEqual(seconds * 4);
  });

  it("counts the projects of the Lab", () => {
    expect(stops.at(-2)!.says[0]![0]).toBe("Two games that I make myself: First and Second.");
  });
});
