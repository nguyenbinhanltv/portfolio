import { expect, it } from "vitest";
import { said, toolIn } from "../app/used";
import { COMMON, stack } from "./stack";
import { systems } from "./systems";

it("names every tool once, and the most used first", () => {
  expect(new Set(stack.map(({ id }) => id)).size).toBe(stack.length);
  const counts = stack.map(({ by }) => Object.keys(by).length);
  expect(counts).toEqual([...counts].sort((a, b) => b - a));
  expect(stack.slice(0, 3).map(({ name }) => name)).toEqual(["React", "Redis", "Kubernetes"]);
  expect(counts.slice(0, 3)).toEqual([4, 4, 4]);
  expect(COMMON).toBe(7);
});

it("says in every project what the tool was for, with its name in the sentence", () => {
  const slugs = systems.map(({ slug }) => slug);
  for (const { name, by } of stack)
    for (const [slug, [, line, word]] of Object.entries(by)) {
      expect(slugs).toContain(slug);
      expect(line.split(word).length, `${name} in ${slug}`).toBe(2);
    }
  const { by } = stack.find(({ id }) => id === "kubernetes")!;
  expect(slugs.map((slug) => by[slug]![2])).toEqual([
    "AWS EKS",
    "Kubernetes",
    "AWS EKS",
    "AWS EKS",
  ]);
});

it("keeps the tool in the address", () => {
  for (const { id } of stack) expect(toolIn(`#tool=${id}`)).toBe(id);
  for (const hash of ["", "#tool=", "#top", "#skills=redis"]) expect(toolIn(hash)).toBeUndefined();
});

it("counts in words", () => {
  expect(said("Redis", 4, 4)).toBe("Redis in all four projects");
  expect(said("Angular", 3, 4)).toBe("Angular in three of four projects");
  expect(said("MQTT", 1, 4)).toBe("MQTT in one of four projects");
});
