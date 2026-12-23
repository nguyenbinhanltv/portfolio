/** Which of these pages, or pages below them, are among the addresses. The first page has all others below it. */
export function visited(urls: readonly string[], pages: readonly string[]): boolean[] {
  const paths = urls.map((url) => new URL(url).pathname);
  const [first] = [...pages].sort((a, b) => a.length - b.length);
  return pages.map((page) =>
    paths.some((path) => (page === first ? path === page : path.startsWith(page))),
  );
}
