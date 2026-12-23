import { describe, expect, it } from "vitest";
import { changedFiles, changedSystem } from "../../scripts/changed.mjs";
import { profile } from "./profile";
import type { Project } from "./project";
import {
  homePage,
  listPage,
  person,
  profilePage,
  projectPage,
  systemPage,
  written,
} from "./schema";
import { systems } from "./systems";

const HOME = new URL("https://example.com/");
const project = {
  title: "A tool",
  tag: "Tool",
  summary: "It works.",
  built: ["Node.js"],
  from: 2026,
  links: [] as Project["links"],
} as Project;

describe("what the pages say to machines", () => {
  it("says who made the site, and where else to find that person", () => {
    const me = person(HOME);
    expect(me).toMatchObject({ "@id": "https://example.com/#person", name: profile.name });
    expect(me.sameAs).toHaveLength(profile.links.length);
    expect(Object.keys(me)).not.toContain("email");
    expect(Object.keys(me)).not.toContain("telephone");
  });

  it("has a page about that person, which is where the others point", () => {
    const [page, me] = profilePage(HOME, "2026-12-23");
    expect(page).toMatchObject({ "@type": "ProfilePage", mainEntity: { "@id": me!["@id"] } });
    expect(page!.url).toBe(me!.url);
    expect(profilePage(HOME)[0]).not.toHaveProperty("dateModified");
  });

  it("links every work to its author on the same page", () => {
    for (const system of systems) {
      const [work, author] = systemPage(HOME, system);
      expect(work!.creator).toEqual({ "@id": author!["@id"] });
      expect(work!.description).toBe(system.summary);
      expect(work!.keywords).toContain(system.tag);
      expect((work!.keywords as string[]).length).toBeGreaterThan(4);
    }
  });

  it("calls a project a repository only when its code is public", () => {
    const typeWith = (href?: string) =>
      projectPage(
        HOME,
        "a",
        { ...project, links: href ? [{ label: "A", href }] : [] },
        "gauge",
      )[0]!;
    expect(typeWith()["@type"]).toBe("CreativeWork");
    expect(typeWith("https://github.com/me")["@type"]).toBe("CreativeWork");
    expect(typeWith("https://github.com/me/a")).toMatchObject({
      "@type": "SoftwareSourceCode",
      codeRepository: "https://github.com/me/a",
    });
  });

  it("counts places from one", () => {
    const [page, trail] = listPage(HOME, "Lab", "lab/", [["A", "lab/a/"]]);
    expect(page!.mainEntity).toMatchObject({
      itemListElement: [{ position: 1, url: "https://example.com/lab/a/" }],
    });
    expect((trail!.itemListElement as unknown[]).length).toBe(2);
  });

  it("cannot end the script it stands in", () => {
    const text = written([{ "@type": "Person", name: "</script><b>" }]);
    expect(text).not.toContain("<");
    expect(JSON.parse(text)["@graph"][0].name).toBe("</script><b>");
    expect(written(homePage(HOME))).toContain('"@context":"https://schema.org"');
  });
});

it("knows when each system was last written about", () => {
  // Git may be missing. If it is there, every system is found by its name.
  if (!changedFiles("src/content/systems.ts")) return;
  for (const { slug } of systems) expect(changedSystem(slug)).toMatch(/^\d{4}-\d\d-\d\d$/);
  expect(changedFiles("no/such/file")).toBeUndefined();
});
