/** Visitors draw a picture of 16 by 16 pixels, and the dust in the hall stands as it. Only Pixel Kiln has it. */
import {
  between,
  EMPTY,
  LANTERN,
  type Mark,
  paint,
  readArt,
  SIDE,
  writeArt,
} from "../hall/forms/art";
import { fold, gather, print, stand, unfold } from "./paper";

const NAMES: Record<Mark, string> = { ".": "empty", "#": "light", o: "grey", "*": "amber" };
const HINT = "Draw on the grid.";
const KEPT = "Your picture is in the link. Copy it to share.";
const STEPS_BACK = 60;
/** Milliseconds between two pictures for the hall while the hand moves, and for which a button says what it did. */
const BEAT = 140;
const SAID = 2500;
const WAYS: Record<string, [x: number, y: number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
const touch = matchMedia("(hover: none)");

export class Board {
  private readonly top: HTMLElement;
  private readonly paper: HTMLCanvasElement;
  private readonly spot: HTMLElement;
  private readonly says: HTMLElement;
  private readonly paints: HTMLButtonElement[];
  private art = LANTERN;
  private mark: Mark = "#";
  private readonly past: string[] = [];
  /** The pixel under the hand while it draws, and the one the keyboard stands on. */
  private hand: number | undefined;
  private cell = 7 * SIDE + 7;
  private beat: ReturnType<typeof setTimeout> | undefined;

  constructor(
    private readonly board: HTMLElement,
    private readonly way: HTMLElement,
  ) {
    this.top = board.closest("section")!;
    this.spot = board.querySelector(".spot")!;
    this.says = board.querySelector("p")!;
    this.paints = [...board.querySelectorAll<HTMLButtonElement>("[data-mark]")];
    const paper = (this.paper = board.querySelector("canvas")!);
    way.addEventListener("click", () => this.open());
    for (const button of this.paints)
      button.addEventListener("click", () => this.take(button.dataset.mark as Mark));
    this.take(this.mark);
    const does: Record<string, (button: HTMLButtonElement) => void> = {
      undo: () => this.undo(),
      clear: () => this.change(EMPTY),
      send: (button) => void this.send(button),
      done: () => this.close(),
    };
    for (const button of board.querySelectorAll<HTMLButtonElement>(".tries button"))
      button.addEventListener("click", () => does[button.name]!(button));

    paper.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      paper.setPointerCapture(e.pointerId);
      this.keep();
      this.draw((this.hand = this.cell = this.under(e)));
    });
    paper.addEventListener("pointermove", (e) => {
      if (this.hand === undefined) return;
      const now = this.under(e);
      if (now !== this.hand) this.draw(this.hand, now);
      this.hand = this.cell = now;
    });
    for (const end of ["pointerup", "pointercancel"])
      paper.addEventListener(end, () => (this.hand = undefined));
    board.addEventListener("keydown", (e) => this.key(e));

    this.read();
    const again = () =>
      board.isConnected ? this.read() : removeEventListener("hashchange", again);
    addEventListener("hashchange", again);
  }

  /** `#draw` opens the board, and `#art=...` shows what somebody drew. */
  private read(): void {
    const art = readArt(location.hash);
    if (art) {
      this.art = art;
      this.show();
      this.open("This picture came with the link. Change what you like.");
    } else if (location.hash === "#draw") this.open();
  }

  private open(says = HINT): void {
    // The review of sprites has the same place.
    document.querySelector<HTMLElement>("#review:not([hidden]) [name=close]")?.click();
    this.says.textContent = says;
    this.show();
    stand(this.top, this.art);
    unfold(this.top, this.board);
    if (!touch.matches) this.paper.focus({ preventScroll: true });
    gather(this.top);
  }
  private close(): void {
    fold(this.top, this.board);
    if (this.art === LANTERN) stand(this.top);
    gather(this.top);
    this.way.focus({ preventScroll: true });
  }

  private take(mark: Mark): void {
    this.mark = mark;
    for (const button of this.paints)
      button.setAttribute("aria-pressed", String(button.dataset.mark === mark));
  }

  private under({ clientX, clientY }: PointerEvent): number {
    const { left, top, width } = this.paper.getBoundingClientRect();
    const at = (d: number) => Math.min(SIDE - 1, Math.max(0, Math.floor((d / width) * SIDE)));
    return at(clientY - top) * SIDE + at(clientX - left);
  }

  private draw(from: number, to = from): void {
    this.set(paint(this.art, between(from, to), this.mark));
  }
  private change(art: string): void {
    this.keep();
    this.set(art);
  }
  private undo(): void {
    const art = this.past.pop();
    if (art) this.set(art);
  }
  /** Notes the picture as it is, before a stroke. */
  private keep(): void {
    if (this.past.at(-1) !== this.art) this.past.push(this.art);
    if (this.past.length > STEPS_BACK) this.past.shift();
  }

  private set(art: string): void {
    if (art === this.art) return this.show();
    this.art = art;
    this.says.textContent = art === EMPTY ? HINT : KEPT;
    this.show();
    // One picture for the hall in every beat, and always the last one.
    this.beat ??= setTimeout(() => {
      this.beat = undefined;
      if (!this.board.isConnected) return;
      stand(this.top, this.art);
      // The router keeps its own notes in the state.
      history.replaceState(history.state, "", writeArt(this.art));
      gather(this.top);
    }, BEAT);
  }

  private show(): void {
    const { art, past, board } = this;
    print(this.paper, art);
    const button = (name: string) => board.querySelector<HTMLButtonElement>(`[name=${name}]`)!;
    button("undo").disabled = past.length === 0;
    button("clear").disabled = art === EMPTY;
  }

  private key(e: KeyboardEvent): void {
    if (e.key === "Escape") this.close();
    else if (e.key === "z" && (e.metaKey || e.ctrlKey)) this.undo();
    else if (e.target !== this.paper || e.metaKey || e.ctrlKey || e.altKey) return;
    else if (WAYS[e.key]) {
      const [x, y] = WAYS[e.key]!;
      const [column, row] = [this.cell % SIDE, Math.floor(this.cell / SIDE)];
      const within = (n: number) => Math.min(SIDE - 1, Math.max(0, n));
      const [c, r] = [within(column + x), within(row + y)];
      this.cell = r * SIDE + c;
      this.spot.style.setProperty("--column", String(c));
      this.spot.style.setProperty("--row", String(r));
      this.says.textContent = `Row ${r + 1}, column ${c + 1}, ${NAMES[this.art[this.cell] as Mark]}`;
    } else if (e.key === " " || e.key === "Enter") {
      this.keep();
      this.draw(this.cell);
      this.says.textContent = `Now ${NAMES[this.mark]}`;
    } else return;
    e.preventDefault();
    e.stopPropagation();
  }

  private async send(button: HTMLButtonElement): Promise<void> {
    const url = location.href.replace(/#.*/, "") + writeArt(this.art);
    try {
      if (touch.matches && navigator.share)
        return await navigator.share({ text: "I drew this in the Lab of An Nguyen.", url });
      await navigator.clipboard.writeText(url);
      button.textContent = "Link copied";
    } catch (error) {
      // Whoever closes the sheet of the phone has changed their mind.
      if ((error as Error).name === "AbortError") return;
      button.textContent = "Not copied";
    }
    setTimeout(() => (button.textContent = "Copy link"), SAID);
  }
}
