/** Burns the memories of the thief one after the other. Each takes something out of the hall. */
import { BURNS, FIRST } from "../hall/forms/burns";
import type { Hall } from "../hall/hall";

const HASH = "#burn";
/** Seconds until one is gone, and until all are back. */
const [BURNING, BACK] = [1.7, 0.9];
/** Milliseconds until the next look for the hall. */
const LATER = 200;

const LOST = [
  "The room loses colour.",
  "The water shows nothing.",
  "There goes the blade.",
  "Who was the old man?",
] as const;
const HINT = "Four of his memories hold this room.";

/** What the page says after so many are gone, and what the button does next. */
export const says = (gone: number): string =>
  gone ? `${BURNS[gone - 1]} burned. ${LOST[gone - 1]}` : HINT;
export const next = (gone: number): string => (gone < BURNS.length ? "Burn a memory" : "Remember");

export class Burn {
  private gone = 0;
  private readonly burnt = BURNS.map(() => 0);
  private last = performance.now();
  private readonly calm = matchMedia("(prefers-reduced-motion: reduce)");
  private readonly says = document.getElementById("burnt")!;

  constructor(
    private readonly button: HTMLElement,
    private readonly hall: () => Hall | undefined,
  ) {
    button.addEventListener("click", () => {
      if (scrollY > innerHeight / 2) scrollTo({ top: 0 });
      this.set(this.gone < BURNS.length ? this.gone + 1 : 0);
    });
    if (location.hash === HASH) this.set(1);
    requestAnimationFrame(this.frame);
  }

  private set(gone: number): void {
    this.gone = gone;
    this.button.textContent = next(gone);
    this.says.textContent = says(gone);
    const { pathname, search } = location;
    history.replaceState(history.state, "", pathname + search + (gone ? HASH : ""));
  }

  private readonly frame = (now: number): void => {
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    // The next project, and every other page, have all their colours.
    const here = this.button.isConnected;
    const past = document.getElementById("next")?.getBoundingClientRect().top ?? Infinity;
    const gone = here && past > innerHeight / 2 ? this.gone : 0;
    this.burnt.forEach((is, i) => {
      const goal = i < gone ? 1 : 0;
      const step = this.calm.matches ? 1 : dt / (goal ? BURNING : BACK);
      this.burnt[i] = is < goal ? Math.min(is + step, 1) : Math.max(is - step, goal);
    });
    const hall = this.hall();
    hall?.forget(this.burnt, hall.see(...FIRST));
    if (!here && (!hall || this.burnt.every((is) => is === 0))) return;
    if (hall) requestAnimationFrame(this.frame);
    else setTimeout(requestAnimationFrame, LATER, this.frame);
  };
}
