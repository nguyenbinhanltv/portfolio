import type { Place } from "../content/places";
import { find, type Found, type Piece } from "./find";

/** Letters after which there is an answer. */
const LEAST = 2;

const make = <K extends keyof HTMLElementTagNameMap>(name: K, ...inside: (Node | string)[]) => {
  const el = document.createElement(name);
  el.append(...inside);
  return el;
};
const written = (pieces: Piece[]) =>
  pieces.map(([text, asked]) => (asked ? make("mark", text) : text));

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
    this.hits = dialog.querySelector(".hits")!;
    this.menu = dialog.querySelector(".menu")!;
    this.answer = dialog.querySelector(".answer")!;
    this.tries = [...dialog.querySelectorAll<HTMLButtonElement>(".tries button")];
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
            : [`Nothing here about “${asked}”. `, this.ask()]),
    );
    this.dialog.querySelector(".body")!.scrollTop = 0;
  }

  private row({ place, title, tag, where, line }: Found): HTMLElement {
    const link = make(
      "a",
      make("span", ...written(title)),
      make("small", ...written(tag)),
      make("p", ...(where.length ? [make("b", ...written(where)), " "] : []), ...written(line)),
    );
    link.href = place.to.startsWith("#") ? place.to : `${this.dialog.dataset.base}${place.to}`;
    return make("li", link);
  }

  /** What the site does not say, the person might. */
  private ask(): HTMLElement {
    const link = make("a", "Ask me");
    link.href = this.dialog.dataset.ask!;
    return link;
  }
}
