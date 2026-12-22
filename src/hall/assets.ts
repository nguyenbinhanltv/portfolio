import * as THREE from "three";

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
  const metres = Float32Array.from(
    new Int16Array(data, ...spans.position!),
    (v) => v / UNITS_PER_METRE,
  );
  geometry.setAttribute("position", new THREE.BufferAttribute(metres, 3));
  geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(data, ...spans.index!), 1));
  for (const [key, { type, size, name, normalized }] of Object.entries(LAYOUT)) {
    const span = spans[key];
    if (!span) continue;
    // The GPU wants four-byte steps, so three-byte values are padded.
    const packed = new type(data, ...span);
    const width = type !== Uint16Array && type !== Int16Array ? 4 : size;
    const count = packed.length / size;
    const padded = new type(count * width);
    for (let i = 0; i < count; i++)
      for (let k = 0; k < size; k++) padded[i * width + k] = packed[i * size + k]!;
    const buffer = new THREE.InterleavedBuffer(padded, width);
    geometry.setAttribute(name, new THREE.InterleavedBufferAttribute(buffer, size, 0, normalized));
  }
  return geometry;
}

async function get(url: string): Promise<Response> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response;
}

async function readTexture(url: string, tiles: boolean, grey: boolean): Promise<THREE.Texture> {
  const blob = await (await get(url)).blob();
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

export async function loadHall(folder: string): Promise<HallAssets> {
  const image = async (file: string, tiles = false, grey = true) => ({
    value: await readTexture(`${folder}/${file}.webp`, tiles, grey),
  });
  const [manifest, data, tCool, tWarm, tHolo, tTone, tRelief, tLeaves] = await Promise.all([
    get(`${folder}/hall.json`).then((r) => r.json() as Promise<Manifest>),
    get(`${folder}/hall.bin`).then((r) => r.arrayBuffer()),
    image("light-cool"),
    image("light-warm"),
    image("light-holo"),
    image("concrete-tone", true),
    image("concrete-relief", true, false),
    image("leaves"),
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
