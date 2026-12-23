import { expect, it } from "vitest";
import { readColumns, readSteps } from "./steps";

/** What steps() in art/pack.py does. */
function steps(values: number[], size: number): ArrayBuffer {
  const bytes: number[] = [];
  for (let k = 0; k < size; k++) {
    const column = values.filter((_, i) => i % size === k);
    const codes = column.map((v, i) => {
      const d = ((v - (i ? column[i - 1]! : 0)) << 16) >> 16;
      return ((d << 1) ^ (d >> 15)) & 0xffff;
    });
    bytes.push(...codes.map((c) => c & 255), ...codes.map((c) => c >> 8));
  }
  return new Uint8Array([0, 0, 0, 0, ...bytes]).buffer;
}

it("gives back signed numbers in columns", () => {
  const values = [5, -300, 32767, 4, -301, -32768, 4, 900, 0];
  expect([...readSteps(steps(values, 3), [4, 9], 3, Int16Array)]).toEqual(values);
});

it("gives back unsigned numbers from end to end", () => {
  const values = [0, 65535, 1, 40000, 39999, 256];
  expect([...readSteps(steps(values, 1), [4, 6], 1, Uint16Array)]).toEqual(values);
});

it("puts small numbers that were stored by column back into rows", () => {
  const columns = new Int8Array([0, 0, 0, 0, 1, 4, -2, 5, 3, -6]).buffer;
  expect([...readColumns(columns, [4, 6], 3, Int8Array)]).toEqual([1, -2, 3, 4, 5, -6]);
});
