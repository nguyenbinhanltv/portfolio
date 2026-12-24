/** The page of problems: one of them is open, and what solved it can be tried, with it and without it. */
import { STANDARD } from "./scene";
import { fadeAbove } from "./list";
import { figure, hurts, type Measure, measured, OVER, readTrial, type Trial } from "./trial";

/** With less motion the hall changes in the dark. */
const DARK = 160;
/** An address can come before the hall. Nobody would see the trial then, but nobody waits forever. */
const [LOOK, LATE] = [200, 6000];
const calm = matchMedia("(prefers-reduced-motion: reduce)");

class Problems {
  private readonly links: HTMLAnchorElement[];
  private readonly answers: HTMLElement[];
  private readonly lines: HTMLElement[];
  private running: { button: HTMLButtonElement; frame: number } | undefined;
  private timer = 0;

  constructor(private readonly section: HTMLElement) {
    this.links = [...section.querySelectorAll<HTMLAnchorElement>(".names a")];
    this.answers = [...section.querySelectorAll<HTMLElement>(".answer")];
    this.lines = [...section.querySelectorAll<HTMLElement>("h1, li")];
    for (const link of this.links)
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        // Nothing moves, so there is no place on the page to go to, and no step to come back from.
        e.preventDefault();
        this.open(link.hash.slice(1));
        history.replaceState(history.state, "", link.hash);
      });
    for (const button of section.querySelectorAll<HTMLButtonElement>(".sides button"))
      button.addEventListener("click", () => {
        this.run(button);
        const { id } = button.closest<HTMLElement>(".answer")!.dataset;
        history.replaceState(history.state, "", `#${id}=${button.dataset.way}`);
      });
  }

  /** Follows the address, on arrival and when somebody changes it. */
  read(): void {
    const asked = readTrial(location.hash);
    if (!asked || !this.open(asked.problem)) return;
    const { way } = asked;
    const button = way && this.answer.querySelector<HTMLButtonElement>(`[data-way="${way}"]`);
    if (!button) return;
    const since = performance.now();
    const look = () => {
      const stands = !document.querySelector<HTMLButtonElement>("#print")!.hidden;
      if (stands || performance.now() - since > LATE) this.run(button);
      else this.timer = window.setTimeout(look, LOOK);
    };
    look();
  }

  /** On upright phones the words fade before they reach the picture. */
  scroll(): void {
    fadeAbove(this.lines);
  }

  private get answer(): HTMLElement {
    return this.answers.find((a) => a.matches(".on"))!;
  }

  private open(id: string): boolean {
    const next = this.answers.find((a) => a.dataset.id === id);
    if (!next) return false;
    clearTimeout(this.timer);
    if (next === this.answer) return true;
    this.stop();
    for (const answer of this.answers) answer.classList.toggle("on", answer === next);
    for (const link of this.links)
      if (link.hash === `#${id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    const { system, focus } = next.dataset;
    const other = system !== this.section.dataset.system;
    Object.assign(this.section.dataset, { system, focus });
    const show = () => {
      if (this.section.isConnected)
        this.section.dispatchEvent(new Event("stand", { bubbles: true }));
    };
    if (!other || !calm.matches) show();
    else {
      document
        .getElementById("stage")!
        .animate({ opacity: [1, 0, 0, 1] }, { duration: DARK * 3, easing: "ease" });
      this.timer = window.setTimeout(show, DARK);
    }
    return true;
  }

  /** Plays one of the two ways in the hall, and counts along. */
  private run(button: HTMLButtonElement): void {
    this.stop();
    const { answer } = this;
    const { system, measure } = answer.dataset as { system: string; measure: Measure };
    const trial: Trial = { system, ...JSON.parse(button.dataset.trial!) };
    for (const b of answer.querySelectorAll("button"))
      b.setAttribute("aria-pressed", String(b === button));
    answer.querySelector("[role=status]")!.textContent = button.dataset.says!;
    document.dispatchEvent(new CustomEvent("trial", { detail: trial }));

    const number = button.querySelector("b")!;
    let [last, at, value] = [performance.now(), 0, 0];
    const count = (now: number) => {
      if (!this.section.isConnected) return;
      // As the simulation does it: a page that nobody looks at stands still.
      at += Math.min((now - last) / 1000, 0.1);
      last = now;
      value = Math.max(value, measured(trial.world!, measure));
      number.textContent = figure(value, measure);
      number.classList.toggle("bad", hurts(value, measure));
      button.style.setProperty("--at", String(Math.min(1, at / OVER)));
      if (at >= OVER) this.stop();
      else if (this.running) this.running.frame = requestAnimationFrame(count);
    };
    button.classList.add("runs");
    this.running = { button, frame: requestAnimationFrame(count) };
  }

  /** The system goes back to an ordinary day. What it came to stays in the button. */
  stop(): void {
    clearTimeout(this.timer);
    if (!this.running) return;
    const { button, frame } = this.running;
    cancelAnimationFrame(frame);
    this.running = undefined;
    button.classList.remove("runs");
    const number = button.querySelector("b")!;
    number.textContent = number.dataset.figure!;
    number.classList.toggle("bad", button.dataset.way === "without");
    const { system } = this.answer.dataset as { system: string };
    const trial: Trial = { system, scene: STANDARD, seconds: 0 };
    document.dispatchEvent(new CustomEvent("trial", { detail: trial }));
  }
}

let page: Problems | undefined;
document.addEventListener("astro:page-load", () => {
  const section = document.querySelector<HTMLElement>("main > .problems");
  page = section ? new Problems(section) : undefined;
  page?.read();
});
// The next page may show the same system.
document.addEventListener("astro:before-preparation", () => page?.stop());
addEventListener("hashchange", () => page?.read());
addEventListener("scroll", () => page?.scroll(), { passive: true });
