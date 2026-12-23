/**
 * Makes every icon of the site from art/mark.svg: an A that has lost its crossbar and still stands.
 * Run it after the mark has changed, and raise ICONS in src/layouts/Page.astro, because browsers keep
 * an icon for up to a year.
 *
 *   pnpm icons                all files in public
 *   pnpm icons avatar.png     a square of 1024 pixels as well, for profiles elsewhere
 */
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
// Astro brings it along.
const sharp = createRequire(createRequire(import.meta.url).resolve("astro/package.json"))("sharp");

const NIGHT = "#06080a";
/** Where the mark stands in its own drawing. */
const [TOP, FOOT, MIDDLE] = [60, 238, 151];

const mark = (await readFile(join(root, "art/mark.svg"), "utf8")).match(/<path.*(?=<\/svg>)/s)[0];
/** In 16 pixels the bar would only be a shade. This one is thicker and lies flatter. */
const small = mark.replace(/(class="bar".*? d=")[^"]*/, "$1M118 204.5l75-30 13.5 33.5-75 30z");

/** A square picture in which the letter takes up this share of the height. */
function square(paths, share) {
  const side = (FOOT - TOP) / share;
  const [x, y] = [MIDDLE - side / 2, (TOP + FOOT - side) / 2].map((n) => +n.toFixed(2));
  const box = `${x} ${y} ${+side.toFixed(2)} ${+side.toFixed(2)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"><path fill="${NIGHT}" d="M${x} ${y}h${side}v${side}h-${side}z"/>${paths}</svg>`;
}

/** 12 of 16 rows, so that the top and the feet end exactly between two pixels. */
const TAB = 12 / 16;
/** Phones cut corners off, and lay the whole picture under a circle of 80%. */
const HOME = 0.52;
const MASKED = 0.44;

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: 600 })
    .resize(size, size)
    .flatten({ background: NIGHT })
    .png({ compressionLevel: 9, palette: true, colours: 64 })
    .toBuffer();

/** Several PNG files in one, as browsers without SVG icons want it. */
function ico(pictures) {
  const head = Buffer.alloc(6 + 16 * pictures.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(pictures.length, 4);
  let at = head.length;
  pictures.forEach(({ size, data }, i) => {
    const entry = 6 + 16 * i;
    head.writeUInt8(size, entry);
    head.writeUInt8(size, entry + 1);
    head.writeUInt16LE(1, entry + 4);
    head.writeUInt16LE(32, entry + 6);
    head.writeUInt32LE(data.length, entry + 8);
    head.writeUInt32LE(at, entry + 12);
    at += data.length;
  });
  return Buffer.concat([head, ...pictures.map(({ data }) => data)]);
}

const save = async (name, data) => {
  await writeFile(join(root, "public", name), data);
  console.log(`${name}  ${data.length} bytes`);
};
const tab = square(mark, TAB);
await save("favicon.svg", tab);
await save(
  "favicon.ico",
  ico(
    await Promise.all(
      [16, 32, 48].map(async (size) => ({
        size,
        data: await png(size === 16 ? square(small, TAB) : tab, size),
      })),
    ),
  ),
);
await save("icon-96.png", await png(tab, 96));
const home = square(mark, HOME);
await save("apple-touch-icon.png", await png(home, 180));
for (const size of [192, 512]) await save(`icon-${size}.png`, await png(home, size));
await save("icon-maskable-512.png", await png(square(mark, MASKED), 512));
if (process.argv[2]) await writeFile(process.argv[2], await png(home, 1024));
