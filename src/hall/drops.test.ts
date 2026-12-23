import * as THREE from "three";
import { expect, it } from "vitest";
import { Drops, MAX_DROPS } from "./drops";

const ASPECT = 16 / 9;
const middle = new THREE.Vector4(0.5, 0.5, 0.2, 0.3);

function glass(wet: number, seconds: number, each?: (drops: THREE.Vector4[]) => void) {
  const drops = new Drops();
  const seen = () => drops.uniforms.uDrops.value.slice(0, drops.uniforms.uWet.value);
  const go = (rain: number, time: number) => {
    for (let t = 0; t < time; t += 1 / 60) {
      drops.step(1 / 60, rain, ASPECT, middle);
      each?.(seen());
    }
  };
  go(wet, seconds);
  return { drops, seen, go };
}

it("stays dry without rain", () => {
  expect(glass(0, 5).seen()).toEqual([]);
});

it("gathers drops, more of them in heavier rain, and never too many", () => {
  let most = 0;
  const count = (wet: number) => {
    most = 0;
    glass(wet, 40, (all) => (most = Math.max(most, all.length)));
    return most;
  };
  const [little, much] = [count(0.1), count(1)];
  expect(little).toBeGreaterThan(2);
  expect(much).toBeGreaterThan(little);
  expect(much).toBeLessThanOrEqual(MAX_DROPS);
});

it("only lets them run downward, and keeps their size within bounds", () => {
  const { drops, go } = glass(1, 1);
  let ran = 0;
  // Asked once at the end: a hundred thousand calls of expect take seconds on a busy computer.
  const wrong: string[] = [];
  for (let i = 0; i < 60 * 60; i++) {
    const before = drops.uniforms.uDrops.value.map(({ x, y }) => [x, y] as const);
    const count = drops.uniforms.uWet.value;
    go(1, 1 / 60);
    if (drops.uniforms.uWet.value !== count) continue;
    drops.uniforms.uDrops.value.slice(0, count).forEach(({ x, y, z, w }, k) => {
      const [x0, y0] = before[k]!;
      if (y < y0) ran++;
      const down = Math.abs(x - x0) >= 0.02 || y <= y0;
      if (!(down && z > 0 && z < 0.06 && w < 1.3)) wrong.push([i, k, x0, y0, x, y, z, w].join(" "));
    });
  }
  expect(wrong).toEqual([]);
  expect(ran).toBeGreaterThan(100);
});

it("does not land on what the camera looks at", () => {
  const { seen } = glass(1, 0.9);
  for (const { x, y } of seen())
    expect(Math.hypot((x / ASPECT - 0.5) / 0.2, (y - 0.5) / 0.3)).toBeGreaterThan(1);
});

it("dries within a few seconds once the camera has left the rain", () => {
  const { go, seen } = glass(1, 8);
  const wide = Math.max(...seen().map(({ z }) => z));
  go(0, 1);
  expect(Math.max(...seen().map(({ z }) => z))).toBeLessThan(wide);
  go(0, 3);
  expect(seen()).toEqual([]);
});
