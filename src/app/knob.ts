import { stopAt, type Knob } from "../hall/forms/knob";

/** The bar on a project page with the one thing to turn. It follows the form until someone takes it. */
export class KnobBar {
  readonly form: string;
  private readonly input: HTMLInputElement;
  private readonly output: HTMLOutputElement;
  private readonly knob: Knob;
  private held: number | undefined;

  constructor(
    private readonly bar: HTMLElement,
    private readonly turn: (stop: number | undefined) => void,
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
  }

  /** Shown while its form stands in the hall. */
  show(on: boolean): void {
    this.bar.hidden = !on;
    this.turn(on ? this.held : undefined);
  }

  /** Follows the form, 0 to 1, while nobody holds it. */
  follow(now: number): void {
    if (this.held === undefined && !this.bar.hidden) this.write(stopAt(now, this.knob));
  }

  private write(stop: number): void {
    const { stops } = this.knob;
    this.input.value = String(stop);
    this.input.style.setProperty("--fill", `${(stop / (stops.length - 1)) * 100}%`);
    this.input.setAttribute("aria-valuetext", (this.output.textContent = stops[stop]!));
  }
}
