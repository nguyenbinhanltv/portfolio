import { describe, expect, it } from "vitest";
import { skills } from "../content/skills";
import { MOST, without } from "./letter";
import { fileName, readSkills, skillsIn, verdict, writeSkills } from "./match";

const names = (text: string) => skillsIn(text).map(({ name }) => name);

describe("the page that somebody keeps", () => {
  it("has a name that every system takes for a file", () => {
    expect(fileName(15, 13)).toBe("An Nguyen, solution architect - 13 of 15 skills");
    expect(fileName(0, 0)).toBe("An Nguyen, solution architect");
    for (const [asked, shown] of [
      [0, 0],
      [1, 0],
      [94, 51],
    ] as const)
      expect(fileName(asked, shown)).not.toMatch(/[\\/:*?"<>|]/);
  });
});

describe("the skills in a job description", () => {
  it("knows every skill by its own name, and gives each an address of its own", () => {
    for (const { name } of skills) expect(names(`We need ${name}, please`), name).toContain(name);
    const ids = skills.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it("reads them the way people write them, in the order of the text", () => {
    expect(names("- K8s (EKS), ArgoCD\n- Postgres/Redis\n- CI/CD, C# or Golang")).toEqual([
      "Kubernetes",
      "GitOps",
      "PostgreSQL",
      "Redis",
      "CI/CD",
      ".NET",
      "Go",
    ]);
    expect(names("Lead a team of developers. Highly available, scalable micro-services.")).toEqual([
      "Technical leadership",
      "High availability",
      "Scaling",
      "Microservices",
    ]);
    expect(names("Backend in Go, Rust or Java.")).toEqual(["Go", "Rust", "Java"]);
  });

  it("does not take common words for skills", () => {
    const words =
      "You go the extra mile, react swiftly, spark ideas and keep the rest of the network calm. " +
      "Go to market with our Japan office. Nodes of a tree.";
    expect(names(words)).toEqual([]);
    expect(names("JavaScript")).toEqual(["JavaScript"]);
    expect(names("React Native")).toEqual(["React Native"]);
    expect(names("SQL Server")).toEqual(["SQL Server"]);
  });

  it("keeps the skills in the address, and never the text", () => {
    const asked = skillsIn("Our secret project Falcon needs Redis, C++ and CI/CD");
    expect(writeSkills(asked)).toBe("#skills=redis+cpp+ci-cd");
    expect(readSkills(writeSkills(asked))).toEqual(asked);
    expect(writeSkills([])).toBe("");
    for (const bad of ["", "#skills=", "#skills=<b>", "#load=4", "#skills=nonsense"])
      expect(readSkills(bad)).toEqual([]);
    expect(readSkills("#skills=redis+redis+nonsense").map(({ id }) => id)).toEqual(["redis"]);
    // Whoever gets the link reads the names in the field. They have to mean the same skills.
    for (const skill of skills) expect(names(`${skill.name}, `)[0]).toBe(skill.name);
  });

  it("says what comes of it in a sentence", () => {
    expect(verdict(15, 13)).toBe("My work shows 13 of these 15 skills.");
    expect(verdict(4, 4)).toBe("My work shows all 4 skills.");
    expect(verdict(1, 1)).toBe("My work shows this skill.");
    expect(verdict(1, 0)).toBe("Nothing on this site shows this skill.");
    expect(verdict(3, 0)).toBe("Nothing on this site shows these 3 skills.");
  });

  it("writes a message about what is missing that fits into an invitation", () => {
    expect(without(["Kafka", "Terraform"])).toContain("also needs Kafka and Terraform.");
    const long = skills.map(({ name }) => name).sort((a, b) => b.length - a.length);
    expect(without(long.slice(0, 4)).length).toBeLessThanOrEqual(MOST);
    expect(without(long).length).toBeLessThanOrEqual(MOST);
  });
});
