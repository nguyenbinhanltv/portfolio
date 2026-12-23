import { describe, expect, it } from "vitest";
import { systems } from "../content/systems";
import { about, MOST, topics } from "./letter";

const all = [
  topics(),
  ...systems.map(({ title }) => topics({ title, lab: false })),
  topics({ title: "Soul Stealer", lab: true }),
];

describe("the first message", () => {
  it("fits into an invitation, with room to add something", () => {
    for (const { text } of all.flat()) expect(text.length, text).toBeLessThanOrEqual(MOST - 30);
    expect(about("x".repeat(500)).length).toBeLessThanOrEqual(MOST);
  });

  it("begins with the project that was read, and else with a role", () => {
    expect(topics()[0]!.name).toBe("A role");
    const [first] = topics({ title: "Dashcam dispatch platform", lab: false });
    expect(first).toMatchObject({ name: "This project" });
    expect(first!.text).toContain("about the dashcam dispatch platform in");
    expect(topics({ title: "Soul Stealer", lab: true })[0]!.text).toContain("at Soul Stealer in");
  });

  it("keeps names as they are written", () => {
    const text = (title: string) => topics({ title, lab: false })[0]!.text;
    expect(text("IoT power bank network")).toContain("the IoT power bank network");
    expect(text("VitaChain rewards platform")).toContain("the VitaChain rewards platform");
  });

  it("has names of at most three words, each once", () => {
    for (const list of all) {
      for (const { name } of list) expect(name.split(" ").length).toBeLessThanOrEqual(3);
      expect(new Set(list.map(({ text }) => text)).size).toBe(list.length);
    }
  });

  it("asks about what was looked for", () => {
    expect(about("kafka")).toContain("“kafka”");
  });
});
