import type { Introduction } from "../content/introductions";
import type { Box } from "./room";
import "./meet.css";

/** Pixels between the card and the name, the words of the page, and the edge of the screen. */
const [NEAR, CLEAR, EDGE] = [2, 14, 8];
/** How far the card may step aside, as a share of its width, before it stands over the shape instead. */
const ASIDE = 0.62;

/**
 * Where a card for a name goes: under it, or to one side of there if words of the page are in the way, or
 * over the shape. As the left and the upper edge of the card.
 */
export function placeCard(
  { wide, tall }: { wide: number; tall: number },
  name: Box,
  /** The top of the shape that has the name. */
  shape: number,
  words: readonly Box[],
  screen: { right: number; bottom: number },
): { x: number; y: number } {
  const middle = (name.left + name.right - wide) / 2;
  const inside = (x: number) => Math.max(EDGE, Math.min(screen.right - EDGE - wide, x));
  const y = name.bottom + NEAR;
  const free = (x: number) =>
    y + tall < screen.bottom - EDGE &&
    !words.some(
      (w) => x < w.right + CLEAR && x + wide > w.left - CLEAR && y < w.bottom && y + tall > w.top,
    );
  const ways = [middle, ...words.flatMap((w) => [w.right + CLEAR, w.left - CLEAR - wide])]
    .map(inside)
    .filter((x) => Math.abs(x - middle) <= wide * ASIDE)
    .sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle));
  const x = ways.find(free);
  return x === undefined ? { x: inside(middle), y: Math.max(EDGE, shape - NEAR - tall) } : { x, y };
}

/** The card that a part of the system shows about itself. It hangs on the name of the part. */
export class Meeting {
  private readonly card = document.createElement("p");
  /** From the middle of the name and its lower edge to the card, while it is open. */
  private off: { x: number; y: number } | undefined;

  constructor(
    stage: HTMLElement,
    private readonly all: Record<string, Record<string, Introduction>>,
    private readonly touch: boolean,
  ) {
    this.card.id = "meet";
    // Whoever listens hears the same as the description of the button.
    this.card.ariaHidden = "true";
    stage.append(this.card);
  }

  get open(): boolean {
    return this.off !== undefined;
  }

  /** All of it in one sentence, for the button of the part. */
  tell(slug: string, id: string): string {
    const [made, safe, press] = this.all[slug]?.[id] ?? [];
    return [made && `${made}.`, safe, press && `Press to ${press}.`].filter(Boolean).join(" ");
  }

  show(
    slug: string,
    id: string,
    name: Box,
    shape: number,
    words: readonly Box[],
    bottom: number,
  ): void {
    const said = this.all[slug]?.[id];
    if (!said) return this.close();
    const [made, safe, press] = said;
    const line = (tag: string, text: string) =>
      Object.assign(document.createElement(tag), { textContent: text });
    this.card.replaceChildren(
      ...(made ? [line("b", made)] : []),
      ...(safe ? [line("span", safe)] : []),
      line("small", `${this.touch ? "Tap again" : "Press"} to ${press}`),
    );
    const { offsetWidth: wide, offsetHeight: tall } = this.card;
    const at = placeCard({ wide, tall }, name, shape, words, { right: innerWidth, bottom });
    this.off = { x: at.x - (name.left + name.right) / 2, y: at.y - name.bottom };
    this.move(name);
    this.card.classList.add("on");
  }

  /** Names drift with the camera, and the card with them. */
  move({ left, right, bottom }: Box): void {
    if (!this.off) return;
    const [x, y] = [(left + right) / 2 + this.off.x, bottom + this.off.y];
    this.card.style.transform = `translate(${x}px, ${y}px)`;
  }

  close(): void {
    this.off = undefined;
    this.card.classList.remove("on");
  }
}
