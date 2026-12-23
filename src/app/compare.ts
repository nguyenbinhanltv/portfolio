/** The page that sets two projects side by side. Every project is in the table, and two are shown. */
import { inBoth, listed, type Pair, pick, readPair, writePair } from "./pair";

/** Long enough that a pointer on its way across does not change the hall. */
const SETTLE = 120;
/** With less motion the hall changes in the dark. */
const DARK = 160;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

let read: (() => void) | undefined;

function setUp(section: HTMLElement): void {
  const table = section.querySelector("table")!;
  const picks = [...table.querySelectorAll("select")] as [HTMLSelectElement, HTMLSelectElement];
  const both = section.querySelector<HTMLElement>("[role=status] b")!;
  const known = [...picks[0].options].map(({ value }) => value);
  /** As the pages of the projects list them. */
  const lists = [...table.querySelectorAll<HTMLElement>(".built")].map((list) => ({
    list,
    of: list.closest("td")!.dataset.of!,
    tools: [...list.querySelectorAll<HTMLElement>("li")],
  }));
  const namesOf = (slug: string) =>
    lists.find(({ of }) => of === slug)!.tools.map((li) => li.dataset.tool!);
  let pair: Pair = [picks[0].value, picks[1].value];
  let timer = 0;

  /** The project that stands in the hall. Its name is underlined. */
  const stand = (slug: string, wait = 0) => {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (!section.isConnected) return;
      picks.forEach((p) => p.closest("th")!.classList.toggle("on", p.value === slug));
      if (section.dataset.system === slug) return;
      section.dataset.system = slug;
      const show = () => section.dispatchEvent(new Event("stand", { bubbles: true }));
      if (!calm.matches) return show();
      document
        .getElementById("stage")!
        .animate({ opacity: [1, 0, 0, 1] }, { duration: DARK * 3, easing: "ease" });
      window.setTimeout(show, DARK);
    }, wait);
  };

  const put = (next: Pair, seen: string) => {
    pair = next;
    picks.forEach((p, i) => (p.value = pair[i as 0 | 1]));
    const shared = inBoth(namesOf(pair[0]), namesOf(pair[1]));
    for (const row of table.rows) {
      const cells = [...row.cells].filter((c) => c.dataset.of);
      for (const cell of cells) cell.hidden = !pair.includes(cell.dataset.of!);
      // In the order of the names above them, also for those who hear the table.
      for (const slug of pair) {
        const cell = cells.find((c) => c.dataset.of === slug);
        if (cell) row.append(cell);
      }
    }
    for (const { list, tools } of lists) {
      for (const li of tools) li.classList.toggle("both", shared.includes(li.dataset.tool!));
      const own = tools.filter((li) => !li.matches(".both"));
      const same = shared.flatMap((name) => tools.filter((li) => li.dataset.tool === name));
      list.append(...same, ...own);
    }
    both.textContent = listed(shared);
    stand(seen);
  };

  picks.forEach((p, i) => {
    p.disabled = false;
    p.addEventListener("change", () => {
      put(pick(pair, i as 0 | 1, p.value), p.value);
      // The router keeps its own notes in the state.
      history.replaceState(history.state, "", writePair(pair));
    });
  });
  const columnOf = (e: Event) => {
    const cell = (e.target as Element).closest<HTMLElement>("td, thead th");
    return cell?.dataset.of ?? cell?.querySelector("select")?.value;
  };
  table.addEventListener("pointerover", (e) => {
    const slug = columnOf(e);
    if (slug && e.pointerType !== "touch") stand(slug, SETTLE);
  });
  table.addEventListener("focusin", (e) => {
    const slug = columnOf(e);
    if (slug) stand(slug, SETTLE);
  });
  read = () => {
    const next = readPair(location.hash, known, pair);
    put(next, next[0]);
  };
  read();
}

document.addEventListener("astro:page-load", () => {
  read = undefined;
  const section = document.querySelector<HTMLElement>("main > .compare");
  if (section) setUp(section);
});
addEventListener("hashchange", () => read?.());
