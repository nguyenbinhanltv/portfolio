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

it("keeps the last one that was left, and forgets those before it", () => {
  const { surroundings } = world();
  const all = { a: building(1), b: building(1), c: building(1) };
  for (const [name, assets] of Object.entries(all)) {
    surroundings.add(name, assets);
    surroundings.enter(name);
  }
  expect(["a", "b", "c"].map((name) => surroundings.has(name))).toEqual([false, true, true]);
  expect(all.a.dispose).toHaveBeenCalledOnce();
  expect(all.b.dispose).not.toHaveBeenCalled();
  expect(surroundings.group.children).toHaveLength(2);
  expect(surroundings.enter("b")).toBe(true);
  expect(all.c.dispose).not.toHaveBeenCalled();
});

it("always keeps the hall, because every room leads back to it", () => {
  const { surroundings } = world();
  const all = { hall: building(1), a: building(1), b: building(1), c: building(1) };
  for (const [name, assets] of Object.entries(all)) {
    surroundings.add(name, assets);
    if (name !== "c") surroundings.enter(name);
  }
  // In b, on the way to c: a was the last before it, and has to go.
  expect(["hall", "a", "b", "c"].map((name) => surroundings.has(name))).toEqual([
    true,
    false,
    true,
    true,
  ]);
  expect(all.a.dispose).toHaveBeenCalledOnce();
  expect(all.hall.dispose).not.toHaveBeenCalled();
});

it("holds three at most while the visitor looks around", () => {
  const { surroundings } = world();
  surroundings.add("hall", building(1));
  surroundings.enter("hall");
  for (const name of ["a", "b", "c", "d"]) surroundings.add(name, building(1));
  expect(surroundings.group.children).toHaveLength(3);
  expect(["hall", "c", "d"].every((name) => surroundings.has(name))).toBe(true);
  expect(surroundings.place).toBe("hall");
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
