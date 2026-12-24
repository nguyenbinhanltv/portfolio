import type { Place } from "../content/places";
import { find, type Found, type Piece } from "./find";
import css from "./search.css?inline";

/** Letters after which there is an answer. */
const LEAST = 2;

const make = <K extends keyof HTMLElementTagNameMap>(name: K, ...inside: (Node | string)[]) => {
  const el = document.createElement(name);
  el.append(...inside);
  return el;
};
const written = (pieces: Piece[]) =>
  pieces.map(([text, asked]) => (asked ? make("mark", text) : text));

/** Pages of this site are written down below the first one. */
const addressOf = (to: string, base: string) => (to === "#contact" ? to : base + to);
/** Goes where something starts. On the page that is open already, the router would only change the address. */
function starts(link: HTMLAnchorElement): void {
  link.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || link.pathname !== location.pathname) return;
    e.preventDefault();
    scrollTo({ top: 0, behavior: "instant" });
    // The page has to notice first that it stands at its top again.
    setTimeout(() => {
      history.replaceState(history.state, "", location.pathname + location.search);
      location.hash = link.hash;
    }, 60);
  });
}

const LIT = "asked";
/** Below this share of the screen a phone has its bar. */
const LOW = 0.86;
/** Lights the words that somebody looked for where the page says them, without touching the page. */
function light(words: string[], name: string): void {
  const part = document.getElementById(name) ?? document.querySelector("main > section");
  if (!part || !words.length || !("highlights" in CSS)) return;
  const safe = words.map((w) => w.replace(/[^\p{L}\p{N}]/gu, "\\$&")).join("|");
  const whole = new RegExp(`(?<![\\p{L}\\p{N}])(?:${safe})(?![\\p{L}\\p{N}])`, "giu");
  const ranges: Range[] = [];
  const texts = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
  for (let node = texts.nextNode(); node; node = texts.nextNode())
    for (const { 0: word, index } of node.textContent!.matchAll(whole)) {
      const range = new Range();
      range.setStart(node, index);
      range.setEnd(node, index + word.length);
      ranges.push(range);
    }
  CSS.highlights.set(LIT, new Highlight(...ranges));
  if (part.id !== name || !ranges[0]) return;
  // A long list can begin in sight and have the word further down. The page may still be on its way
  // there, so this asks where the word is going to be.
  const { top } = part.getBoundingClientRect();
  const stays = Math.min(top + scrollY, parseFloat(getComputedStyle(part).scrollMarginTop));
  if (stays + ranges[0].getBoundingClientRect().top - top > innerHeight * LOW)
    ranges[0].startContainer.parentElement!.scrollIntoView({ block: "center" });
}
if ("highlights" in CSS) {
  const style = new CSSStyleSheet();
  style.replaceSync(`::highlight(${LIT}) { color: #ffd58a; }`);
  document.adoptedStyleSheets.push(style);
}

/** The part of the menu that answers a search. Loaded with the first one, see finder.ts. */
export class Search {
  private readonly hits: HTMLElement;
  private readonly menu: HTMLElement;
  private readonly answer: HTMLElement;
  private readonly tries: HTMLButtonElement[];

  constructor(
    private readonly dialog: HTMLElement,
    private readonly places: readonly Place[],
  ) {
    dialog.append(make("style", css));
    this.hits = dialog.querySelector(".hits")!;
    this.menu = dialog.querySelector(".menu")!;
    this.answer = dialog.querySelector(".answer")!;
    this.tries = [...dialog.querySelectorAll<HTMLButtonElement>(".tries button")];
    this.menu.append(this.offer());
  }

  /** What there is to do, last in the menu, so that nothing above it moves when it comes. */
  private offer(): HTMLElement {
    const links = this.places.flatMap(({ menu, to }) => {
      if (!menu) return [];
      const link = make("a", menu);
      link.href = addressOf(to, this.dialog.dataset.base!);
      starts(link);
      return [make("li", link)];
    });
    const list = make("ul", ...links);
    list.className = "do";
    list.ariaLabel = "Try it";
    return list;
  }

  look(typed: string): void {
    const asked = typed.trim();
    for (const word of this.tries)
      word.setAttribute("aria-pressed", String(word.textContent === asked));
    const { found, close } =
      asked.length < LEAST ? { found: [], close: false } : find(this.places, asked);
    const searches = asked.length >= LEAST;
    this.hits.hidden = !found.length;
    this.menu.hidden = searches;
    this.hits.replaceChildren(...found.map((f) => this.row(f)));
    this.answer.replaceChildren(
      ...(!searches
        ? []
        : close
          ? ["Nothing has all of that. These come close."]
          : found.length
            ? [found.length === 1 ? "1 result" : `${found.length} results`]
            : [`Nothing here about “${asked}”. `, this.ask(asked)]),
    );
    this.dialog.querySelector(".body")!.scrollTop = 0;
  }

  private row({ place, to, title, tag, where, line }: Found): HTMLElement {
    const link = make(
      "a",
      make("span", ...written(title)),
      make("small", ...written(tag)),
      make("p", ...(where.length ? [make("b", ...written(where)), " "] : []), ...written(line)),
    );
    link.href = addressOf(to, this.dialog.dataset.base!);
    if (place.act && link.hash) {
      link.className = "act";
      starts(link);
      return make("li", link);
    }
    const words = [...where, ...line].flatMap(([text, asked]) => (asked ? [text] : []));
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      const there = () => light(words, link.hash.slice(1));
      if (link.pathname === location.pathname) setTimeout(there);
      else document.addEventListener("astro:page-load", there, { once: true });
    });
    return make("li", link);
  }

  /** What the site does not say, the person might. The question is written already when they get there. */
  private ask(asked: string): HTMLElement {
    const link = make("a", "Ask me");
    link.href = "#contact";
    link.addEventListener(
      "click",
      () => void import("./letter").then(({ ask, about }) => ask(about(asked))),
    );
    return link;
  }
}
