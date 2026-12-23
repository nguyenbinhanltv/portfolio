/** The buttons on the page of a project that break a part of it: the drill, one in each step, and the table. */
const tell = document.querySelector<HTMLButtonElement>("#tell button")!;
/** That button knows whether something is down, and brings it back. */
const isDown = () => tell.textContent!.startsWith("Bring");
/** Milliseconds until what was brought back is up again. */
const UP = 120;

/** While something is down, the button of a step brings it back, like the one in the hall. */
function rename(): void {
  for (const button of document.querySelectorAll<HTMLElement>(".step > div > [data-break]")) {
    const own = (button.dataset.name ??= button.textContent!.trim());
    button.textContent = isDown() ? tell.textContent : own;
  }
}
new MutationObserver(rename).observe(tell, { childList: true });

document.addEventListener("click", (e) => {
  const button = (e.target as Element).closest<HTMLElement>("[data-break]");
  if (!button) return;
  const down = isDown();
  if (down) tell.click();
  const { load } = button.dataset;
  if (down && !load) return;

  const slug = button.closest<HTMLElement>("[data-system]")!.dataset.system;
  const broken = button.dataset.break!.split(" ");
  const detail = { slug, load: Number(load), broken: broken[1] && broken };
  setTimeout(() => document.dispatchEvent(new CustomEvent("break", { detail })), down ? UP : 0);
  const rows = button.closest(".losses ul");
  for (const row of rows?.querySelectorAll("button") ?? [])
    row.classList.toggle("on", row === button);
});
