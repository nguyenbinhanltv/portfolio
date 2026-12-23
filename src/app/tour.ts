import { canMend, type Controls, JOBS_PER_UNIT, type World } from "../sim/engine";
import { Twin } from "../sim/twin";
import css from "./tour.css?inline";

/** What the tour does to the hall. The page lends it these, and takes them back at the end. */
export interface Hands {
  controls: Controls;
  setLoad(load: number): void;
  /** Takes a service down, or brings it back. */
  drop(id: string): void;
  light(ids: string[]): void;
}

interface Stop {
  /** What is said there. Numbers between asterisks stand out. */
  say: (tour: Script) => string;
  load: number;
  /** Whether the workers are down. */
  down?: boolean;
  /** The parts it speaks of. */
  parts?: string[];
  seconds: number;
}

/** The service that fails, and the queue in front of it. */
const [FALLS, KEEPS] = ["work", "bull"];
/** Seconds between two steps of the slider. */
const NOTCH = 0.25;
/** Seconds that the system without the queue is ahead, or its number would come too late for hasty people. */
const AHEAD = 2;

export const STOPS: Stop[] = [
  {
    say: () => "A claims platform for about *1,500* dealerships. I lead the team of *9* behind it.",
    load: 2,
    seconds: 6.5,
  },
  {
    say: () => "Now *three times* the claims come in. New instances start by themselves.",
    load: 6,
    seconds: 8,
  },
  {
    say: () => "The workers fail. Claims still go through, and their jobs wait in a queue.",
    load: 6,
    down: true,
    parts: [KEEPS, FALLS],
    seconds: 7,
  },
  {
    say: (t) => `Without that queue, *${t.lost}%* of the claims would fail right now.`,
    load: 6,
    down: true,
    parts: [KEEPS, FALLS],
    seconds: 6,
  },
  {
    say: (t) => `The workers are back, and get through the *${t.waiting}* jobs that waited.`,
    load: 6,
    parts: [KEEPS, FALLS],
    seconds: 8,
  },
  {
    say: (t) =>
      `${t.failed < 0.001 ? "*No claim* failed." : "Hardly any claim failed."} This is what I design systems for.`,
    load: 3,
    seconds: 5,
  },
];
/** What the button on the page promises. */
export const SECONDS = STOPS.reduce((sum, { seconds }) => sum + seconds, 0);

/** Goes from stop to stop, and sees to it that the system does what is being said. */
export class Script {
  at = 0;
  /** Seconds at this stop. */
  spent = 0;
  text = "";
  private notch = 0;
  private came = 0;
  private lostHere = 0;
  private twin: Twin | undefined;

  constructor(
    private readonly world: World,
    private readonly hands: Hands,
  ) {
    for (const { id } of world.def.nodes) if (canMend(world.nodes[id]!)) hands.drop(id);
    this.go(0);
  }

  private get stop(): Stop {
    return STOPS[this.at]!;
  }
  get last(): boolean {
    return this.at === STOPS.length - 1;
  }
  /** The share of all claims so far that failed. */
  get failed(): number {
    return this.came > 0 ? this.lostHere / this.came : 0;
  }
  /** What fails without the queue, in steps of five percent. */
  get lost(): number {
    return Math.round((1 - (this.twin?.world.success ?? 1)) * 20) * 5;
  }
  get waiting(): number {
    return Math.round(this.world.waiting) * JOBS_PER_UNIT;
  }

  go(at: number): void {
    const { world, hands } = this;
    this.at = at;
    this.spent = 0;
    const { load, down, parts } = this.stop;
    const worker = world.nodes[FALLS]!;
    if (!!down !== worker.down > 0) hands.drop(FALLS);
    if (!down) this.twin = undefined;
    else if (!this.twin) {
      this.hold();
      this.twin = new Twin(world, KEEPS);
      this.twin.step({ ...hands.controls, load }, AHEAD);
    }
    hands.light(parts ?? []);
    this.text = this.stop.say(this);
  }

  /** Down for as long as the story needs it, and no longer. */
  private hold(): void {
    let left = -this.spent;
    for (let i = this.at; STOPS[i]?.down; i++) left += STOPS[i]!.seconds;
    this.world.nodes[FALLS]!.down = Math.max(0.5, left);
  }

  step(seconds: number): void {
    const { world, hands, stop } = this;
    const { controls } = hands;
    this.spent += seconds;
    this.came += controls.load * seconds;
    this.lostHere += controls.load * (1 - world.success) * seconds;
    this.notch += seconds;
    if (this.notch >= NOTCH) {
      this.notch = 0;
      const to = stop.load - controls.load;
      if (to) hands.setLoad(controls.load + Math.sign(to) * Math.min(0.5, Math.abs(to)));
    }
    if (stop.down) this.hold();
    this.twin?.step(controls, seconds);
    if (this.spent >= stop.seconds && !this.last) this.go(this.at + 1);
  }
}

const icons = {
  pause: '<path d="M4 2v10M10 2v10"/>',
  play: '<path d="m3 2 9 5-9 5z"/>',
  next: '<path d="m2 2 7 5-7 5zM12 2v10"/>',
  end: '<path d="m2 2 10 10M12 2 2 12"/>',
};
const drawn = (icon: keyof typeof icons) =>
  `<svg aria-hidden="true" viewBox="0 0 14 14">${icons[icon]}</svg>`;

/** The tour on the page: the words in place of the title, and its own buttons in place of the others. */
export class Tour {
  private readonly script: Script;
  private readonly bar = document.createElement("div");
  private readonly words = document.createElement("p");
  private readonly fills: HTMLElement[];
  private readonly pauseButton: HTMLButtonElement;
  private readonly away = new AbortController();
  private paused = false;
  private said = "";

  constructor(
    world: World,
    dock: HTMLElement,
    title: Element,
    hands: Hands,
    /** Lets time stand still, or go on. */
    private readonly halt: (still: boolean) => void,
    private readonly over: () => void,
  ) {
    this.script = new Script(world, hands);
    this.words.id = "said";
    this.words.setAttribute("role", "status");
    this.bar.id = "tour";
    this.bar.setAttribute("role", "group");
    this.bar.setAttribute("aria-label", "Tour");
    this.bar.innerHTML = `<style>${css}</style>
      <ol aria-hidden="true">${STOPS.map(() => "<li><i></i></li>").join("")}</ol>
      <button type="button" data-does="pause"></button>
      <button type="button" data-does="next" aria-label="Next">${drawn("next")}</button>
      <a class="cta" href="${import.meta.env.BASE_URL}work/">See the work</a>
      <a href="#contact">Get in touch</a>
      <button type="button" data-does="end" aria-label="End the tour">${drawn("end")}</button>`;
    this.fills = [...this.bar.querySelectorAll("i")];
    this.pauseButton = this.bar.querySelector("button")!;
    title.append(this.words);
    dock.append(this.bar);
    document.body.classList.add("touring");
    this.pause(false);
    this.show();
    this.pauseButton.focus({ preventScroll: true });
    this.listen();
    history.replaceState(history.state, "", "#tour");
  }

  private listen(): void {
    const { signal } = this.away;
    this.bar.addEventListener("click", (e) => {
      const does = (e.target as Element).closest<HTMLElement>("[data-does]")?.dataset.does;
      if (does === "pause") this.pause(!this.paused);
      if (does === "end") this.end();
      if (does !== "next" || this.script.last) return;
      this.pause(false);
      this.script.go(this.script.at + 1);
      this.show();
    });
    document.addEventListener("keydown", (e) => e.key === "Escape" && this.end(), { signal });
    // Before the address changes, or "Back" would lead to a tour that is over.
    document.addEventListener("astro:before-preparation", () => this.end(), { signal });
    // Whoever takes hold of the system goes on alone. Turning the hall is only looking around.
    let from = { x: 0, y: 0 };
    document.addEventListener(
      "pointerdown",
      ({ clientX: x, clientY: y }) => {
        from = { x, y };
      },
      { capture: true, signal },
    );
    const takes = (e: Event) => {
      const at = e.target as Element;
      if (this.bar.contains(at) || !at.closest("#dock, #labels, #hall")) return;
      const turned =
        e instanceof MouseEvent && Math.hypot(e.clientX - from.x, e.clientY - from.y) > 6;
      if (e.isTrusted && !turned) this.end();
    };
    for (const sign of ["click", "input"])
      document.addEventListener(sign, takes, { capture: true, signal });
  }

  private pause(paused: boolean): void {
    this.paused = paused;
    this.halt(paused);
    this.pauseButton.innerHTML = drawn(paused ? "play" : "pause");
    this.pauseButton.ariaLabel = paused ? "Go on" : "Pause";
  }

  step(seconds: number): void {
    if (!this.paused) this.script.step(seconds);
    this.show();
  }

  private show(): void {
    const { at, spent, text, last } = this.script;
    this.fills.forEach((fill, i) => {
      const share = i < at || last ? 1 : i > at ? 0 : Math.min(1, spent / STOPS[i]!.seconds);
      fill.style.transform = `scaleX(${share.toFixed(3)})`;
    });
    if (text === this.said) return;
    this.said = text;
    // A new element, so that it fades in.
    const line = document.createElement("span");
    text.split("*").forEach((piece, i) => {
      if (!(i % 2)) return line.append(piece);
      const number = document.createElement("b");
      number.textContent = piece;
      line.append(number);
    });
    this.words.replaceChildren(line);
    if (!last) return;
    const held = this.bar.contains(document.activeElement);
    this.bar.classList.add("last");
    if (held) this.bar.querySelector("a")!.focus({ preventScroll: true });
  }

  end(): void {
    if (this.away.signal.aborted) return;
    this.away.abort();
    const held = this.bar.contains(document.activeElement);
    this.halt(false);
    this.words.remove();
    this.bar.remove();
    document.body.classList.remove("touring");
    if (location.hash === "#tour")
      history.replaceState(history.state, "", location.pathname + location.search);
    this.over();
    if (!held) return;
    // The button of the tour is not there while something is being said in its place.
    for (const button of document.querySelectorAll<HTMLElement>("#watch, #tell button"))
      if (button.checkVisibility()) return button.focus({ preventScroll: true });
  }
}
