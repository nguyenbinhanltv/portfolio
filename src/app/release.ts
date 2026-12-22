type Page = Pick<ParentNode, "querySelectorAll">;

const scriptsOf = (page: Page) =>
  [...page.querySelectorAll("script[type=module][src]")].map((s) => s.getAttribute("src"));

/**
 * Whether this page comes from a newer release than the one that is running: the build puts a hash of
 * the content into the name of every script. Its scripts would start a second hall on the same canvas,
 * next to the first one.
 */
export function isNewer(next: Page, running: Page): boolean {
  const known = new Set(scriptsOf(running));
  return scriptsOf(next).some((src) => !known.has(src));
}
