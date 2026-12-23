/**
 * Astro asks for a page as soon as its link is on the screen, or the pointer rests on it, and only once.
 * The server wants every page checked again before it is used, so the click would wait for one more trip
 * to it, for the same page. A page that came a few minutes ago is opened as it is. If the site was updated
 * since then, it still belongs to the scripts that are running.
 */
const FRESH_MS = 10 * 60_000;
const PATIENCE_MS = 1500;

/** Whether one of these downloads ended a short while ago. */
export const isFresh = (
  downloads: readonly Pick<PerformanceResourceTiming, "entryType" | "responseEnd">[],
  now: number,
) =>
  downloads.some(
    ({ entryType, responseEnd }) =>
      entryType === "resource" && responseEnd > 0 && now - responseEnd < FRESH_MS,
  );

/** The page may still be on its way. Waits for it, but not longer than asking again would take. */
async function arrival(address: string): Promise<void> {
  const links = document.head.querySelectorAll<HTMLLinkElement>("link[rel=prefetch]");
  const link = [...links].find(({ href }) => href === address);
  if (!link) return;
  await new Promise((done) => {
    link.addEventListener("load", done);
    link.addEventListener("error", done);
    setTimeout(done, PATIENCE_MS);
  });
}

const sheetsOf = (page: Document) =>
  [...page.querySelectorAll('link[rel="stylesheet"]')].map((link) => link.getAttribute("href"));

/** The page, if it was asked for a short while ago and can take the place of this one without anything else. */
export async function openAhead(to: URL): Promise<Document | undefined> {
  const address = to.origin + to.pathname + to.search;
  const downloads = () => performance.getEntriesByName(address) as PerformanceResourceTiming[];
  if (downloads().length === 0) await arrival(address);
  if (!isFresh(downloads(), performance.now())) return undefined;
  try {
    const answer = await fetch(address, { cache: "force-cache" });
    if (!answer.ok || answer.redirected) return undefined;
    const page = new DOMParser().parseFromString(await answer.text(), "text/html");
    // Markup for visitors without scripts would show up as text.
    page.querySelectorAll("noscript").forEach((part) => part.remove());
    const known = new Set(sheetsOf(document));
    const complete = sheetsOf(page).every((sheet) => known.has(sheet));
    return complete && page.querySelector("[name=astro-view-transitions-enabled]")
      ? page
      : undefined;
  } catch {
    return undefined;
  }
}
