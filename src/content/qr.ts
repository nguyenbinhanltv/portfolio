/**
 * A QR code for one short address, at most 42 letters. Up to that size all bytes are one block, which keeps
 * this small. A scanner can still read it with about one byte in seven damaged. The rules are those of
 * ISO/IEC 18004, with error correction M.
 */

/** For the versions 1, 2 and 3: bytes that carry the message, and bytes that repair it. */
const SIZES = [
  [16, 10],
  [28, 16],
  [44, 26],
] as const;
/** The version and the length of the message take less than two bytes, and an end mark the rest of them. */
const HEAD = 2;

/** Powers of 2 in the field of 256 numbers that the code counts in, and back. */
const POWER: number[] = [];
const LOG: number[] = [];
for (let i = 0, n = 1; i < 255; i++) {
  POWER[i] = n;
  LOG[n] = i;
  n = n & 128 ? (n << 1) ^ 0x11d : n << 1;
}
const times = (a: number, b: number) => (a && b ? POWER[(LOG[a]! + LOG[b]!) % 255]! : 0);

/** The bytes that a scanner repairs the others with. */
export function repair(data: readonly number[], count: number): number[] {
  let poly = [1];
  for (let i = 0; i < count; i++)
    poly = [...poly, 0].map((n, k) => n ^ times(k ? poly[k - 1]! : 0, POWER[i]!));
  const rest = [...data, ...Array<number>(count).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const lead = rest[i]!;
    poly.forEach((n, k) => (rest[i + k]! ^= times(n, lead)));
  }
  return rest.slice(data.length);
}

const MASKS: ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0,
  (_, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

/** How hard a picture is to read: long runs, blocks, shapes like a corner, and too much of one colour. */
function burden(rows: boolean[][]): number {
  const columns = rows.map((_, x) => rows.map((row) => row[x]!));
  let sum = 0;
  for (const line of [...rows, ...columns]) {
    const text = line.map(Number).join("");
    for (const [run] of text.matchAll(/0{5,}|1{5,}/g)) sum += run.length - 2;
    for (const shape of ["10111010000", "00001011101"])
      for (let at = text.indexOf(shape); at >= 0; at = text.indexOf(shape, at + 1)) sum += 40;
  }
  for (let y = 1; y < rows.length; y++)
    for (let x = 1; x < rows.length; x++) {
      const dark = rows[y]![x];
      if ([rows[y - 1]![x], rows[y]![x - 1], rows[y - 1]![x - 1]].every((m) => m === dark))
        sum += 3;
    }
  const share = rows.flat().filter(Boolean).length / rows.length ** 2;
  return sum + Math.floor(Math.abs(share * 100 - 50) / 5) * 10;
}

/** Rows of modules, dark ones are true. Without the quiet edge of four modules that it needs around it. */
export function qr(text: string): boolean[][] {
  const bytes = [...new TextEncoder().encode(text)];
  const version = SIZES.findIndex(([room]) => bytes.length + HEAD <= room) + 1;
  if (!version) throw new Error(`${text} is too long for this code`);
  const [room, spare] = SIZES[version - 1]!;

  const digits = [
    4,
    bytes.length >> 4,
    bytes.length & 15,
    ...bytes.flatMap((b) => [b >> 4, b & 15]),
    0,
  ];
  const data = Array.from(
    { length: digits.length / 2 },
    (_, i) => digits[2 * i]! * 16 + digits[2 * i + 1]!,
  );
  for (let i = 0; data.length < room; i++) data.push(i % 2 ? 0x11 : 0xec);
  const bits = [...data, ...repair(data, spare)].flatMap((b) =>
    Array.from({ length: 8 }, (_, i) => !!((b >> (7 - i)) & 1)),
  );

  const size = 17 + 4 * version;
  const fixed = Array.from({ length: size }, () =>
    Array<boolean | undefined>(size).fill(undefined),
  );
  /** Squares inside each other, around a middle. */
  const eye = (cx: number, cy: number, reach: number, light: number[]) => {
    for (let y = cy - reach; y <= cy + reach; y++)
      for (let x = cx - reach; x <= cx + reach; x++)
        if (fixed[y] && x >= 0 && x < size)
          fixed[y]![x] = !light.includes(Math.max(Math.abs(x - cx), Math.abs(y - cy)));
  };
  for (const [x, y] of [
    [3, 3],
    [size - 4, 3],
    [3, size - 4],
  ] as const)
    eye(x, y, 4, [2, 4]);
  if (version > 1) eye(size - 7, size - 7, 2, [1]);
  for (let i = 8; i < size - 8; i++) fixed[6]![i] = fixed[i]![6] = i % 2 === 0;

  /** Which repair and which mask were used, twice, around the corners. */
  const label = (mask: number, rows: (boolean | undefined)[][]) => {
    let rest = mask << 10;
    for (let i = 14; i >= 10; i--) if ((rest >> i) & 1) rest ^= 0x537 << (i - 10);
    const code = ((mask << 10) | rest) ^ 0x5412;
    for (let i = 0; i < 15; i++) {
      const dark = !!((code >> i) & 1);
      rows[i < 6 ? i : i < 8 ? i + 1 : size - 15 + i]![8] = dark;
      rows[8]![i < 8 ? size - 1 - i : i < 9 ? 7 : 14 - i] = dark;
    }
    rows[size - 8]![8] = true;
  };
  label(0, fixed);

  const pictures = MASKS.map((flips, mask) => {
    const rows = fixed.map((row) => [...row]);
    let at = 0;
    // Two columns at a time from the right, up and down in turns. The column of the ruler is left out.
    for (let right = size - 1, up = true; right > 0; right -= 2, up = !up) {
      if (right === 6) right--;
      for (let i = 0; i < size; i++) {
        const y = up ? size - 1 - i : i;
        for (const x of [right, right - 1])
          if (rows[y]![x] === undefined) rows[y]![x] = (bits[at++] ?? false) !== flips(x, y);
      }
    }
    label(mask, rows);
    return rows as boolean[][];
  });
  const burdens = pictures.map(burden);
  return pictures[burdens.indexOf(Math.min(...burdens))]!;
}

/** The dark modules as one path, a line for each run of them. */
export const pathOf = (rows: boolean[][]): string =>
  rows
    .flatMap((row, y) =>
      [...row.map(Number).join("").matchAll(/1+/g)].map(
        ({ index, 0: run }) => `M${index} ${y}h${run.length}v1h-${run.length}z`,
      ),
    )
    .join("");
