import { type Piece, type Point, ball, fill, rod, sheet } from "./pieces";
import type { Form } from "./types";

/** A level made of blocks, winding up to a light at the top. For games. */
const SIDE = 7;
const TILE = 0.5;
const LOWEST = 0.3;
const HIGHEST = 3.7;

/** Walks a square from its corner inward, so each block is one step above the last. */
function spiral(side: number): [x: number, z: number][] {
  const path: [number, number][] = [];
  const seen = new Set<string>();
  let [x, z, dx, dz] = [0, 0, 1, 0];
  const free = (a: number, b: number) =>
    a >= 0 && b >= 0 && a < side && b < side && !seen.has(`${a} ${b}`);
  for (let i = 0; i < side * side; i++) {
    path.push([x, z]);
    seen.add(`${x} ${z}`);
    if (!free(x + dx, z + dz)) [dx, dz] = [-dz, dx];
    x += dx;
    z += dz;
  }
  return path;
}

const path = spiral(SIDE);
const heights = new Map(
  path.map(([x, z], i) => [`${x} ${z}`, LOWEST + ((HIGHEST - LOWEST) * i) / (path.length - 1)]),
);
const FOOT = 0.25;
const HALF = TILE * 0.47;
const pieces: Piece[] = path.flatMap(([x, z], i) => {
  const top = heights.get(`${x} ${z}`)!;
  // Blocks bob in a wave that climbs the path. The bone tells the shader how far up they are.
  const bone = Math.round((i / (path.length - 1)) * 15);
  const middle = (SIDE - 1) / 2;
  const at = (dx: number, y: number, dz: number): Point => [
    (x - middle) * TILE + dx * HALF,
    FOOT + y,
    (z - middle) * TILE + dz * HALF,
  ];
  const block: Piece[] = [
    sheet(at(0, top, 0), [HALF, 0, 0], [0, 0, HALF], [0, 1, 0], 0, bone, 1.5),
  ];
  for (const [dx, dz] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ] as const) {
    block.push(rod(at(dx - dz, top, dz + dx), at(dx + dz, top, dz - dx), 0, bone, 1.3));
    // Walls only where the block stands above its neighbour. Dots do not hide what is behind them.
    const step = top - (heights.get(`${x + dx} ${z + dz}`) ?? 0);
    if (step < 0.1) continue;
    const wall = at(dx, top - step / 2, dz);
    block.push(
      sheet(wall, [dz * HALF, 0, dx * HALF], [0, step / 2, 0], [dx, 0, dz], 0, bone, 0.32),
      rod(at(dx - dz, top - step, dz + dx), at(dx - dz, top, dz + dx), 0, bone, 0.45),
    );
  }
  return block;
});
pieces.push(ball([0, HIGHEST + 0.8, 0], 0.26, 1, 15, 3));

export const level: Form = {
  size: { tall: 5.1, wide: 4.9 },
  parts: ["blocks", "player"],
  motion: "climb",
  warm: "player",
  sample: (random, rest, facing) => fill(pieces, random, rest, facing),
};
