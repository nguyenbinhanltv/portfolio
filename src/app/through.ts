/**
 * The way on, in the bar of a page with parts: to the next part while there is one, and from the last one to
 * the next page. Without scripts it leads to the next page from everywhere.
 */
function lead(): void {
  const bar = document.getElementById("stops");
  const way = bar?.querySelector<HTMLAnchorElement>("[data-out]");
  if (!bar || !way) return;
  const lines = [...bar.querySelectorAll<HTMLAnchorElement>("li a")];
  const at = lines.findIndex((a) => a.hasAttribute("aria-current"));
  const next = lines[at + 1];
  if (at >= 0) {
    const count = `${at + 1} of ${lines.length}`;
    const parts = bar.querySelector(".parts")!;
    parts.querySelector("span")!.textContent = count;
    parts.ariaLabel = `All parts, now ${count}: ${lines[at]!.ariaLabel}`;
  }
  const part = next && !bar.matches(".done") ? next : undefined;
  const { out, title, word } = way.dataset as Record<string, string>;
  way.setAttribute("href", part ? part.hash : out!);
  way.hidden = false;
  way.classList.toggle("down", !!part);
  way.querySelector(".word")!.textContent = part ? "Next" : word!;
  const name = part?.ariaLabel ?? title;
  way.querySelector(".title")!.textContent = `: ${name}`;
  way.ariaLabel = `${part ? "Next" : word}: ${name}`;
}

/** The lines know which part is being read, see stops.ts. */
const reading = new MutationObserver(lead);
document.addEventListener("astro:page-load", () => {
  reading.disconnect();
  const bar = document.getElementById("stops");
  if (!bar) return;
  reading.observe(bar, { subtree: true, attributeFilter: ["aria-current", "class"] });
  lead();
});

export {};
