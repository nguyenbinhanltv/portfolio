import { expect, it } from "vitest";
import { placesOf } from "./places";
import { proofsOf } from "./proofs";

const places = placesOf([], [])
  .flatMap((g) => g.places)
  .filter(({ to }) => !to.startsWith("#"));
const { shown, missing } = proofsOf(places);
const text = (pieces: [string, boolean][]) => pieces.map(([part]) => part).join("");
const of = (name: string) => shown.find(({ skill }) => skill.name === name)!;

it("proves a skill with a sentence of the page it leads to", () => {
  expect(shown.length).toBeGreaterThan(35);
  for (const { skill, found } of shown) {
    const line = text(found.line).replace(/^… | …$/g, "");
    expect(
      found.place.says.some(([, said]) => said.includes(line)),
      skill.name,
    ).toBe(true);
    expect(
      [...found.where, ...found.line].some(([, asked]) => asked),
      skill.name,
    ).toBe(true);
    // A list of strengths only claims it.
    expect(text(found.where), skill.name).not.toBe("Strengths");
  }
});

it("counts the projects, and leads to the step that tells most", () => {
  expect([of("Redis").places, of("Redis").found.to]).toEqual([
    4,
    "work/warranty/#heavy-work-leaves-the-request",
  ]);
  expect(of("CQRS").found.to).toBe("work/warranty/#writes-and-reads-apart");
  // Three projects, the page about me and the career.
  expect(of("Technical leadership").places).toBe(5);
});

it("takes what no project shows from the jobs before them", () => {
  expect(of("Python").found.to).toBe("about/career/#first-job");
  expect(of("Odoo").found.to).toBe("about/career/#first-job");
  expect(of("Ionic").found.to).toBe("about/career/#inotek");
  // Riders of the power bank network rent in the browser. That is no app for phones.
  expect(of("Mobile apps").found.to).not.toContain("pinbus");
});

it("does not claim what the site does not say", () => {
  const names = missing.map(({ name }) => name);
  for (const name of ["Kafka", "Terraform", "Go", ".NET", "SQL Server", "Japanese", "React Native"])
    expect(names).toContain(name);
});
