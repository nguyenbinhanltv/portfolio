import * as THREE from "three";
import { expect, it, vi } from "vitest";
import art from "../../art/workshop.py?raw";
import lights from "../../art/lights.py?raw";
import { ROOM } from "./buildings";
import { FORMS } from "./forms/registry";
import { cut, type Order } from "./forms/worker";
import { MINI, plinthAt, PLINTHS, Plinths, type Exhibit } from "./plinths";
import { createUniforms } from "./uniforms";
import { STAND } from "./workshop";

const numbers = (text: string) => text.split(",").map(Number);

function workshop(exhibits: Exhibit[]) {
  const uniforms = createUniforms();
  const orders: Order[] = [];
  const order = vi.fn((o: Order) => void orders.push(o));
  const plinths = new Plinths(uniforms, exhibits, order);
  const deliver = () => orders.splice(0).forEach((o) => plinths.deliver(cut(FORMS[o.name], o)));
  return { uniforms, order, plinths, deliver };
}
const two: Exhibit[] = [
  { slug: "one", form: "walker" },
  { slug: "two", form: "pixels" },
];

it("has its plinths where the model has them, each under a lamp", () => {
  expect(numbers(/^PLINTHS = \((.+?)\)/m.exec(art)![1]!)).toEqual([...PLINTHS.around]);
  expect(numbers(/for deg in \((.+?)\):\s+# PLINTHS/.exec(lights)![1]!)).toEqual([
    ...PLINTHS.around,
  ]);
  const [out, , high] = numbers(/^PLINTH_R, PLINTH, PLINTH_H = (.+)/m.exec(art)![1]!);
  expect([out, high]).toEqual([PLINTHS.out, PLINTHS.high]);
  const kinds = /^(.+) = range\(10\)/m.exec(art)![1]!.split(", ");
  expect(kinds.indexOf("STAND")).toBe(STAND);
});

it("keeps plinths apart from each other, from the basin and from the way out", () => {
  const places = PLINTHS.around.map((_, i) => plinthAt(i));
  places.forEach((a, i) => {
    for (const b of places.slice(i + 1)) expect(a.distanceTo(b)).toBeGreaterThan(1.9);
    // Half of the diagonal of a plinth.
    expect(Math.hypot(a.x, a.z) - 0.92).toBeGreaterThan(6.75);
    expect(Math.abs(PLINTHS.around[i]! - ROOM.workshop.exit)).toBeGreaterThan(12);
  });
});

it("cuts each form once, and only when somebody comes near", () => {
  const { order, plinths } = workshop([...two, { slug: "three", form: "walker" }]);
  expect(order).not.toHaveBeenCalled();
  plinths.prepare();
  plinths.prepare();
  expect(order.mock.calls).toEqual([
    [{ name: "walker", count: MINI }],
    [{ name: "pixels", count: MINI }],
  ]);
});

it("makes every form small enough for its plinth", () => {
  const all = Object.keys(FORMS).map((form) => ({ slug: form, form: form as Exhibit["form"] }));
  // There are more forms than plinths.
  const stood = [all.slice(0, 8), all.slice(8)].map((some) => {
    const { plinths, deliver } = workshop(some);
    expect([...plinths.places()]).toEqual([]);
    plinths.prepare();
    deliver();
    return [...plinths.places()];
  });
  const places = stood.flat();
  expect(places.map((p) => p.slug)).toEqual(Object.keys(FORMS));
  for (const { tall, wide } of places) {
    expect(tall).toBeLessThan(2.4);
    expect(wide).toBeLessThan(1.6);
  }
});

it("sends the dust of the project in view to the middle, and has it back later", () => {
  const { uniforms, plinths, deliver } = workshop(two);
  plinths.prepare();
  deliver();
  const stands = uniforms.uStands.value;
  const run = (shown?: string) => {
    for (let i = 0; i < 150; i++) plinths.step(1 / 60, shown, false);
  };
  run("two");
  expect(stands.toArray()).toEqual([2, 1, 1]);
  run("one");
  expect(stands.toArray()).toEqual([2, 0, 1]);
  run();
  expect(stands.toArray()).toEqual([2, 0, 0]);
  // With less motion there is nothing to watch on the way.
  plinths.step(1 / 60, "two", true);
  expect(stands.toArray()).toEqual([2, 1, 1]);
});

it("has room for the newest projects only", () => {
  const many = Array.from({ length: 14 }, (_, i) => ({ slug: `p${i}`, form: "gauge" as const }));
  const { uniforms, plinths } = workshop(many);
  expect(plinths.exhibits.map((e) => e.slug)).toEqual(many.slice(0, 10).map((e) => e.slug));
  expect(uniforms.uStands.value).toEqual(new THREE.Vector3(10, -1, 0));
});
