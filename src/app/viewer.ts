import "./viewer.css";

/** The pictures of a project over the whole screen. They stand in a strip, so a finger can push them on. */
class Viewer {
  private readonly strip: HTMLElement;
  private readonly count: HTMLElement;
  private readonly words: HTMLElement;
  private at = -1;

  constructor(
    private readonly dialog: HTMLDialogElement,
    private readonly pictures: HTMLAnchorElement[],
  ) {
    this.strip = dialog.querySelector("ul")!;
    this.count = dialog.querySelector("b")!;
    this.words = dialog.querySelector("p span")!;
    this.strip.addEventListener("scroll", () => this.read(), { passive: true });
    dialog.addEventListener("click", ({ target }) => {
      const way = (target as Element).closest("button")?.name;
      if (way === "close" || (target as Element).matches("li, ul, dialog")) dialog.close();
      else if (way) this.go(way === "on" ? 1 : -1);
    });
    dialog.addEventListener("keydown", (e) => {
      const steps = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!steps) return;
      // The strip would scroll by a little as well.
      e.preventDefault();
      this.go(steps);
    });
  }

  open(at: number): void {
    // They are large, so nobody loads them who does not ask for them.
    if (!this.strip.children.length)
      this.strip.append(
        ...this.pictures.map((link) => {
          const { srcset, alt } = link.querySelector("img")!;
          const picture = Object.assign(new Image(), { sizes: "100vw", srcset, alt });
          picture.src = link.href;
          const item = document.createElement("li");
          item.append(picture);
          return item;
        }),
      );
    this.dialog.showModal();
    this.show(at, "instant");
    this.read();
  }

  /** After the last picture comes the first. */
  private go(steps: number): void {
    const { length } = this.pictures;
    const less = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.show((this.at + steps + length) % length, less ? "instant" : "smooth");
  }

  private show(at: number, behavior: ScrollBehavior): void {
    this.strip.scrollTo({ left: at * this.strip.clientWidth, behavior });
  }

  /** Names the picture that fills most of the screen. */
  private read(): void {
    const at = Math.round(this.strip.scrollLeft / (this.strip.clientWidth || 1));
    if (at === this.at) return;
    this.at = at;
    this.count.textContent = `${at + 1} / ${this.pictures.length}`;
    this.words.textContent = this.pictures[at]?.querySelector("img")!.alt ?? "";
  }
}

document.addEventListener("astro:page-load", () => {
  const dialog = document.querySelector<HTMLDialogElement>("#viewer");
  if (!dialog) return;
  const large = [...document.querySelectorAll<HTMLAnchorElement>(".frames a")];
  const viewer = new Viewer(dialog, large);
  for (const row of [large, [...document.querySelectorAll<HTMLAnchorElement>(".shots a")]])
    row.forEach((link, i) =>
      link.addEventListener("click", (e) => {
        // With a key held down, somebody wants the picture in a tab of its own.
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        viewer.open(i);
      }),
    );
});
