/** The lines on a project page: one for each part of it, and the one that is being read stands out. */

let watcher: IntersectionObserver | undefined;

function mark(links: readonly HTMLElement[], at: number): void {
  links.forEach((link, i) => {
    link.classList.toggle("past", i < at);
    if (i === at) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
  });
}

document.addEventListener("astro:page-load", () => {
  watcher?.disconnect();
  const links = [...document.querySelectorAll<HTMLAnchorElement>("#stops li a")];
  if (links.length === 0) return;
  watcher = new IntersectionObserver(
    (entries) => {
      const read = entries.find((e) => e.isIntersecting)?.target;
      if (!read) return;
      const at = links.findIndex(({ hash }) => hash === `#${read.id}`);
      // Below the last part, all of them have been read.
      mark(links, at < 0 ? links.length : at);
      document.getElementById("stops")?.classList.toggle("done", at < 0);
    },
    // The middle of the screen decides, as it does for the hall.
    { rootMargin: "-50% 0px -50% 0px" },
  );
  for (const section of document.querySelectorAll("main > section")) watcher.observe(section);
});
