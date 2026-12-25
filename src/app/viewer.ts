import "./viewer.css";

const lessMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function pictureOf(link: HTMLAnchorElement, src = link.href): HTMLImageElement {
  const { srcset, alt } = link.querySelector("img")!;
  const picture = Object.assign(new Image(), { sizes: "100vw", srcset, alt });
  picture.src = src;
  return picture;
}

/** The clips and the pictures of a project over the whole screen, in a strip that a finger can push on. */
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
    dialog.addEventListener("close", () => this.films.forEach((film) => film.pause()));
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
          const item = document.createElement("li");
          item.append(link.matches(".film") ? this.filmOf(link) : pictureOf(link));
          return item;
        }),
      );
    this.dialog.showModal();
    this.at = -1;
    this.show(at, "instant");
    this.read();
  }

  private get films(): NodeListOf<HTMLVideoElement> {
    return this.strip.querySelectorAll("video");
  }

  /**
   * It runs without sound, from the click that asked for it, and its own controls turn the sound on. With
   * less motion it waits for another click.
   */
  private filmOf(link: HTMLAnchorElement): HTMLVideoElement {
    const { currentSrc, alt } = link.querySelector("img")!;
    const film = document.createElement("video");
    const manner = { muted: true, loop: true, playsInline: true, controls: true };
    Object.assign(film, manner, { preload: "metadata" });
    film.poster = currentSrc;
    film.ariaLabel = alt;
    film.src = link.href;
    film.addEventListener("error", () => {
      // The words say what the clip shows, so they stay true for its picture.
      film.replaceWith(pictureOf(link, currentSrc));
    });
    // The hall is quiet while a film is heard.
    for (const change of ["play", "pause", "volumechange"])
      film.addEventListener(change, () => {
        const heard = !film.paused && !film.muted;
        document.dispatchEvent(new CustomEvent("hush", { detail: heard }));
      });
    return film;
  }

  /** After the last picture comes the first. */
  private go(steps: number): void {
    const { length } = this.pictures;
    this.show((this.at + steps + length) % length, lessMotion() ? "instant" : "smooth");
  }

  private show(at: number, behavior: ScrollBehavior): void {
    this.strip.scrollTo({ left: at * this.strip.clientWidth, behavior });
  }

  /** Names the picture that fills most of the screen. A clip runs only while it is the one. */
  private read(): void {
    const at = Math.round(this.strip.scrollLeft / (this.strip.clientWidth || 1));
    const here = this.strip.children[at]?.firstElementChild;
    for (const film of this.films)
      if (film !== here) film.pause();
      else if (at !== this.at && !lessMotion()) film.play().catch(() => {});
    if (at === this.at) return;
    this.at = at;
    this.count.textContent = `${at + 1} / ${this.pictures.length}`;
    this.words.textContent = this.pictures[at]?.querySelector("img")!.alt ?? "";
  }
}

/** `#watch` comes from the list of projects or the search, which may be open on this page already. */
let asked: (() => void) | undefined;
addEventListener("hashchange", () => asked?.());

document.addEventListener("astro:page-load", () => {
  asked = undefined;
  const dialog = document.querySelector<HTMLDialogElement>("#viewer");
  if (!dialog) return;
  const large = [...document.querySelectorAll<HTMLAnchorElement>(".frames a")];
  const viewer = new Viewer(dialog, large);
  const links = (all: string) => [...document.querySelectorAll<HTMLAnchorElement>(all)];
  // "Watch" opens the first one, which is the clip.
  for (const row of [large, links(".shots a"), links(".watch")])
    row.forEach((link, i) =>
      link.addEventListener("click", (e) => {
        // With a key held down, somebody wants the picture in a tab of its own.
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        viewer.open(i);
      }),
    );
  asked = () => {
    if (location.hash !== "#watch" || !large[0]?.matches(".film")) return;
    // Going back leads to where that was, not to the open clip.
    history.replaceState(history.state, "", location.pathname);
    // Closing gives the focus back to the button that would have opened it.
    links(".watch")[0]?.focus({ preventScroll: true });
    viewer.open(0);
  };
  asked();
});
