/** When the code of a project last changed, asked once while the site is built. */
import { type Project, repoOf } from "./project";

/** Milliseconds that a build waits. Without an answer the page says nothing about it. */
const PATIENCE = 5000;
const asked = new Map<string, Promise<Date | undefined>>();

async function ask(repo: string): Promise<Date | undefined> {
  try {
    const url = `https://api.github.com/repos/${repo}/commits?per_page=1`;
    const answer = await fetch(url, { signal: AbortSignal.timeout(PATIENCE) });
    if (!answer.ok) throw new Error(String(answer.status));
    const [last] = (await answer.json()) as { commit: { committer: { date: string } } }[];
    return new Date(last!.commit.committer.date);
  } catch (error) {
    console.warn(`No date for ${repo}: ${(error as Error).message}`);
    return undefined;
  }
}

/** "24 Dec" in the year of the build, "24 Dec 2025" for what is older. */
export function dayOf(date: Date, now = new Date()): string {
  const zone = { timeZone: "Asia/Ho_Chi_Minh" } as const;
  const year = (d: Date) => d.toLocaleDateString("en-GB", { ...zone, year: "numeric" });
  return date.toLocaleDateString("en-GB", {
    ...zone,
    day: "numeric",
    month: "short",
    ...(year(date) === year(now) ? {} : { year: "numeric" }),
  });
}

export async function updated(project: Pick<Project, "links">): Promise<string | undefined> {
  const repo = repoOf(project);
  if (!repo) return undefined;
  if (!asked.has(repo)) asked.set(repo, ask(repo));
  const date = await asked.get(repo);
  return date && dayOf(date);
}
