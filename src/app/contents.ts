/** On phones the lines in the bar are too small to press or to name. The bar opens them as a list. */

const bar = () => document.getElementById("stops");
const button = () => bar()?.querySelector<HTMLButtonElement>(".parts");

function open(wanted: boolean): void {
  bar()?.classList.toggle("open", wanted);
  button()?.setAttribute("aria-expanded", String(wanted));
}
const isOpen = () => !!bar()?.matches(".open");

document.addEventListener("click", ({ target }) => {
  const pressed = (target as Element).closest?.(".parts");
  // A part was chosen, or something beside the list.
  open(!!pressed && !isOpen());
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !isOpen()) return;
  open(false);
  button()?.focus();
});
document.addEventListener("astro:page-load", () => {
  const here = button();
  if (here) here.hidden = false;
});

export {};
