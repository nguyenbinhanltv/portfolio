import type { Search } from "./search";

/** Keys that move through the list. */
const WAYS: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };

/**
 * The menu and the search, in one panel. The menu is part of every page, so it opens at once. What the
 * search needs is only fetched when somebody reaches for it.
 */
export class Finder {
  private readonly input: HTMLInputElement;
  private search: Promise<Search | undefined> | undefined;

  constructor(
    private readonly dialog: HTMLDialogElement,
    button: HTMLButtonElement,
    sound: HTMLButtonElement,
    touch: boolean,
    /** Called when it opens or closes. */
    private readonly onTurn: () => void,
  ) {
    this.input = dialog.querySelector("input")!;
    // On a touch screen the field would bring up the keyboard, and that covers the menu.
    this.input.autofocus = !touch;
    dialog.querySelector<HTMLElement>(".close")!.autofocus = touch;
    // Whatever a keyboard on the screen covers can still be scrolled to.
    visualViewport?.addEventListener("resize", () => {
      const covered = dialog.clientHeight - visualViewport!.height;
      dialog.style.setProperty("--keys", `${Math.max(0, covered)}px`);
    });
    const keys = button.querySelector("kbd")!;
    keys.textContent = /mac|iphone|ipad/i.test(navigator.platform) ? "⌘K" : "Ctrl K";

    for (const sign of ["pointerenter", "pointerdown", "focus"])
      button.addEventListener(sign, () => void this.prepare(), { passive: true });
    button.addEventListener("click", () => this.open());
    // Before anything else hears of the key: the panel keeps all others to itself.
    addEventListener("keydown", (e) => this.shortcut(e), true);

    dialog.addEventListener("keydown", (e) => {
      // The hall behind it does not turn meanwhile.
      e.stopPropagation();
      if (e.isComposing) return;
      if (e.key === "Enter" && e.target === this.input) {
        e.preventDefault();
        // Here the key only puts the keyboard away, so that all of the list is to be seen.
        if (touch) this.input.blur();
        else if (this.input.value.trim()) dialog.querySelector<HTMLElement>(".hits a")?.click();
      }
      const way = WAYS[e.key];
      if (!way) return;
      e.preventDefault();
      this.step(way);
    });
    dialog.addEventListener("click", (e) => {
      const target = e.target as Element;
      if (target === dialog || target.closest(".close")) return dialog.close();
      const word = target.closest(".tries button")?.textContent;
      if (word) {
        this.input.value = this.input.value === word ? "" : word;
        void this.look();
      }
      // A link for a new tab leaves this page as it is.
      if (target.closest("a") && !e.metaKey && !e.ctrlKey && !e.shiftKey) dialog.close();
    });
    this.input.addEventListener("input", () => void this.look());
    dialog.addEventListener("close", () => {
      this.input.value = "";
      void this.look();
      onTurn();
    });
    // Going back with the panel open.
    document.addEventListener("astro:before-preparation", () => dialog.open && dialog.close());

    // Phones have no room for this button in the bar, so it has a second one in here.
    const hush = dialog.querySelector<HTMLButtonElement>(".hush")!;
    const mirror = () => {
      hush.hidden = sound.disabled;
      const on = sound.getAttribute("aria-pressed") === "true";
      hush.setAttribute("aria-pressed", String(on));
      hush.querySelector("small")!.textContent = on ? "On" : "Off";
    };
    new MutationObserver(mirror).observe(sound, { attributes: true });
    hush.addEventListener("click", () => sound.click());
    mirror();
    // Somebody was faster than this script.
    if (dialog.open) queueMicrotask(() => this.opened());
  }

  get isOpen(): boolean {
    return this.dialog.open;
  }

  private open(): void {
    // The page behind it stands still, and the place of its scroll bar stays free.
    const bar = innerWidth > document.documentElement.clientWidth;
    document.documentElement.style.scrollbarGutter = bar ? "stable" : "";
    if (!this.dialog.open) this.dialog.showModal();
    this.opened();
  }

  private opened(): void {
    void this.prepare();
    for (const link of this.dialog.querySelectorAll<HTMLAnchorElement>(".menu a"))
      if (!link.hash && link.pathname === location.pathname)
        link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    this.onTurn();
  }

  private shortcut(e: KeyboardEvent): void {
    if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
    // Something else lies on top, such as a blueprint.
    if (!this.dialog.open && document.querySelector("dialog[open]")) return;
    e.preventDefault();
    if (this.dialog.open) this.dialog.close();
    else this.open();
  }

  /** From the field into the list, and back. */
  private step(way: number): void {
    const stops = [
      this.input,
      ...[...this.dialog.querySelectorAll<HTMLElement>(".body a")].filter((a) => a.offsetParent),
    ];
    const at = Math.max(0, stops.indexOf(document.activeElement as HTMLInputElement));
    stops[Math.min(stops.length - 1, Math.max(0, at + way))]!.focus();
  }

  private prepare(): Promise<Search | undefined> {
    return (this.search ??= Promise.all([
      import("./search"),
      fetch(`${this.dialog.dataset.base}find.json`).then((r) => r.json()),
    ])
      .then(([{ Search }, places]) => new Search(this.dialog, places))
      .catch((error) => {
        console.warn("The search did not arrive.", error);
        // The next key or click asks for it again.
        this.search = undefined;
        return undefined;
      }));
  }

  private async look(): Promise<void> {
    const typed = this.input.value;
    if (!typed && !this.search) return;
    const search = await this.prepare();
    // Somebody typed on while it was on its way.
    if (typed === this.input.value) search?.look(typed);
  }
}
