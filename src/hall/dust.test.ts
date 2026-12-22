import { expect, it } from "vitest";
import { BEAM, ROOM, scatter, SERVICE } from "./dust";

const COUNT = 900;
const { position, kind } = scatter(COUNT);
const specks = Array.from({ length: COUNT }, (_, i) => ({
  where: kind[i * 2]!,
  out: Math.hypot(position[i * 3]!, position[i * 3 + 2]!),
}));
const of = (where: number) => specks.filter((s) => s.where === where);

it("hangs most of the dust where light can catch it", () => {
  expect(of(BEAM).length).toBeGreaterThan(COUNT * 0.45);
  expect(of(ROOM).length).toBeLessThan(COUNT * 0.2);
  // Eight services at most, and each needs enough specks to mark its place when it falls.
  expect(of(SERVICE).length / 8).toBeGreaterThan(30);
});

it("keeps the specks of the beam inside it", () => {
  expect(Math.max(...of(BEAM).map((s) => s.out))).toBeLessThan(5.6);
});

it("keeps the specks of a service close to it", () => {
  expect(Math.max(...of(SERVICE).map((s) => s.out))).toBeLessThan(1.4);
});
