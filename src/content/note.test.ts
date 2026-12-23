import { describe, expect, it } from "vitest";
import { dated, noteSchema, published, type Note } from "./note";
import { notePage } from "./schema";

const note = (id: string, day: string, shown = true): Note => ({
  id,
  data: {
    title: id,
    search: id,
    description: "x".repeat(80),
    date: new Date(day),
    system: "warranty",
    published: shown,
  },
});

describe("notes", () => {
  it("stay drafts until someone publishes them", () => {
    const { published: shown, ...rest } = note("a", "2026-12-23").data;
    expect(shown).toBe(true);
    expect(noteSchema.parse(rest).published).toBe(false);
    expect(() => noteSchema.parse({ ...rest, system: "nothing" })).toThrow();
    expect(() => noteSchema.parse({ ...rest, search: "x".repeat(49) })).toThrow();
  });

  it("show the newest first, and no drafts", () => {
    const all = [
      note("old", "2026-01-01"),
      note("draft", "2026-12-24", false),
      note("new", "2026-12-23"),
    ];
    expect(published(all).map(({ id }) => id)).toEqual(["new", "old"]);
  });

  it("say when they were written, wherever they are built", () => {
    expect(dated(new Date("2026-12-23"))).toBe("23 December 2026");
    const home = new URL("https://example.com/");
    const [article] = notePage(home, note("a", "2026-12-23"), "2026-12-20");
    expect(article).toMatchObject({
      "@type": "TechArticle",
      url: "https://example.com/notes/a/",
      datePublished: "2026-12-23",
      dateModified: "2026-12-23",
    });
    expect(notePage(home, note("a", "2026-12-23"), "2027-01-02")[0]!.dateModified).toBe(
      "2027-01-02",
    );
  });
});
