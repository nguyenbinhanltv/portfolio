import { expect, it } from "vitest";
import { systems } from "../content/systems";
import { FORMS, type FormName } from "./forms/registry";
import { pack, packed, REACH, unpack } from "./places";
import { seededRandom } from "./random";
import { HEIGHT, type Layout, nodeScale, placeNode } from "./shapes";

it("keeps a place to a fraction of a millimetre", () => {
  for (const x of [-REACH, -3.21987, 0, 1e-4, 4.56789, REACH])
    expect(Math.abs(unpack(pack(x)) - x)).toBeLessThan(0.00015);
  const xyz = new Float32Array([1, 2, 3, -4, 5, -6]);
  expect([...packed(xyz)].map((v) => Math.round(unpack(v)))).toEqual([1, 2, 3, 0, -4, 5, -6, 0]);
});

it("reaches as far as anything that dots are made of", () => {
  for (const def of systems)
    for (const layout of ["wide", "tall", "side"] satisfies Layout[])
      for (const node of def.nodes) {
        // The longest shape lies on its side.
        const size = Math.max(1.6, HEIGHT[node.kind]) * nodeScale(layout);
        const far = placeNode(node, layout).toArray().map(Math.abs);
        expect(Math.max(...far) + size, `${def.slug} ${node.id}`).toBeLessThan(REACH);
      }
  for (const name of Object.keys(FORMS) as FormName[]) {
    const rest = new Float32Array(9000);
    FORMS[name].sample(seededRandom(3), rest, new Int8Array(12000));
    expect(
      rest.reduce((most, v) => Math.max(most, Math.abs(v)), 0),
      name,
    ).toBeLessThan(REACH);
  }
});
