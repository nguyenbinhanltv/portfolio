/** Visitors decide about four sprites, and the check says what it finds in each. Only Pixel Kiln has it. */
import { check, SPRITES } from "../content/sprites";
import { SIDE } from "../hall/forms/art";
import { fold, gather, print, stand, unfold } from "./paper";

const HASH = "#review";
const ASKS = "An agent drew this. Look for a gap in the outline, or a missing pixel.";
/** Two quick presses are one decision, not a decision and the way past its answer. */
const PAUSE = 350;

/** What the page says to a decision. */
export function answer(sent: "ok" | "back", fault?: string): string {
  if (fault) return `${sent === "back" ? "Good catch." : "This one had a fault."} ${fault}`;
  return sent === "ok" ? "Right. The check finds no fault." : "The check finds no fault in it.";
}

export class Review {
  private readonly top: HTMLElement;
  private readonly paper: HTMLCanvasElement;
  private readonly spot: HTMLElement;
  private readonly says: HTMLElement;
  private readonly buttons: Record<string, HTMLButtonElement>;
  private at = 0;
  private right = 0;
  private since = 0;

  constructor(
    private readonly panel: HTMLElement,
    private readonly way: HTMLElement,
  ) {
    this.top = panel.closest("section")!;
    this.paper = panel.querySelector("canvas")!;
    this.spot = panel.querySelector(".spot")!;
    this.says = panel.querySelector('[role="status"]')!;
    const buttons = [...panel.querySelectorAll("button")];
    this.buttons = Object.fromEntries(buttons.map((button) => [button.name, button]));
    const does: Record<string, () => void> = {
      ok: () => this.decide("ok"),
      back: () => this.decide("back"),
      next: () => (this.at + 1 < SPRITES.length ? this.ask(this.at + 1) : this.end()),
      again: () => this.begin(),
      draw: () => {
        this.close();
        document.getElementById("pen")?.click();
      },
      close: () => this.close(),
    };
    for (const button of buttons)
      button.addEventListener("click", (e) => {
        if (button.name !== "close" && e.timeStamp - this.since < PAUSE) return;
        this.since = e.timeStamp;
        does[button.name]!();
      });
    way.addEventListener("click", () => this.open());
    panel.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.close();
    });
    const read = () => {
      if (!panel.isConnected) return removeEventListener("hashchange", read);
      if (location.hash === HASH) this.open();
    };
    addEventListener("hashchange", read);
    read();
  }

  private open(): void {
    if (!this.panel.hidden) return;
    document.querySelector<HTMLElement>("#board:not([hidden]) [name=done]")?.click();
    history.replaceState(history.state, "", HASH);
    this.begin();
    unfold(this.top, this.panel, "review");
    gather(this.top);
    this.buttons.ok!.focus({ preventScroll: true });
  }
  private close(): void {
    fold(this.top, this.panel);
    stand(this.top);
    gather(this.top);
    if (location.hash === HASH)
      history.replaceState(history.state, "", location.pathname + location.search);
    this.way.focus({ preventScroll: true });
  }

  private begin(): void {
    this.right = 0;
    this.ask(0);
  }
  private ask(at: number): void {
    this.at = at;
    const { name, art } = SPRITES[at]!;
    this.name(name, `${at + 1} of ${SPRITES.length}`);
    this.says.textContent = ASKS;
    this.sheet(1);
    print(this.paper, art);
    this.paper.ariaLabel = `${name}, ${SIDE} by ${SIDE} pixels`;
    this.spot.hidden = true;
    stand(this.top, art);
    if (!this.panel.hidden) gather(this.top);
    this.offer("ok", "back");
  }
  private decide(sent: "ok" | "back"): void {
    const [fault] = check(SPRITES[this.at]!.art);
    if ((sent === "back") === !!fault) this.right++;
    this.says.textContent = answer(sent, fault?.says);
    if (fault) {
      this.spot.style.setProperty("--column", String(fault.cell % SIDE));
      this.spot.style.setProperty("--row", String(Math.floor(fault.cell / SIDE)));
      this.spot.hidden = false;
    }
    const next = SPRITES[this.at + 1];
    this.panel.querySelector(".to")!.textContent = next ? `Next: ${next.name}` : "Your result";
    this.offer("next");
  }
  private end(): void {
    this.name("Your result", `${this.right} of ${SPRITES.length} right`);
    this.says.textContent =
      "Pixel Kiln checks every frame like this. No agent can approve one: a person decides.";
    this.sheet(2);
    SPRITES.forEach(({ art }, i) =>
      print(this.paper, art, (i % 2) * SIDE, Math.floor(i / 2) * SIDE),
    );
    this.paper.ariaLabel = "All four sprites";
    this.spot.hidden = true;
    this.offer("draw", "again");
  }

  private name(name: string, count: string): void {
    const [title, small] = this.panel.querySelector("h2")!.children;
    title!.textContent = name;
    small!.textContent = count;
  }
  /** One sprite on the paper, or two by two of them. */
  private sheet(across: number): void {
    this.paper.width = this.paper.height = SIDE * across;
    this.panel.classList.toggle("all", across > 1);
  }
  /** Shows these buttons. The first one takes the place of the one that was pressed. */
  private offer(...names: string[]): void {
    for (const [name, button] of Object.entries(this.buttons))
      button.hidden = name !== "close" && !names.includes(name);
    if (!this.panel.hidden) this.buttons[names[0]!]!.focus({ preventScroll: true });
  }
}
