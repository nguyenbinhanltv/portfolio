import { expect, it } from "vitest";
import { readScene } from "../app/scene";
import { PLACES } from "../hall/buildings";
import { PICTURES } from "./pictures";
import { desk, rooms } from "./rooms";
import { systems } from "./systems";

it("has every place of the building once, with a picture", () => {
  expect(rooms.map(({ id }) => id).sort()).toEqual([...PLACES].sort());
  for (const { picture, name, title } of rooms) {
    expect(PICTURES).toHaveProperty(picture);
    expect(name && title).toBeTruthy();
  }
});

it("starts the drill of each project on arrival", () => {
  for (const { slug, scenario, nodes } of systems) {
    const [, to] = rooms.find((r) => r.to === `work/${slug}/`)!.tries[0]!;
    const scene = readScene(to.slice(to.indexOf("#")))!;
    expect(scene.load).toBe(scenario.load);
    expect(scene.down).toHaveLength(scenario.drop ? 1 : 0);
    if (scenario.drop) expect(nodes.some(({ id }) => id === scenario.drop)).toBe(true);
  }
});

it("keeps what can be pressed short", () => {
  for (const [name] of [...rooms.flatMap(({ tries }) => tries), ...desk])
    expect(name.split(" ").length).toBeLessThanOrEqual(4);
});
