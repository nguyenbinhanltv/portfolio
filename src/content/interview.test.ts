import { describe, expect, it } from "vitest";
import { find } from "../app/find";
import { nameOf, STANDARD } from "../app/scene";
import { advance, createWorld, JOBS_PER_UNIT, STEP, toggleOutage } from "../sim/engine";
import { searched } from "./acts";
import { questions } from "./interview";
import { experience } from "./profile";
import { systems } from "./systems";

const systemOf = (slug: string) => systems.find((s) => s.slug === slug)!;
const [byId, says] = [
  (id: string) => questions.find((q) => q.id === id)!,
  (id: string) => questions.find((q) => q.id === id)!.says.replaceAll("*", ""),
];

/** What a visitor sees after the question: a fresh system, and what fails once it stands there. */
function shown(id: string, seconds: number) {
  const { system, scene } = byId(id);
  const world = createWorld(systemOf(system));
  const controls = { ...STANDARD, ...scene };
  let worst = 1;
  let waited = 0;
  const watch = (time: number) => {
    for (let at = 0; at < time; at += STEP) {
      advance(world, controls, STEP);
      worst = Math.min(worst, world.success);
      waited = Math.max(waited, world.waiting * JOBS_PER_UNIT);
    }
  };
  const before = world.instances;
  watch(2.6);
  for (const name of controls.down)
    toggleOutage(world, world.def.nodes.find(({ label }) => nameOf(label) === name)!.id);
  watch(seconds);
  return { worst, waited, more: world.instances - before };
}

describe("the interview", () => {
  it("shows parts, services and steps that the system has", () => {
    for (const { system, scene, parts, to } of questions) {
      const { nodes, steps } = systemOf(system);
      for (const id of parts) expect(nodes.map((n) => n.id)).toContain(id);
      for (const name of scene?.down ?? [])
        expect(nodes.map((n) => nameOf(n.label))).toContain(name);
      const [page, hash] = to.split("#");
      if (hash) expect(steps.map(({ name }) => nameOf(name))).toContain(hash);
      if (page!.startsWith("work/")) expect(page).toBe(`work/${system}/`);
    }
    expect(new Set(questions.map(({ system }) => system)).size).toBe(systems.length);
    expect(new Set(questions.map(({ id }) => id)).size).toBe(questions.length);
  });

  it("is right that rentals go on while the release service is down", () => {
    const { worst, waited } = shown("outage", 12);
    expect(worst).toBeGreaterThan(0.999);
    expect(waited).toBeGreaterThan(50);
    expect(systemOf("pinbus").scenario.text).toContain(
      "Rentals are still accepted while release commands wait in RabbitMQ",
    );
  });

  it("is right that no booking fails at four times the load", () => {
    expect(byId("peaks").scene!.load! / STANDARD.load).toBe(4);
    const { worst, more } = shown("peaks", 40);
    expect(worst).toBeGreaterThan(0.999);
    expect(more).toBeGreaterThan(0);
  });

  it("says about people and places what the site says elsewhere", () => {
    const teams = says("teams").match(/\b[789]\b/g);
    expect(teams).toEqual(["7", "8", "9"]);
    const led = systems.filter(({ facts }) => facts.some(([, d]) => d.includes("ech lead")));
    const sizes = led.map(({ facts }) => /team of (\d+)/.exec(facts[0]![1])![1]);
    expect(sizes.sort()).toEqual(teams);
    expect(systemOf(byId("teams").system).brief).toBe(
      "Tech lead, team of 9. Claims for about 1,500 dealerships.",
    );
    expect(says("teams")).toContain("about 1,500 dealerships");

    const clouds = experience.find(([name]) => name === "Clouds")![2];
    expect(clouds).toBe(
      "AWS EKS, Google GKE, Azure and self-hosted Kubernetes, with GitOps delivery and live monitoring.",
    );
    const step = (slug: string, name: string) =>
      systemOf(slug).steps.find((s) => s.name === name)!.text;
    expect(step("dashcam", "Kubernetes without a cloud provider")).toContain(
      "The team built and runs its own cluster",
    );
    expect(step("dashcam", "A lock on every slot")).toContain("A Redis lock guards the booking");
    const chains = step("vitachain", "One indexer, three chains");
    for (const name of ["Ethereum", "Solana", "Polygon", "one", "ledger"]) {
      expect(says("chains")).toContain(name);
      expect(chains).toContain(name);
    }
  });

  it("fits on a phone", () => {
    for (const { asks, says, link } of questions) {
      expect(asks.length, asks).toBeLessThanOrEqual(30);
      expect(says.replaceAll("*", "").length, says).toBeLessThanOrEqual(100);
      expect(link.split(" ").length).toBeLessThanOrEqual(3);
    }
  });

  it("is found by whoever looks for it", () => {
    const all = searched([], []);
    for (const typed of ["interview", "question", "questions"])
      expect(find(all, typed).found.map(({ place }) => place.title)[0], typed).toBe("Interview me");
  });
});
