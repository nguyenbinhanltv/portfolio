import * as THREE from "three";
import { expect, it, vi } from "vitest";
import type { HallAssets } from "./assets";
import type { Floor } from "./floor";
import { Surroundings } from "./surroundings";
import { createUniforms } from "./uniforms";

/** One triangle for every part, and one dot for every picture. */
function building(scale: number): HallAssets {
  const shape = () => {
    const corners = new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(corners, 3));
    return geometry.setIndex([0, 1, 2]);
  };
  const parts = Object.fromEntries(
    ["room", "front", "rig", "floor", "racks", "metal", "plants", "props"].map((name) => [
      name,
      shape(),
    ]),
  );
  return {
    parts,
    textures: {},
    lightScale: new THREE.Vector3(scale, scale, scale),
    revive: vi.fn(async () => {}),
    dispose: vi.fn(),
  } as unknown as HallAssets;
}

function world() {
  const uniforms = createUniforms();
  const wear = vi.fn();
  const surroundings = new Surroundings(uniforms, { wear } as unknown as Floor);
  const visible = () => surroundings.group.children.filter((room) => room.visible).length;
  return { uniforms, wear, surroundings, visible };
}

it("hides a building until somebody enters it", () => {
  const { surroundings, visible } = world();
  surroundings.add("hall", building(1));
  expect(visible()).toBe(0);
  expect(surroundings.enter("hall")).toBe(true);
  expect([visible(), surroundings.place]).toEqual([1, "hall"]);
});

it("changes the walls, the floor and the strength of the light together", () => {
  const { surroundings, uniforms, wear, visible } = world();
  const [hall, store] = [building(1), building(3)];
  surroundings.add("hall", hall);
  surroundings.enter("hall");
  surroundings.add("store", store);
  expect([surroundings.place, visible()]).toEqual(["hall", 1]);
  surroundings.enter("store");
  expect([surroundings.place, visible()]).toEqual(["store", 1]);
  expect(wear).toHaveBeenLastCalledWith(store);
  expect(uniforms.uLightScale.value.x).toBe(3);
});

it("stays where it is while a building is still on its way", () => {
  const { surroundings, wear } = world();
  surroundings.add("hall", building(1));
  surroundings.enter("hall");
  expect(surroundings.enter("store")).toBe(false);
  expect(surroundings.place).toBe("hall");
  expect(wear).toHaveBeenCalledTimes(1);
});

it("forgets the oldest once there are more than three", () => {
  const { surroundings } = world();
  const all = { a: building(1), b: building(1), c: building(1), d: building(1) };
  for (const [name, assets] of Object.entries(all)) {
    surroundings.add(name, assets);
    surroundings.enter(name);
    surroundings.tidy(new Set());
  }
  expect(Object.keys(all).map((name) => surroundings.has(name))).toEqual([false, true, true, true]);
  expect(all.a.dispose).toHaveBeenCalledOnce();
  expect(all.b.dispose).not.toHaveBeenCalled();
  expect(surroundings.group.children).toHaveLength(3);
  expect(surroundings.enter("b")).toBe(true);
  expect(surroundings.enter("a")).toBe(false);
});

it("never forgets what is wanted, or where the visitor is", () => {
  const { surroundings } = world();
  for (const name of ["here", "hall", "from", "to", "next"]) surroundings.add(name, building(1));
  surroundings.enter("here");
  // All of them are needed on the way, although they are too many.
  surroundings.tidy(new Set(["hall", "from", "to", "next"]));
  expect(surroundings.group.children).toHaveLength(5);
  // There, two of them are not needed any more. One more than that may stay.
  surroundings.enter("to");
  surroundings.tidy(new Set(["hall", "next"]));
  expect(["here", "hall", "from", "to", "next"].filter((name) => surroundings.has(name))).toEqual([
    "hall",
    "to",
    "next",
  ]);
});

it("wears what is special about a room, and takes it off again", () => {
  const { surroundings, uniforms } = world();
  surroundings.add("dispatch", building(1));
  surroundings.enter("dispatch");
  expect(uniforms.uRippled.value).toBeLessThan(1);
  expect(uniforms.uSharp.value.y).toBeGreaterThan(13);
  surroundings.add("hall", building(1));
  surroundings.enter("hall");
  expect([uniforms.uRippled.value, uniforms.uSharp.value.toArray()]).toEqual([1, [3, 13]]);
  expect(uniforms.uLampTint.value.toArray()).toEqual([1, 1, 1]);
});

it("leaves out the wall of the entrance while the camera stands behind it", () => {
  const { surroundings } = world();
  const room = surroundings.add("hall", building(1));
  surroundings.enter("hall");
  const front = room.getObjectByName("front")!;
  for (const [z, there] of [
    [15.1, false],
    [12.6, true],
    [-15.1, true],
  ] as const) {
    surroundings.seenFrom(new THREE.Vector3(0, 2, z));
    expect(front.visible).toBe(there);
  }
});

it("leaves out what a building does not have", () => {
  const { surroundings } = world();
  const bare = building(1);
  delete bare.parts.plants;
  const room = surroundings.add("archive", bare);
  expect(room.children.length).toBe(surroundings.add("hall", building(1)).children.length - 1);
});

it("lays the roof on whatever stands, and keeps that standing under it", () => {
  const { surroundings, visible } = world();
  surroundings.add("hall", building(1));
  surroundings.enter("hall");
  expect(surroundings.enter("surface")).toBe(false);
  const dot = () => ({ value: new THREE.Texture() });
  const roof = building(2);
  Object.assign(roof.textures, { tCool: dot(), tWarm: dot(), tHolo: dot() });
  surroundings.raise(roof, dot());
  surroundings.add("station", building(3));
  expect(surroundings.enter("surface")).toBe(true);
  expect([surroundings.place, surroundings.building, surroundings.has("surface")]).toEqual([
    "surface",
    "hall",
    true,
  ]);
  surroundings.under("station");
  expect([surroundings.place, surroundings.building]).toEqual(["surface", "station"]);

  surroundings.seenFrom(new THREE.Vector3(0, 18, 9));
  expect([surroundings.open, visible()]).toEqual([true, 2]);
  // The water sees the hall from within.
  surroundings.indoors(() => expect(surroundings.open).toBe(false));
  expect(surroundings.open).toBe(true);
  surroundings.seenFrom(new THREE.Vector3(0, 2, 12));
  expect([surroundings.open, visible()]).toEqual([false, 1]);
});
