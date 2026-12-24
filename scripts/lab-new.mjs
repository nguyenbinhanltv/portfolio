/** Starts a Lab project as a draft: pnpm lab:new <slug> [tool|game|app|experiment] */
import { access, mkdir, writeFile } from "node:fs/promises";

const KINDS = ["tool", "game", "app", "experiment"];
const [slug, kind = "tool"] = process.argv.slice(2);
const fail = (why) => {
  console.error(why);
  process.exit(1);
};
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? ""))
  fail(
    "Usage: pnpm lab:new <slug> [kind]. The slug is its address: small letters, digits, dashes.",
  );
if (!KINDS.includes(kind)) fail(`The kind is one of ${KINDS.join(", ")}.`);

const folder = new URL(`../src/content/lab/${slug}/`, import.meta.url);
const file = new URL("index.md", folder);
if (
  await access(file).then(
    () => true,
    () => false,
  )
)
  fail(`${slug} is already there.`);

const title = slug.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
await mkdir(folder, { recursive: true });
await writeFile(
  file,
  `---
title: ${JSON.stringify(title)}
# One or two words. They stand beside the title in the list.
tag: Side project
kind: ${kind}
from: ${new Date().getFullYear()}
summary: What it is and who it is for, in one sentence of at most 25 words.
role: Solo project
# live, building or archived
status: building
built: [TypeScript]
# own, team or reuse. The last two also need a line that says "credit: ...".
rights: own
# It stays off the site until this says true.
published: false

# links:
#   - { label: Source, href: "https://..." }

# Up to four steps give it a page of its own. Without them it opens in the list.
# steps:
#   - name: At most six words
#     text: At most 35 words.
#     # Up to two things that a reader can check: a test, a measurement, the code.
#     proof:
#       - { text: "The test: ...", href: "https://..." }
---
`,
);
console.log(
  `Wrote src/content/lab/${slug}/index.md. Every field is explained in src/content/project.ts.`,
);
