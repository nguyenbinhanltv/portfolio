/** Looks over the Lab before it goes out: links that no longer answer, heavy files, and drafts. */
import { glob, readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const MOST_PICTURE = 200_000;
const MOST_CLIP = 2_000_000;
const kilobytes = (bytes) => `${Math.round(bytes / 1000)} KB`;
const faults = [];
const drafts = [];

async function checkLink(slug, href) {
  try {
    const answer = await fetch(href, { signal: AbortSignal.timeout(15_000) });
    await answer.body?.cancel();
    if (!answer.ok) return faults.push(`${slug}: ${href} answers ${answer.status}`);
    const size = Number(answer.headers.get("content-length"));
    if (/^video\//.test(answer.headers.get("content-type") ?? "") && size > MOST_CLIP)
      faults.push(`${slug}: the clip is ${kilobytes(size)}, over ${kilobytes(MOST_CLIP)}`);
  } catch (error) {
    faults.push(`${slug}: ${href} does not answer (${error.cause?.code ?? error.name})`);
  }
}

/** A small clip beside the words of its project. A larger one is a link, see above. */
async function checkClip(slug, file) {
  const { size } = await stat(`${root}src/content/lab/${slug}/${file}`).catch(() => ({}));
  if (!size) faults.push(`${slug}: there is no ${file}`);
  else if (size > MOST_CLIP)
    faults.push(`${slug}: ${file} is ${kilobytes(size)}, over ${kilobytes(MOST_CLIP)}`);
}

/** The pictures of a page as Astro made them, which is what visitors load. */
async function checkPictures(slug) {
  const page = await readFile(`${root}dist/lab/${slug}/index.html`, "utf8").catch(() => "");
  for (const [, path] of page.matchAll(/(\/_astro\/[^"\s,]+\.(?:webp|avif|jpe?g|png))/g)) {
    const { size } = await stat(`${root}dist${path}`);
    if (size > MOST_PICTURE)
      faults.push(`${slug}: ${path} is ${kilobytes(size)}, over ${kilobytes(MOST_PICTURE)}`);
  }
}

const jobs = [];
let projects = 0;
for await (const path of glob("src/content/lab/*/index.md", { cwd: root })) {
  projects++;
  const slug = path.split("/").at(-2);
  const text = await readFile(root + path, "utf8");
  if (!/^published: true$/m.test(text)) drafts.push(slug);
  // Lines that start with # are notes.
  const links = text.replace(/^\s*#.*$/gm, "").match(/https:\/\/[^\s"'}]+/g) ?? [];
  for (const href of new Set(links)) jobs.push(checkLink(slug, href));
  jobs.push(checkPictures(slug));
  const [, clip] = text.match(/^\s*src: \.\/(\S+\.mp4)$/m) ?? [];
  if (clip) jobs.push(checkClip(slug, clip));
}
await Promise.all(jobs);

if (drafts.length) console.log(`Drafts, not on the site: ${drafts.join(", ")}`);
for (const fault of faults) console.error(fault);
console.log(`${projects} projects, ${faults.length} faults`);
process.exitCode = faults.length ? 1 : 0;
