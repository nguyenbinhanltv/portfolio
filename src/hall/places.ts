/** Nothing that dots are made of reaches further from the middle of the hall, in metres. */
export const REACH = 8;
const MOST = 32767;

/**
 * Places are kept in 16 bits for each direction. That is exact to a quarter of a millimetre, finer than
 * any pixel, and with half a million places it takes a third less memory. Four numbers for every dot,
 * because graphics cards read them that way: the last one is empty.
 */
export const pack = (metres: number): number => Math.round((metres / REACH) * MOST);
export const unpack = (step: number): number => (step / MOST) * REACH;

export function packed(xyz: Float32Array): Int16Array<ArrayBuffer> {
  const count = xyz.length / 3;
  const out = new Int16Array(count * 4);
  for (let i = 0; i < count; i++)
    for (let k = 0; k < 3; k++) out[i * 4 + k] = pack(xyz[i * 3 + k]!);
  return out;
}
