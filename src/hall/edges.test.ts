// @ts-expect-error The types of node are not installed. Only this test needs them.
import { readFileSync } from "node:fs";
import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { edgesOf } from "./edges";
import { readSteps } from "./steps";

/** Lines as text, whichever way round and in whatever order they were found. */
const sorted = (at: ArrayLike<number>) => {
  const lines: string[] = [];
  for (let i = 0; i < at.length; i += 6) {
    const end = (k: number) => [0, 1, 2].map((j) => at[i + k + j]!.toFixed(3)).join();
    lines.push([end(0), end(3)].sort().join(" "));
  }
  return lines.sort();
};
const usual = (g: THREE.BufferGeometry) =>
  sorted(new THREE.EdgesGeometry(g, 24).getAttribute("position").array);

describe("the edges of the hall", () => {
  it("are the twelve of a box, and the two rims of a round pillar", () => {
    expect(edgesOf(new THREE.BoxGeometry(1, 2, 3)).length / 6).toBe(12);
    expect(edgesOf(new THREE.CylinderGeometry(1, 1, 4, 32)).length / 6).toBe(64);
  });

  it("are the ones that three.js finds in the room itself", () => {
    const { parts } = JSON.parse(readFileSync("public/hall/hall.json", "utf8"));
    const file = readFileSync("public/hall/hall.bin");
    const data = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength);
    for (const name of ["room", "rig", "racks"]) {
      const { position, index } = parts[name];
      const at = Float32Array.from(readSteps(data, position, 3, Int16Array), (v) => v / 512);
      const g = new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.BufferAttribute(at, 3),
      );
      g.setIndex(new THREE.BufferAttribute(readSteps(data, index, 1, Uint16Array), 1));
      expect(sorted(edgesOf(g))).toEqual(usual(g));
    }
  });
});
