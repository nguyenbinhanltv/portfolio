/**
 * The visit that goes through the building by itself. It opens the real pages, one after the other, and hides
 * their words, so the hall takes the same ways as for everybody. Whoever stays has the page in front of them.
 */
import { navigate } from "astro:transitions/client";
import type { Stop } from "../content/visit";
import css from "./visit.css?inline";
import { type Turn, Walk } from "./walk";

/** The longest step of the clock. After a rest in another tab the visit goes on where it was. */
const LONGEST = 0.1;
/** Milliseconds until the words of a page can be seen again. */
const BACK = 60;
/** Pixels a page may be scrolled by accident. */
const SCROLLED = 24;

const icons = {
  pause: '<path d="M4 2v10M10 2v10"/>',
  play: '<path d="m3 2 9 5-9 5z"/>',
  next: '<path d="m2 2 7 5-7 5zM12 2v10"/>',
};
const drawn = (icon: keyof typeof icons) =>
  `<svg aria-hidden="true" viewBox="0 0 14 14">${icons[icon]}</svg>`;

class Visit {
  private readonly walk: Walk;
  private readonly panel = document.createElement("div");
  private readonly words: HTMLElement;
  private readonly pauseButton: HTMLButtonElement;
  private readonly fills: HTMLElement[];
  private readonly away = new AbortController();
  private paused = false;
  /** On the way to another page. */
  private moving = false;
  private last = 0;
  /** The button that has the keyboard. */
  private held: HTMLElement | undefined;

  constructor(
    stops: readonly Stop[],
    private readonly base: string,
    private readonly over: () => void,
  ) {
    this.walk = new Walk(stops);
    this.panel.id = "visit";
    this.panel.setAttribute("role", "group");
    this.panel.setAttribute("aria-label", "Visit");
    this.panel.innerHTML = `<style>${css}</style>
      <div class="words" role="status"></div>
      <div class="bar">
        <ol aria-hidden="true">${stops.map(() => "<li><i></i></li>").join("")}</ol>
        <button type="button" data-does="pause"></button>
        <button type="button" data-does="next" aria-label="Next room">${drawn("next")}</button>
        <button type="button" data-does="stay" class="cta">Stay here</button>
      </div>`;
    this.words = this.panel.querySelector(".words")!;
    this.fills = [...this.panel.querySelectorAll("i")];
    this.pauseButton = this.panel.querySelector("[data-does=pause]")!;
    this.appear();
    this.pause(false);
    this.listen();
    this.pauseButton.focus({ preventScroll: true });
    // The page saves other buildings for those who move. This is how it hears that somebody does.
    dispatchEvent(new Event("scroll"));
    this.enter();
    requestAnimationFrame(this.tick);
  }

  private appear(): void {
    document.body.append(this.panel);
    document.body.classList.add("visiting");
  }

  private listen(): void {
    const { signal } = this.away;
    this.panel.addEventListener("click", (e) => {
      const does = (e.target as Element).closest<HTMLElement>("[data-does]")?.dataset.does;
      if (does === "pause") this.pause(!this.paused);
      if (does === "stay") this.stay();
      if (does !== "next" || this.moving) return;
      this.pause(false);
      this.turn(this.walk.next());
    });
    document.addEventListener(
      "keydown",
      (e) => e.key === "Escape" && !e.defaultPrevented && this.stay(),
      {
        signal,
      },
    );
    // Whoever takes hold of the hall wants to look around in this room.
    document.addEventListener(
      "pointerdown",
      (e) => (e.target as Element).closest("#hall, #labels") && this.pause(true),
      { signal },
    );
    // And whoever scrolls wants to read.
    addEventListener("scroll", () => !this.moving && scrollY > SCROLLED && this.stay(), {
      passive: true,
      signal,
    });
    // Another link, or the way back.
    document.addEventListener("astro:before-preparation", () => this.moving || this.end(), {
      signal,
    });
    document.addEventListener(
      "astro:after-swap",
      () => {
        // The new page has a body of its own.
        const held = this.held;
        this.appear();
        held?.focus({ preventScroll: true });
      },
      { signal },
    );
    document.addEventListener("astro:page-load", () => this.arrive(), { signal });
    // While the pages change it is gone for a moment, and nothing else has the keyboard then.
    this.panel.addEventListener("focusin", (e) => (this.held = e.target as HTMLElement));
    this.panel.addEventListener("focusout", (e) => {
      if (e.relatedTarget) this.held = undefined;
    });
  }
  /** Fetches the page and the building of a room before the visit gets there. */
  private announce(at: number): void {
    const stop = this.walk.stops[at];
    if (!stop) return;
    // ahead.ts opens what came this way at once.
    const page = document.createElement("link");
    page.rel = "prefetch";
    page.href = this.base + stop.to;
    document.head.append(page);
    // The page brings a building as soon as a pointer is over a link to it.
    const link = document.createElement("a");
    link.href = this.base + stop.to;
    link.hidden = true;
    this.panel.append(link);
    link.dispatchEvent(new Event("pointerover", { bubbles: true }));
    link.remove();
  }

  /** Goes to the room whose turn it is. Going back leads to the map, not through all of them. */
  private enter(): void {
    const { at, stop } = this.walk;
    this.moving = true;
    this.say();
    this.announce(at);
    void navigate(this.base + stop.to, { history: at ? "replace" : "push" });
  }

  private arrive(): void {
    this.moving = false;
    this.announce(this.walk.at + 1);
  }

  /** Whether the hall shows the room of this page. Without the hall there is a picture of it. */
  private get there(): boolean {
    const { dataset, style } = document.getElementById("hall")!;
    const page = document.querySelector<HTMLElement>("main [data-place]");
    return !!style.background || dataset.in === page?.dataset.place;
  }

  private turn(turn: Turn | undefined): void {
    if (turn === "room") this.enter();
    if (turn === "over") this.finish();
    if (turn !== "sentence") return;
    this.say();
    const { drill } = this.walk.stop;
    if (drill) document.dispatchEvent(new CustomEvent("break", { detail: drill }));
  }

  private say(): void {
    const { stop, text, line, at } = this.walk;
    const said = document.createElement("p");
    said.textContent = text;
    if (line) return this.words.lastElementChild!.replaceWith(said);
    const room = document.createElement("small");
    room.textContent = `${stop.room} · ${at + 1} of ${this.walk.stops.length}`;
    const title = document.createElement("strong");
    title.textContent = stop.title;
    this.words.replaceChildren(room, title, said);
  }

  private pause(paused: boolean): void {
    this.paused = paused;
    this.pauseButton.innerHTML = drawn(paused ? "play" : "pause");
    this.pauseButton.ariaLabel = paused ? "Go on" : "Pause";
  }

  private readonly tick = (now: number): void => {
    if (this.away.signal.aborted) return;
    const seconds = Math.min(LONGEST, (now - (this.last || now)) / 1000);
    this.last = now;
    // Somebody may have opened the menu.
    if (!this.paused && !this.moving && !document.querySelector("dialog[open]"))
      this.turn(this.walk.step(seconds, this.there));
    this.fills.forEach((fill, i) => {
      fill.style.transform = `scaleX(${this.walk.share(i).toFixed(3)})`;
    });
    requestAnimationFrame(this.tick);
  };

  /** Leaves the visitor with the page of this room. */
  private stay(): void {
    const held = this.panel.contains(document.activeElement);
    this.end();
    const title = document.querySelector<HTMLElement>("main h1");
    if (!held || !title) return;
    title.tabIndex = -1;
    // Nothing can have the focus until the words are back, a frame later.
    setTimeout(() => title.focus({ preventScroll: true }), BACK);
  }

  /** The way out is over the roof, as on every page. */
  private finish(): void {
    this.stay();
    document.getElementById("contact")?.scrollIntoView({ behavior: "instant" });
  }

  private end(): void {
    this.away.abort();
    this.panel.remove();
    document.body.classList.remove("visiting");
    this.over();
  }
}

let visit: Visit | undefined;
export function start(stops: readonly Stop[], base: string): void {
  visit ??= new Visit(stops, base, () => (visit = undefined));
}
