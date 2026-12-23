/**
 * Reads 16-bit numbers that art/pack.py stored as steps from the row before. Neighbours in the room
 * are close to each other, so the steps are small and the file is half as big over the wire.
 */
export function readSteps(
  data: ArrayBuffer,
  [at, count]: readonly [at: number, count: number],
  size: number,
  type: Int16ArrayConstructor | Uint16ArrayConstructor,
): Int16Array | Uint16Array {
  const out = new type(count);
  const rows = count / size;
  for (let k = 0; k < size; k++) {
    // Each column on its own: all low bytes, then all high bytes.
    const low = new Uint8Array(data, at + 2 * k * rows, rows);
    const high = new Uint8Array(data, at + (2 * k + 1) * rows, rows);
    let value = 0;
    for (let i = 0; i < rows; i++) {
      const step = low[i]! | (high[i]! << 8);
      // 0, 1, 2, 3 stand for 0, -1, 1, -2. The array keeps the lowest 16 bits.
      value += (step >>> 1) ^ -(step & 1);
      out[i * size + k] = value;
    }
  }
  return out;
}

/** Reads bytes that art/pack.py stored column by column, back into rows. */
export function readColumns(
  data: ArrayBuffer,
  [at, count]: readonly [at: number, count: number],
  size: number,
  type: Int8ArrayConstructor | Uint8ArrayConstructor,
): Int8Array | Uint8Array {
  const columns = new type(data, at, count);
  const out = new type(count);
  const rows = count / size;
  for (let k = 0; k < size; k++)
    for (let i = 0; i < rows; i++) out[i * size + k] = columns[k * rows + i]!;
  return out;
}
