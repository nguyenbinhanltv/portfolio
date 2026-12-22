import { pack } from "./places";
import * as THREE from "three";
import type { NodeKind, SystemDef, SystemNode } from "../content/types";
import type { Random } from "./random";

/** The screens a system is laid out for: desktops, phones upright, and phones on their side. */
export type Layout = "wide" | "tall" | "side";

export function layoutFor(width: number, height: number): Layout {
  if (width / height < 0.85) return "tall";
  // No phone on its side is taller than this, and hardly any desktop window is this short.
  return height < 480 ? "side" : "wide";
}

/** Where a node hangs in the hall, in metres. Upright phones run the flow top to bottom. */
export function placeNode({ at: [x, y, z] }: SystemNode, layout: Layout): THREE.Vector3 {
  if (layout === "tall") return new THREE.Vector3(y * 2.35, 3.6 - x * 1.95, z * 0.8);
  // Labels keep their size on a small screen, so the rows stand further apart and nearly flat.
  if (layout === "side") return new THREE.Vector3(x * 2.5, 3.35 - y * 2.5, z * 0.5);
  return new THREE.Vector3(x * 2.7, 3.35 - y * 1.95, z * 1.7);
}

const TAU = Math.PI * 2;
/** One of n evenly spaced values from -0.5 to 0.5. */
const slot = (r: Random, n: number) => Math.floor(r() * n) / (n - 1) - 0.5;
const spread = (r: Random) => r() - 0.5;

const SHAPES: Record<NodeKind, (r: Random) => [number, number, number]> = {
  /** A box, drawn a little heavier along its edges. */
  service(r) {
    const across = () => spread(r) * 0.92;
    const edge = () => (r() < 0.5 ? -0.46 : 0.46);
    const p = r() < 0.16 ? [edge(), edge(), across()] : [edge(), across(), across()];
    const turn = Math.floor(r() * 3);
    return [p[turn]!, p[(turn + 1) % 3]!, p[(turn + 2) % 3]!];
  },
  /** Stacked discs. */
  store(r) {
    const a = r() * TAU;
    if (r() < 0.62) {
      const radius = r() < 0.6 ? 0.5 : Math.sqrt(r()) * 0.5;
      return [Math.cos(a) * radius, slot(r, 4) * 0.92, Math.sin(a) * radius];
    }
    return [Math.cos(a) * 0.5, spread(r) * 0.92, Math.sin(a) * 0.5];
  },
  /** A row of rings, lying down. */
  queue(r) {
    const a = r() * TAU;
    const along = (r() < 0.7 ? slot(r, 7) : spread(r)) * 1.5;
    return [along, Math.cos(a) * 0.27, Math.sin(a) * 0.27];
  },
  /** A screen with lines of text. */
  client(r) {
    const z = spread(r) * 0.04;
    if (r() < 0.42) {
      return r() < 0.5
        ? [r() < 0.5 ? -0.4 : 0.4, spread(r) * 1.05, z]
        : [spread(r) * 0.8, r() < 0.5 ? -0.525 : 0.525, z];
    }
    return [spread(r) * 0.64, r() < 0.75 ? slot(r, 7) * 0.8 : spread(r) * 1.05, z];
  },
  /** Three cabinets. */
  device(r) {
    const column = Math.floor(r() * 3) - 1;
    const y = r() < 0.5 ? slot(r, 6) : spread(r);
    return [column * 0.36 + spread(r) * 0.26, y, r() < 0.5 ? 0.14 : -0.14];
  },
  /** Three crossed rings: something we do not run. */
  external(r) {
    const a = r() * TAU;
    const c = Math.cos(a) * 0.48;
    const s = Math.sin(a) * 0.48;
    const rings: [number, number, number][] = [
      [c, s, 0],
      [0, c, s],
      [c, 0, s],
    ];
    return rings[Math.floor(r() * 3)]!;
  },
};

/** Every shape stands a little turned, so boxes show two sides. */
export const NODE_TURN = 0.5;
const TURN_COS = Math.cos(NODE_TURN);
const TURN_SIN = Math.sin(NODE_TURN);
/** Heights before scaling. External services show no level, because we cannot see inside them. */
export const HEIGHT: Record<NodeKind, number> = {
  service: 0.92,
  store: 0.92,
  queue: 0.54,
  client: 1.05,
  device: 1,
  external: 0,
};
const SCALE: Record<Layout, number> = { wide: 1.22, tall: 0.9, side: 0.95 };
export const nodeScale = (layout: Layout) => SCALE[layout];

/** Fills `position` with packed places, see places.ts. Dot i belongs to node i % n, so that all have the same share. */
export function sampleSystem(
  def: SystemDef,
  layout: Layout,
  random: Random,
  position: Int16Array,
): void {
  const centres = def.nodes.map((n) => placeNode(n, layout));
  const scale = nodeScale(layout);
  const shapes = def.nodes.map((n) => SHAPES[n.kind]);
  // Plain numbers: this runs for every dot while the reader scrolls from one system to the next.
  for (let i = 0; i < position.length / 4; i++) {
    const k = i % shapes.length;
    const [x, y, z] = shapes[k]!(random);
    const c = centres[k]!;
    position[i * 4] = pack(c.x + (x * TURN_COS + z * TURN_SIN) * scale);
    position[i * 4 + 1] = pack(c.y + y * scale);
    position[i * 4 + 2] = pack(c.z + (z * TURN_COS - x * TURN_SIN) * scale);
  }
}
