import * as THREE from "three";
import type { HallFile } from "./files";
import { readColumns, readSteps } from "./steps";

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
  /** Even grey until `dress` has put the pictures in their place. */
  textures: Record<PictureName, { value: THREE.Texture }>;
  /** Waits for the pictures. Each goes through `upload` first. One that never comes stays grey. */
  dress: (upload: (texture: THREE.Texture) => Promise<unknown>) => Promise<void>;
  /** Unpacks the images again, for a GPU that has lost them. */
  revive: () => Promise<void>;
}

type PictureName = "tCool" | "tWarm" | "tHolo" | "tConcrete" | "tLeaves";

const UNITS_PER_METRE = 512;
type Bytes = Int8ArrayConstructor | Uint8ArrayConstructor;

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
    const packed = wide
      ? readSteps(data, span, size, type)
      : readColumns(data, span, size, type as Bytes);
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

/**
 * Unpacked, an image takes up to 9 MB. Once the GPU has its copy, only the file is kept, which is a
 * hundredth of that.
 */
async function unpack(texture: THREE.Texture, file: Blob): Promise<void> {
  const image = await createImageBitmap(file, {
    imageOrientation: "flipY",
    colorSpaceConversion: "none",
    premultiplyAlpha: "none",
  });
  texture.image = image;
  texture.onUpdate = () => image.close();
  texture.needsUpdate = true;
}

async function readTexture(file: Blob, tiles: boolean, grey: boolean): Promise<THREE.Texture> {
  const texture = new THREE.Texture();
  texture.flipY = false;
  // One byte a texel instead of four.
  if (grey) texture.format = THREE.RedFormat;
  if (tiles) texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.anisotropy = tiles ? 8 : 4;
  texture.unpackAlignment = 1;
  await unpack(texture, file);
  return texture;
}

/** One grey dot. In the concrete, half means flat. */
function blank(): THREE.Texture {
  const texture = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Resolves as soon as the shapes are there. The pictures are four times as heavy, and the hall begins
 * as lines, which need none. So they are asked for last, once the shapes and the `code` have arrived.
 * `urlOf` says where each file is. The page asks for the shapes at the same address ahead of time.
 */
export async function loadHall(
  urlOf: (file: HallFile) => string,
  code: Promise<unknown>,
): Promise<HallAssets> {
  const shapes = Promise.all([
    get(urlOf("manifest")).then(async (b) => JSON.parse(await b.text()) as Manifest),
    get(urlOf("data")).then((b) => b.arrayBuffer()),
  ]);
  const first = Promise.all([shapes, code]);
  const files = new Map<THREE.Texture, Blob>();
  const textures = {} as HallAssets["textures"];
  const image = async (name: PictureName, tiles = false, grey = true) => {
    const slot = (textures[name] = { value: blank() });
    try {
      await first;
      const file = await get(urlOf(name));
      const texture = await readTexture(file, tiles, grey);
      files.set(texture, file);
      return { slot, texture };
    } catch (error) {
      console.warn(`${name} did not arrive.`, error);
      return undefined;
    }
  };
  const pictures = [
    image("tCool"),
    image("tWarm"),
    image("tHolo"),
    image("tConcrete", true, false),
    image("tLeaves"),
  ];
  const [manifest, data] = await shapes;
  const parts = Object.fromEntries(
    Object.entries(manifest.parts).map(([name, spans]) => [name, readPart(data, spans)]),
  ) as HallAssets["parts"];
  const { cool, warm, holo } = manifest.light;
  // Whoever builds the hall from this has a lot to do. The page may answer first.
  await new Promise((done) => setTimeout(done));
  return {
    lightScale: new THREE.Vector3(cool, warm, holo),
    parts,
    textures,
    dress: async (upload) => {
      for (const picture of pictures) {
        const arrived = await picture;
        if (!arrived) continue;
        await upload(arrived.texture);
        arrived.slot.value.dispose();
        arrived.slot.value = arrived.texture;
      }
    },
    revive: async () => {
      await Promise.all([...files].map(([texture, file]) => unpack(texture, file)));
    },
  };
}
