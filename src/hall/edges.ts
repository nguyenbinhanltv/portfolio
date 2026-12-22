import * as THREE from "three";

/** Faces that meet at a smaller angle are one curved surface. */
const SHARP = Math.cos((24 * Math.PI) / 180);
/** Corners this close together are the same one. Metres. */
const SAME = 1 / 512;

/**
 * The edges of a building: where two faces meet at an angle, and where one ends. The same lines as
 * EdgesGeometry of three.js draws, but that one spells out every corner as text to compare it, which
 * keeps a phone busy while the page opens.
 */
export function edgesOf(geometry: THREE.BufferGeometry): number[] {
  const at = geometry.getAttribute("position").array;
  const index = geometry.getIndex()!.array;
  // One number for each corner. 16 bits an axis, which is 64 m to each side.
  const corners = new Map<number, number>();
  const count = at.length / 3;
  const own = new Uint32Array(count);
  const units = (v: number) => Math.round(v / SAME) + 32768;
  for (let i = 0; i < count; i++) {
    const [x, y, z] = [at[i * 3]!, at[i * 3 + 1]!, at[i * 3 + 2]!];
    const key = (units(x) * 65536 + units(y)) * 65536 + units(z);
    let id = corners.get(key);
    if (id === undefined) corners.set(key, (id = corners.size));
    own[i] = id;
  }

  const faces = index.length / 3;
  const normals = new Float32Array(faces * 3);
  /** Sides that wait for the face beyond them: the place in the index where they begin, or -1. */
  const open = new Map<number, number>();
  const lines: number[] = [];
  const draw = (from: number, to: number) => {
    for (const i of [from, to]) lines.push(at[i * 3]!, at[i * 3 + 1]!, at[i * 3 + 2]!);
  };
  for (let f = 0; f < faces; f++) {
    const [a, b, c] = [index[f * 3]!, index[f * 3 + 1]!, index[f * 3 + 2]!];
    if (own[a] === own[b] || own[b] === own[c] || own[c] === own[a]) continue;
    const [ax, ay, az] = [at[a * 3]!, at[a * 3 + 1]!, at[a * 3 + 2]!];
    const [bx, by, bz] = [at[b * 3]! - ax, at[b * 3 + 1]! - ay, at[b * 3 + 2]! - az];
    const [cx, cy, cz] = [at[c * 3]! - ax, at[c * 3 + 1]! - ay, at[c * 3 + 2]! - az];
    const [nx, ny, nz] = [by * cz - bz * cy, bz * cx - bx * cz, bx * cy - by * cx];
    const size = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    normals[f * 3] = nx / size;
    normals[f * 3 + 1] = ny / size;
    normals[f * 3 + 2] = nz / size;
    for (let k = 0; k < 3; k++) {
      const [from, to] = [index[f * 3 + k]!, index[f * 3 + ((k + 1) % 3)]!];
      const beyond = own[to]! * count + own[from]!;
      const other = open.get(beyond);
      if (other !== undefined && other >= 0) {
        const o = Math.floor(other / 3) * 3;
        const cos =
          normals[f * 3]! * normals[o]! +
          normals[f * 3 + 1]! * normals[o + 1]! +
          normals[f * 3 + 2]! * normals[o + 2]!;
        if (cos <= SHARP) draw(from, to);
        open.set(beyond, -1);
      } else {
        const side = own[from]! * count + own[to]!;
        if (!open.has(side)) open.set(side, f * 3 + k);
      }
    }
  }
  for (const side of open.values()) {
    if (side < 0) continue;
    const f = Math.floor(side / 3) * 3;
    draw(index[side]!, index[f + ((side - f + 1) % 3)]!);
  }
  return lines;
}
