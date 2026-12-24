/** The tools over the list of the work: a press shows which projects use one, and what for. */
import type { Use } from "../content/stack";
import { lit, said, toolIn } from "./used";

/** With less motion the hall changes in the dark. */
const DARK = 160;

function setUp(section: HTMLElement, bar: HTMLElement): () => void {
  const buttons = [...bar.querySelectorAll<HTMLButtonElement>("button[data-by]")];
  const more = bar.querySelector<HTMLButtonElement>(".more")!;
  const status = section.querySelector<HTMLElement>("#used")!;
  const clear = section.querySelector<HTMLButtonElement>("#clear")!;
  const list = section.querySelector(".rows")!;
  const usual = status.textContent!;
  const rows = [...list.querySelectorAll<HTMLElement>("li[data-system]")].map((row) => {
    const text = row.querySelector("p")!;
    const link = row.querySelector("a")!;
    return { row, text, link, brief: text.textContent!, href: link.href };
  });
  const pressed = () => buttons.find((b) => b.getAttribute("aria-pressed") === "true");

  const open = (all: boolean) => {
    bar.classList.toggle("all", all);
    more.setAttribute("aria-expanded", String(all));
    more.textContent = all ? "Less" : more.dataset.more!;
  };
  const choose = (button: HTMLButtonElement | undefined) => {
    for (const b of buttons) b.setAttribute("aria-pressed", String(b === button));
    if (button?.matches(".rare")) open(true);
    const by = JSON.parse(button?.dataset.by ?? "{}") as Record<string, Use>;
    for (const { row, text, link, brief, href } of rows) {
      const use = by[row.dataset.system!];
      row.classList.toggle("off", !!button && !use);
      row.dataset.focus = use?.[0] ?? "";
      link.href = use ? `${href}#tool=${button!.dataset.id}` : href;
      text.replaceChildren(...(use ? lit(use[1], use[2]) : [brief]));
    }
    status.textContent = button
      ? said(button.dataset.name!, Object.keys(by).length, rows.length)
      : usual;
    clear.hidden = !button;
    button?.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
    // Those that use it come first, right below what was pressed.
    const uses = rows.filter(({ row }) => !row.matches(".off"));
    const others = rows.filter((r) => !uses.includes(r));
    list.append(...[...uses, ...others].map(({ row }) => row));
    // The first of them stands in the hall, with the parts that do in the light.
    const first = uses[0]!.row;
    for (const { row } of rows) row.classList.toggle("on", row === first);
    const other = section.dataset.system !== first.dataset.system;
    Object.assign(section.dataset, first.dataset);
    const show = () => {
      if (section.isConnected) section.dispatchEvent(new Event("stand", { bubbles: true }));
    };
    if (!other || !matchMedia("(prefers-reduced-motion: reduce)").matches) return show();
    document
      .getElementById("stage")!
      .animate({ opacity: [1, 0, 0, 1] }, { duration: DARK * 3, easing: "ease" });
    setTimeout(show, DARK);
  };
  const press = (next: HTMLButtonElement | undefined) => {
    choose(next);
    // The router keeps its own notes in the state.
    const address = next ? `#tool=${next.dataset.id}` : location.pathname + location.search;
    history.replaceState(history.state, "", address);
  };

  more.addEventListener("click", () => open(!bar.matches(".all")));
  for (const button of buttons)
    button.addEventListener("click", () => press(button === pressed() ? undefined : button));
  clear.addEventListener("click", () => {
    const last = pressed();
    press(undefined);
    // The button is gone, so the keyboard goes on where it came from.
    last?.focus({ preventScroll: true });
  });
  const read = () => {
    const id = toolIn(location.hash);
    const asked = buttons.find((b) => b.dataset.id === id);
    if (asked !== pressed()) choose(asked);
  };
  read();
  return read;
}

let read: (() => void) | undefined;
document.addEventListener("astro:page-load", () => {
  const bar = document.querySelector<HTMLElement>(".stack");
  read = bar ? setUp(bar.closest("section")!, bar) : undefined;
});
addEventListener("hashchange", () => read?.());
