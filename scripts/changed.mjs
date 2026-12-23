/** When the words of a page last changed, from Git. Search engines only trust dates that are true. */
import { execFileSync } from "node:child_process";

/** @returns {string | undefined} */
function ask(/** @type {string[]} */ ...what) {
  try {
    // Without a history, as in a download of the code, the site goes without dates.
    const [date] = execFileSync("git", ["log", "-1", "--format=%cs", ...what], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).split("\n");
    return date || undefined;
  } catch {
    return undefined;
  }
}

export const changedFiles = (/** @type {string[]} */ ...files) => ask("--", ...files);

/** All systems stand in one file, so this looks only at the lines of one of them. */
export const changedSystem = (/** @type {string} */ slug) =>
  ask("-s", `-L/^const ${slug}: /,/^};/:src/content/systems.ts`);
