/** Follows one piece of work through the system of a page: a sentence for every part, and the hall lights the way. */

const HASH = "#follow";

const byName = <E extends HTMLElement = HTMLElement>(q: string, within: ParentNode = document) =>
  within.querySelector<E>(q);
const stages = (top: HTMLElement) => [...top.querySelectorAll<HTMLElement>(".trail li")];
/** The section, while something is followed in it. */
const open = () => byName(".work.following");

/** The names stand in the hall and in the diagram. */
const labels = document.getElementById("labels")!;
function mark(parts: string[]): void {
  for (const name of labels.querySelectorAll<HTMLElement>("[data-id]"))
    name.toggleAttribute("data-here", parts.includes(name.dataset.id!));
}

function show(top: HTMLElement, at: number): void {
  const all = stages(top);
  all.forEach((stage, i) => stage.classList.toggle("on", i === at));
  const { way, parts } = all[at]!.dataset;
  const next = all[at + 1]?.dataset.name;
  top.dataset.at = String(at);
  // Everything that it has come through stays lit.
  const been = all.slice(0, at + 1).flatMap(({ dataset }) => dataset.way!.split(" "));
  top.dataset.focus = [...new Set(been)].join(" ");
  top.dataset.way = way;
  const trail = byName(".trail", top)!;
  trail.classList.toggle("last", at === all.length - 1);
  byName<HTMLButtonElement>("[data-go='-1']", trail)!.disabled = at === 0;
  if (next) byName(".to", trail)!.textContent = `: ${next}`;
  byName("[role=status]", trail)!.textContent = all[at]!.textContent!.replace(/\s+/g, " ");
  top.dispatchEvent(new Event("stand", { bubbles: true }));
  mark(parts!.split(" "));
}

function start(top = byName(".work:has(.trail)")): void {
  if (!top) return;
  // A sentence about a tool lights other parts, and is over now.
  byName('.tools [aria-pressed="true"]', top)?.click();
  // The title stays where it is, and nothing below the section moves.
  const words = byName(":scope > div", top)!;
  words.style.minHeight = `${words.offsetHeight}px`;
  top.classList.add("following");
  top.scrollIntoView({ block: "start", behavior: "instant" });
  show(top, 0);
  byName("[data-go='1']", top)!.focus({ preventScroll: true });
  history.replaceState(history.state, "", HASH);
}

function end(top: HTMLElement): void {
  const held = top.contains(document.activeElement);
  top.classList.remove("following");
  byName(":scope > div", top)!.style.minHeight = "";
  top.dataset.focus = "";
  delete top.dataset.way;
  top.dispatchEvent(new Event("stand", { bubbles: true }));
  mark([]);
  if (location.hash === HASH)
    history.replaceState(history.state, "", location.pathname + location.search);
  if (held) byName("[data-follow]", top)!.focus({ preventScroll: true });
}

/** The names are new after another system stood there, like that of the next project at the end of the page. */
new MutationObserver(() => {
  const now = document.body.matches(".drilling") && byName(".work.following .trail .on");
  if (now) mark(now.dataset.parts!.split(" "));
}).observe(labels, { childList: true });

document.addEventListener("click", (e) => {
  const button = (e.target as Element).closest<HTMLElement>("[data-follow], .trail [data-go]");
  const top = button?.closest<HTMLElement>(".work");
  if (!top) return;
  const step = Number(button!.dataset.go);
  if ("follow" in button!.dataset) return start(top);
  if (step === 0) return end(top);
  show(top, Number(top.dataset.at) + step);
  // The button that was pressed may be gone, or may do nothing now.
  if (!button!.checkVisibility() || (button as HTMLButtonElement).disabled)
    [...top.querySelectorAll<HTMLElement>(".trail .main")]
      .find((b) => b.checkVisibility())!
      .focus();
});
document.addEventListener("keydown", (e) => {
  const top = e.key === "Escape" && !document.querySelector("dialog[open]") && open();
  if (top) end(top);
});
// The search leads here too, also from this page.
addEventListener("hashchange", () => {
  if (location.hash === HASH && !open()) start();
});
document.addEventListener("astro:page-load", () => {
  if (location.hash === HASH) start();
});

export {};
