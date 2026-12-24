import { GAITS, type Gait } from "../hall/forms/gaits";
import { stopAt, type Knob } from "../hall/forms/knob";

/** How the walking person moves, now and soon. It goes on like that when the visitor changes pages. */
let gait: Gait = "Walk";
const now = Float32Array.from(GAITS.Walk);
/** Seconds in which one way to move turns into another, more or less. */
const TURNS = 0.22;

/** The bar on a project page with the one thing to turn. It follows the form until someone takes it. */
export class KnobBar {
  readonly form: string;
  private readonly input: HTMLInputElement;
  private readonly output: HTMLOutputElement;
  private readonly knob: Knob;
  private held: number | undefined;
  private moved = performance.now();
  private readonly ways = document.querySelectorAll<HTMLButtonElement>("#moves button");

  constructor(
    private readonly bar: HTMLElement,
    private readonly turn: (stop: number | undefined, gait?: ArrayLike<number>) => void,
  ) {
    this.form = bar.dataset.form!;
    this.input = bar.querySelector("input")!;
    this.output = bar.querySelector("output")!;
    this.knob = JSON.parse(bar.dataset.knob!) as Knob;
    const hold = () => {
      this.held = Number(this.input.value);
      this.write(this.held);
      this.turn(this.held);
    };
    this.input.addEventListener("input", hold);
    // A value that keeps changing under the keyboard would be read out without end.
    this.input.addEventListener("focus", hold);

    for (const button of this.ways) {
      const name = button.textContent!.trim() as Gait;
      if (location.hash === `#${name.toLowerCase()}`) gait = name;
      button.addEventListener("click", () => {
        gait = name;
        // Whoever wants to see it run does not want it to stand still.
        this.held = undefined;
        this.turn(undefined);
        this.press();
        const { pathname, search } = location;
        const hash = name === "Walk" ? "" : `#${name.toLowerCase()}`;
        history.replaceState(history.state, "", pathname + search + hash);
      });
    }
    this.press();
  }

  private press(): void {
    for (const button of this.ways)
      button.setAttribute("aria-pressed", String(button.textContent!.trim() === gait));
  }

  /** Changes how the person moves, a little in every frame. */
  private move(): void {
    const at = performance.now();
    const share = 1 - Math.exp(-(at - this.moved) / 1000 / TURNS);
    this.moved = at;
    const goal = GAITS[gait];
    if (now.every((v, i) => Math.abs(goal[i]! - v) < 1e-4)) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    now.forEach((v, i) => (now[i] = v + (goal[i]! - v) * (still ? 1 : share)));
    this.turn(this.held, now);
  }

  /** Shown while its form stands in the hall. */
  show(on: boolean): void {
    this.bar.hidden = !on;
    this.turn(on ? this.held : undefined);
  }

  /** Follows the form, 0 to 1, while nobody holds it. */
  follow(at: number): void {
    if (this.ways.length) this.move();
    if (this.held === undefined && !this.bar.hidden) this.write(stopAt(at, this.knob));
  }

  private write(stop: number): void {
    const { stops } = this.knob;
    this.input.value = String(stop);
    this.input.style.setProperty("--fill", `${(stop / (stops.length - 1)) * 100}%`);
    this.input.setAttribute("aria-valuetext", (this.output.textContent = stops[stop]!));
  }
}

// The search leads to a way of moving, also from the page that has them.
addEventListener("hashchange", () => {
  for (const button of document.querySelectorAll<HTMLButtonElement>("#moves button"))
    if (location.hash === `#${button.textContent!.trim().toLowerCase()}`) button.click();
});
