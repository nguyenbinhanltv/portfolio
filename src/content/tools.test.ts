import { describe, expect, it } from "vitest";
import { diagrams } from "./diagram";
import { systems } from "./systems";
import { toolsOf } from "./tools";

describe.each(systems)("what $slug was built with", (system) => {
  const tools = toolsOf(system);
  /** "self-hosted Kubernetes" and "AWS EKS" are named by their last word in a sentence. */
  const short = (name: string) => name.split(" ").at(-1)!;

  it("has a sentence for every tool of the facts, with its name in it", () => {
    expect(tools.map(({ name }) => name).join(", ")).toBe(new Map(system.facts).get("Built with"));
    for (const { name, line } of tools) expect(line).toContain(short(name));
  });

  it("fits where the summary stood", () => {
    for (const { line } of tools) expect(line.length, line).toBeLessThanOrEqual(90);
  });

  it("lights parts that are there, and never all of them", () => {
    const ids = system.nodes.map(({ id }) => id);
    for (const { nodes } of tools) {
      for (const id of nodes) expect(ids).toContain(id);
      expect(nodes.length).toBeLessThan(ids.length);
    }
  });

  it("agrees with the diagram about what a part is made with", () => {
    for (const [id, made] of Object.entries(diagrams[system.slug]!.with))
      for (const { name, nodes } of tools)
        if (made.split(/, | on /).includes(name)) expect(nodes, `${name} in ${id}`).toContain(id);
  });
});
