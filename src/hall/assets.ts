import * as THREE from "three";
import { awaited } from "./awaited";
import type { HallFile } from "./files";
import { Filing, inOrder, readBoxes, readFiling, type BoxSpans, type FilingSpans } from "./filing";
import { readColumns, readSteps } from "./steps";

/** Written by art/pack.py. Every entry is [byte offset, number of values] in the file of its part. */
export type Span = [at: number, count: number];
type PartName = "room" | "front" | "rig" | "floor" | "racks" | "metal" | "plants" | "props";
type Spare = "front" | "rig" | "plants";
export interface Manifest {
  /** Brightest value of each light group. Images hold the cube root of value / scale. */
  light: Record<"cool" | "warm" | "holo", number>;
  parts: Partial<Record<PartName, Record<string, Span>>>;
  /** What stands on the shelves of an archive. */
  files?: FilingSpans;
  /** What another room has many of. */
  boxes?: BoxSpans;
}

export interface HallAssets {
  lightScale: THREE.Vector3;
  /** The shaft has no entrance and no ring of projectors, and plants only grow in the hall. */
  parts: Record<Exclude<PartName, Spare>, THREE.BufferGeometry> &
    Partial<Record<Spare, THREE.BufferGeometry>>;
  /** What stands on the shelves, if there are any. Empty until `whole`. */
  filing?: Filing;
  /** Those that stay empty until `whole`. */
  late: ReadonlySet<THREE.BufferGeometry>;
  /** Resolves once all shapes are there, or it is clear that the last ones will not come. */
  whole: Promise<void>;
  /** Even grey until `dress` has put the pictures in their place. */
  textures: Record<PictureName, { value: THREE.Texture }>;
  /** Waits for the pictures. Each goes through `upload` first. One that never comes stays grey. */
  dress: (upload: (texture: THREE.Texture) => Promise<unknown>) => Promise<void>;
  /** Unpacks the images again, for a GPU that has lost them. */
  revive: () => Promise<void>;
  /** What the next building can take over. */
  shared: Shared;
  /** Frees the memory of the GPU, once nobody comes back to this building. */
  dispose: () => void;
}

/** The same in every building, so it is loaded once and never freed. */
export interface Shared {
  tConcrete: { value: THREE.Texture };
  files: Map<THREE.Texture, Blob>;
}

type PictureName = "tCool" | "tWarm" | "tHolo" | "tConcrete" | "tLeaves";

/** Over half of all shapes by weight. The hall begins as lines, and these have none. */
const REST: readonly PartName[] = ["front", "metal", "plants", "props"];

const UNITS_PER_METRE = 512;
type Bytes = Int8ArrayConstructor | Uint8ArrayConstructor;

/** How each packed attribute is stored: type, values per vertex, and the shader's name for it. */
const LAYOUT = {
  normal: { type: Int8Array, size: 3, name: "normal", normalized: true },
  light: { type: Uint16Array, size: 2, name: "aLight", normalized: true },
  panel: { type: Int16Array, size: 2, name: "aPanel", normalized: false },
  lit: { type: Uint8Array, size: 3, name: "aLit", normalized: true },
  sprite: { type: Uint8Array, size: 2, name: "aSprite", normalized: true },
  paint: { type: Uint8Array, size: 4, name: "aPaint", normalized: true },
  leaf: { type: Uint8Array, size: 2, name: "aLeaf", normalized: true },
} as const;

function readPart(geometry: THREE.BufferGeometry, data: ArrayBuffer, spans: Record<string, Span>) {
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
  // Whoever has measured it while it was empty has to look again.
  geometry.boundingSphere = null;
}

/** Milliseconds before a file that did not arrive is asked for once more. */
const AGAIN = 600;

declare global {
  interface Window {
    /** Downloads that the page itself has started, by address. See src/layouts/Page.astro. */
    hallFiles?: Record<string, Promise<Response | undefined>>;
    /** What has been asked for during this visit, so that no later page does it once more. */
    hallAsked?: Set<string>;
  }
}

async function get(url: string, retry = true): Promise<Blob> {
  (window.hallAsked ??= new Set()).add(url);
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
 * Resolves as soon as the shapes of the building are there. The hall begins as lines, which need neither
 * plants nor pictures. So those are asked for last, once the building and the `code` have arrived.
 * `urlOf` says where each file is, or that the place has none. The page asks for the shapes at the same address ahead of time.
 * Whoever has a building already passes on what is `shared`.
 */
export async function loadHall(
  urlOf: (file: HallFile) => string | undefined,
  code: Promise<unknown>,
  shared?: Shared,
): Promise<HallAssets> {
  const shapes = Promise.all([
    get(urlOf("manifest")!).then(async (b) => JSON.parse(await b.text()) as Manifest),
    get(urlOf("data")!).then((b) => b.arrayBuffer()),
  ]);
  const first = Promise.all([shapes, code]);
  const last = first.then(() => get(urlOf("rest")!)).then((b) => b.arrayBuffer());
  // Without the shapes nobody ever waits for the rest. Whoever has them hears of it.
  last.catch(() => {});
  const files = new Map<THREE.Texture, Blob>();
  const common = shared?.files ?? new Map<THREE.Texture, Blob>();
  const textures = {} as HallAssets["textures"];
  const image = async (name: PictureName, tiles = false, grey = true, keep = files) => {
    const slot = (textures[name] = { value: blank() });
    const url = urlOf(name);
    if (!url) return undefined;
    try {
      await first;
      const file = await get(url);
      const texture = await readTexture(file, tiles, grey);
      keep.set(texture, file);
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
    ...(shared ? [] : [image("tConcrete", true, false, common)]),
    image("tLeaves"),
  ];
  if (shared) textures.tConcrete = shared.tConcrete;
  const [manifest, data] = await shapes;
  const parts = {} as HallAssets["parts"];
  const read = (file: ArrayBuffer, rest: boolean) => {
    for (const [name, spans] of Object.entries(manifest.parts))
      if (REST.includes(name as PartName) === rest) readPart(parts[name as PartName]!, file, spans);
    if (!rest) return;
    if (manifest.files) filing!.fill(readFiling(file, manifest.files));
    if (manifest.boxes) filing!.fill(readBoxes(file, manifest.boxes), inOrder);
  };
  for (const [name, spans] of Object.entries(manifest.parts))
    parts[name as PartName] = awaited("position", ...(spans.normal ? ["normal"] : []));
  const filing = (manifest.files || manifest.boxes) && new Filing(!!manifest.boxes);
  read(data, false);
  const { cool, warm, holo } = manifest.light;
  // Whoever builds the hall from this has a lot to do. The page may answer first.
  await new Promise((done) => setTimeout(done));
  return {
    lightScale: new THREE.Vector3(cool, warm, holo),
    parts,
    ...(filing && { filing }),
    late: new Set(
      [...REST.map((name) => parts[name]), filing?.geometry].filter((g) => g !== undefined),
    ),
    whole: last.then(
      (file) => read(file, true),
      (error) => console.warn("Plants and railings did not arrive.", error),
    ),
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
      await Promise.all([...files, ...common].map(([texture, file]) => unpack(texture, file)));
    },
    shared: { tConcrete: textures.tConcrete, files: common },
    dispose: () => {
      for (const geometry of Object.values(parts)) geometry.dispose();
      filing?.geometry.dispose();
      for (const [name, { value }] of Object.entries(textures))
        if (name !== "tConcrete") value.dispose();
    },
  };
}
