import * as THREE from "three";
import type { HallFile } from "./files";
import { readSteps } from "./steps";

/** Written by art/pack.py. Every entry is [byte offset, number of values]. */
type Span = [at: number, count: number];
type PartName = "room" | "rig" | "floor" | "racks" | "metal" | "plants";
interface Manifest {
  /** Brightest value of each light group. Images hold the cube root of value / scale. */
  light: Record<"cool" | "warm" | "holo", number>;
  parts: Record<PartName, Record<string, Span>>;
}

export interface HallAssets {
  lightScale: THREE.Vector3;
  parts: Record<PartName, THREE.BufferGeometry>;
  textures: Record<
    "tCool" | "tWarm" | "tHolo" | "tTone" | "tRelief" | "tLeaves",
    { value: THREE.Texture }
  >;
}

const UNITS_PER_METRE = 512;

/** How each packed attribute is stored: type, values per vertex, and the shader's name for it. */
const LAYOUT = {
  normal: { type: Int8Array, size: 3, name: "normal", normalized: true },
  light: { type: Uint16Array, size: 2, name: "aLight", normalized: true },
  panel: { type: Int16Array, size: 2, name: "aPanel", normalized: false },
  lit: { type: Uint8Array, size: 3, name: "aLit", normalized: true },
  sprite: { type: Uint8Array, size: 2, name: "aSprite", normalized: true },
  leaf: { type: Uint8Array, size: 2, name: "aLeaf", normalized: true },
} as const;

function readPart(data: ArrayBuffer, spans: Record<string, Span>): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  const units = readSteps(data, spans.position!, 3, Int16Array);
  const metres = Float32Array.from(units, (v) => v / UNITS_PER_METRE);
  geometry.setAttribute("position", new THREE.BufferAttribute(metres, 3));
  geometry.setIndex(new THREE.BufferAttribute(readSteps(data, spans.index!, 1, Uint16Array), 1));
  for (const [key, { type, size, name, normalized }] of Object.entries(LAYOUT)) {
    const span = spans[key];
    if (!span) continue;
    // The GPU wants four-byte steps, so three-byte values are padded.
    const wide = type === Uint16Array || type === Int16Array;
    const packed = wide ? readSteps(data, span, size, type) : new type(data, ...span);
    const width = wide ? size : 4;
    const count = packed.length / size;
    const padded = new type(count * width);
    for (let i = 0; i < count; i++)
      for (let k = 0; k < size; k++) padded[i * width + k] = packed[i * size + k]!;
    const buffer = new THREE.InterleavedBuffer(padded, width);
    geometry.setAttribute(name, new THREE.InterleavedBufferAttribute(buffer, size, 0, normalized));
  }
  return geometry;
}

/** Milliseconds before a file that did not arrive is asked for once more. */
const AGAIN = 600;

declare global {
  interface Window {
    /** Downloads that the page itself has started, by address. See src/layouts/Page.astro. */
    hallFiles?: Record<string, Promise<Response | undefined>>;
  }
}

async function get(url: string, retry = true): Promise<Blob> {
  try {
    const early = window.hallFiles?.[url];
    delete window.hallFiles?.[url];
    const response = (await early) ?? (await fetch(url));
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    return await response.blob();
  } catch (error) {
    if (!retry) throw error;
    await new Promise((done) => setTimeout(done, AGAIN));
    return get(url, false);
  }
}

async function readTexture(url: string, tiles: boolean, grey: boolean): Promise<THREE.Texture> {
  const blob = await get(url);
  const image = await createImageBitmap(blob, {
    imageOrientation: "flipY",
    colorSpaceConversion: "none",
    premultiplyAlpha: "none",
  });
  const texture = new THREE.Texture(image);
  texture.flipY = false;
  // One byte a texel instead of four.
  if (grey) texture.format = THREE.RedFormat;
  if (tiles) texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.anisotropy = tiles ? 8 : 4;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

/** `urlOf` says where each file is. The page asks for the same addresses ahead of time. */
export async function loadHall(urlOf: (file: HallFile) => string): Promise<HallAssets> {
  const image = async (file: HallFile, tiles = false, grey = true) => ({
    value: await readTexture(urlOf(file), tiles, grey),
  });
  const [manifest, data, tCool, tWarm, tHolo, tTone, tRelief, tLeaves] = await Promise.all([
    get(urlOf("manifest")).then(async (b) => JSON.parse(await b.text()) as Manifest),
    get(urlOf("data")).then((b) => b.arrayBuffer()),
    image("tCool"),
    image("tWarm"),
    image("tHolo"),
    image("tTone", true),
    image("tRelief", true, false),
    image("tLeaves"),
  ]);
  const parts = Object.fromEntries(
    Object.entries(manifest.parts).map(([name, spans]) => [name, readPart(data, spans)]),
  ) as HallAssets["parts"];
  const { cool, warm, holo } = manifest.light;
  return {
    lightScale: new THREE.Vector3(cool, warm, holo),
    parts,
    textures: { tCool, tWarm, tHolo, tTone, tRelief, tLeaves },
  };
}
