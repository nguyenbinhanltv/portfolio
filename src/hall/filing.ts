import * as THREE from "three";
import type { Span } from "./assets";
import { seededRandom } from "./random";
import { readColumns, readSteps } from "./steps";

/** Where art/pack.py has put each column. One row is one file on a shelf of art/archive.py. */
export type FilingSpans = Record<
  "bay" | "shelf" | "along" | "ahead" | "size" | "colour" | "light",
  Span
>;

/** The same for the other rooms, see write_boxes in art/kit.py. Those that matter most come first. */
export type BoxSpans = Record<"at" | "size" | "turn" | "kind" | "light", Span>;

export interface Files {
  count: number;
  /** Middle of the lower edge of the front, in metres. */
  place: Float32Array;
  /** Direction of the wall behind it, in degrees. 0 is the back. */
  turn: Float32Array;
  /** Width and height in metres. */
  size: Float32Array;
  colour: Uint8Array;
  /** Moon, lamps and system at the foot of the front, then at its top, as in the baked pictures. */
  light: Uint8Array;
  /** In metres. Files are all alike. */
  depth?: Float32Array;
}

const [STOREY, FIRST, GAP, SHELVES] = [3.5, 0.3, 0.65, 5];

export function readFiling(data: ArrayBuffer, spans: FilingSpans): Files {
  const bytes = (span: Span, size = 1) => readColumns(data, span, size, Uint8Array) as Uint8Array;
  const count = spans.bay[1];
  const [bay, shelf, ahead] = [bytes(spans.bay), bytes(spans.shelf), bytes(spans.ahead)];
  const along = readSteps(data, spans.along, 1, Int16Array);
  const place = new Float32Array(count * 3);
  const turn = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const degrees = (turn[i] = bay[i]! * 18 - 108);
    const a = THREE.MathUtils.degToRad(degrees);
    const [out, side] = [ahead[i]! / 200 + 12.7, along[i]! / 512];
    const y = Math.floor(shelf[i]! / SHELVES) * STOREY + FIRST + (shelf[i]! % SHELVES) * GAP;
    place.set(
      [Math.sin(a) * out + Math.cos(a) * side, y, -Math.cos(a) * out + Math.sin(a) * side],
      i * 3,
    );
  }
  const size = Float32Array.from(bytes(spans.size, 2), (v) => v / 256);
  return {
    count,
    place,
    turn,
    size,
    colour: bytes(spans.colour),
    light: bytes(spans.light, 6),
  };
}

/** `colour` says what kind of thing each of them is. */
export function readBoxes(data: ArrayBuffer, spans: BoxSpans): Files {
  const bytes = (span: Span, size = 1) => readColumns(data, span, size, Uint8Array) as Uint8Array;
  const count = spans.kind[1];
  const metres = bytes(spans.size, 3);
  const size = new Float32Array(count * 2);
  const depth = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    size.set([metres[i * 3]! / 100, metres[i * 3 + 1]! / 100], i * 2);
    depth[i] = metres[i * 3 + 2]! / 100;
  }
  return {
    count,
    place: Float32Array.from(readSteps(data, spans.at, 3, Int16Array), (v) => v / 512),
    turn: Float32Array.from(readSteps(data, spans.turn, 1, Int16Array), (v) => v / 64),
    size,
    depth,
    colour: bytes(spans.kind),
    light: bytes(spans.light, 6),
  };
}

/** Where on the wall the pile of waiting work begins, as the camera of the warranty system sees it. */
const START = { turn: -16, y: 2.6 };
/** Metres along the wall for one degree. */
const PER_DEGREE = 0.225;
/** How ragged the edge of that patch is, in metres. */
const RAGGED = 2.6;

/**
 * The order in which files stand for waiting jobs: a patch that grows from one place on the wall.
 * Those beside the entrance come last.
 */
export function ranks({
  count,
  place,
  turn,
}: Pick<Files, "count" | "place" | "turn">): Float32Array {
  const random = seededRandom(7);
  const far = Array.from({ length: count }, (_, i) => {
    const away = Math.abs(turn[i]! - START.turn);
    // Whoever watches from the front sees little of the wall beside them.
    const behind = turn[i]! > 117 ? 1000 : 0;
    return (
      Math.hypot(away * PER_DEGREE, (place[i * 3 + 1]! - START.y) * 1.25) +
      random() * RAGGED +
      behind
    );
  });
  const order = far.map((_, i) => i).sort((a, b) => far[a]! - far[b]!);
  const rank = new Float32Array(count);
  order.forEach((file, i) => (rank[file] = i));
  return rank;
}

/** One box: x from -0.5 to 0.5, y from 0 to 1, z from 0 at the front to 1. Nobody sees the back of a file. */
function box(geometry: THREE.InstancedBufferGeometry, back: boolean): void {
  const corners: number[] = [];
  const normals: number[] = [];
  const index: number[] = [];
  const side = (normal: number[], ...four: number[][]) => {
    const at = corners.length / 3;
    for (const corner of four) {
      corners.push(...corner);
      normals.push(...normal);
    }
    index.push(at, at + 1, at + 2, at, at + 2, at + 3);
  };
  const [l, r] = [-0.5, 0.5];
  side([0, 0, -1], [l, 0, 0], [r, 0, 0], [r, 1, 0], [l, 1, 0]);
  side([-1, 0, 0], [l, 0, 1], [l, 0, 0], [l, 1, 0], [l, 1, 1]);
  side([1, 0, 0], [r, 0, 0], [r, 0, 1], [r, 1, 1], [r, 1, 0]);
  side([0, 1, 0], [l, 1, 0], [r, 1, 0], [r, 1, 1], [l, 1, 1]);
  side([0, -1, 0], [l, 0, 1], [r, 0, 1], [r, 0, 0], [l, 0, 0]);
  if (back) side([0, 0, 1], [r, 0, 1], [l, 0, 1], [l, 1, 1], [r, 1, 1]);
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(corners, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(index);
}

/** All files on the shelves, or whatever a room has many of: copies of one box. */
export class Filing {
  readonly geometry = new THREE.InstancedBufferGeometry();

  constructor(back = false) {
    box(this.geometry, back);
    this.geometry.instanceCount = 0;
    // Without these, a browser would complain about a shader that is built before the files arrive.
    this.fill({
      count: 0,
      place: new Float32Array(3),
      turn: new Float32Array(1),
      size: new Float32Array(2),
      colour: new Uint8Array(1),
      light: new Uint8Array(6),
    });
  }

  /** `order` says when the turn of each comes. */
  fill(files: Files, order: (files: Files) => Float32Array = ranks): void {
    const { geometry } = this;
    const each = (name: string, values: THREE.TypedArray, size: number, normalized = false) =>
      geometry.setAttribute(name, new THREE.InstancedBufferAttribute(values, size, normalized));
    const { count, place, turn, size, light } = files;
    const kind = new Float32Array(count || 1);
    kind.set(files.colour.subarray(0, count));
    // Four numbers each, as a GPU likes them: the size, the direction and the colour in one.
    const shape = new Float32Array((count || 1) * 4);
    for (let i = 0; i < count; i++)
      shape.set([size[i * 2]!, size[i * 2 + 1]!, (turn[i]! * Math.PI) / 180, kind[i]!], i * 4);
    each("aPlace", place, 3);
    each("aShape", shape, 4);
    each("aRank", count ? order(files) : new Float32Array(1), 1);
    const [low, high] = [new Uint8Array((count || 1) * 4), new Uint8Array((count || 1) * 4)];
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 3; k++) {
        low[i * 4 + k] = light[i * 6 + k]!;
        high[i * 4 + k] = light[i * 6 + 3 + k]!;
      }
      // The spare byte is the depth, up to 2.55 m.
      if (files.depth) low[i * 4 + 3] = Math.round(files.depth[i]! * 100);
    }
    each("aLow", low, 4, true);
    each("aHigh", high, 4, true);
    geometry.instanceCount = count;
  }
}

/** For things that already lie in the order in which their turn comes. */
export const inOrder = ({ count }: Files): Float32Array =>
  Float32Array.from({ length: count }, (_, i) => i);
