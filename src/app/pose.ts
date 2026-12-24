/** Visitors take the figure of AAA Studio by its hands and feet, make two poses, and see the way between. */
import {
  fold,
  GRIPS,
  gripAt,
  HELLO,
  inHall,
  liftOf,
  numbersOf,
  reach,
  unfold,
  type Pose,
  type Side,
} from "../hall/forms/pose";
import type { KnobBar } from "./knob";
import "./pose.css";

const HASH = "#pose";
/** The frames of the loop on which the two poses stand. The others lie between them. */
const KEYS = [0, 12];
/** Seconds in which the walk gives way to the poses. */
const TURNS = 0.2;
/** Metres of the figure for one press of an arrow key. */
const STEP = 0.04;
/** Milliseconds between the poses for whoever wants no motion, and until a button says its name again. */
const [STILL, SAID] = [900, 2000];
/** Milliseconds until the next look for the hall. */
const LATER = 200;
/** Pixels at the top that belong to the menu, and half a grip. A hand beyond the edge is taken from there. */
const [MENU, HALF] = [98, 22];

const SAYS = {
  start: "Drag a hand, a foot or the head.",
  next: "Now change Pose 2, or press Play.",
  play: "24 frames, drawn between your two poses.",
};

const touch = matchMedia("(pointer: coarse)");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

/** Outlives a page, so that a pose is still there when somebody comes back. */
let poses: [Pose, Pose] = [HELLO[0], HELLO[1]];

export class Poser {
  open = false;
  private readonly panel = document.getElementById("poser")!;
  private readonly moves = document.getElementById("moves")!;
  private readonly says = this.panel.querySelector<HTMLElement>('[role="status"]')!;
  private readonly buttons = [...this.panel.querySelectorAll("button")];
  private readonly layer = document.createElement("div");
  private readonly grips: HTMLButtonElement[];
  private posed = 0;
  private last = 0;
  private flip = 0;
  private touched = false;
  /** What the hand holds, how far beside its middle, and how high the figure stood then. */
  private drag: { grip: number; dx: number; dy: number; lift: number } | undefined;

  constructor(
    private readonly bar: KnobBar,
    private readonly way: HTMLElement,
  ) {
    this.layer.id = "grips";
    this.grips = GRIPS.map(({ name }, grip) => this.grip(name, grip));
    this.layer.append(...this.grips);
    const does: Record<string, () => void> = {
      one: () => this.show(0),
      two: () => this.show(1),
      play: () => this.play(),
      copy: () => void this.send(),
    };
    for (const button of this.buttons) button.addEventListener("click", does[button.name]!);
    const shared = unfold(location.hash.slice(HASH.length + 1));
    if (shared) {
      poses = shared;
      this.touched = true;
    }
    this.turn();
    // Somebody sent it to be seen.
    if (shared) this.play();
  }

  /** Opens the tool, or lets the figure walk on. */
  turn(): void {
    this.open = !this.open;
    this.way.textContent = this.open ? "Done" : "Pose it";
    this.way.ariaPressed = String(this.open);
    this.panel.hidden = !this.open;
    this.moves.hidden = this.open;
    if (!this.open) {
      this.stop();
      this.bar.hold();
      this.write("");
      return;
    }
    if (scrollY > innerHeight / 2) scrollTo({ top: 0 });
    document.body.append(this.layer);
    this.show(0);
    this.write(this.touched ? `=${fold(poses)}` : "");
    this.last = performance.now();
    requestAnimationFrame(this.frame);
  }

  private show(at: number): void {
    this.stop();
    this.says.textContent = SAYS.start;
    this.bar.hold(KEYS[at]);
  }
  private stop(): void {
    clearInterval(this.flip);
    this.flip = 0;
  }
  private play(): void {
    this.stop();
    this.says.textContent = SAYS.play;
    if (!calm.matches) return this.bar.hold();
    const flip = () => {
      const { held } = this.bar;
      // Somebody took the slider.
      if (this.flip && !KEYS.includes(held!)) return this.stop();
      this.bar.hold(held === KEYS[1] ? KEYS[0] : KEYS[1]);
    };
    flip();
    this.flip = window.setInterval(flip, STILL);
  }

  /** Which of the two poses stands there now, to be changed. */
  private get at(): number {
    return this.flip ? -1 : KEYS.indexOf(this.bar.held ?? -1);
  }

  private readonly frame = (now: number): void => {
    if (!this.way.isConnected) return this.layer.remove();
    const hall = this.bar.hall();
    // An address can open the tool before the hall stands.
    if (!hall) return void setTimeout(requestAnimationFrame, LATER, this.frame);
    const share = calm.matches ? 1 : 1 - Math.exp(-(now - this.last) / 1000 / TURNS);
    this.last = now;
    this.posed += (Number(this.open) - this.posed) * share;
    if (!this.open && this.posed < 0.01) this.posed = 0;
    hall.turn(this.bar.held, undefined, numbersOf(poses, this.posed));
    const { at } = this;
    for (const button of this.buttons)
      if (button.name !== "copy")
        button.ariaPressed = String(["play", "one", "two"][at + 1] === button.name);

    // They belong to a figure that stands still, and is not covered by the page.
    const there = this.open && at >= 0 && this.panel.getBoundingClientRect().bottom > 0;
    this.layer.hidden = !there || this.posed < 0.9;
    if (!this.layer.hidden) this.place(at);
    if (!this.open && !this.posed) return this.layer.remove();
    requestAnimationFrame(this.frame);
  };

  /** Puts the grips on the hands and feet that they hold. */
  private place(at: number): void {
    const pose = poses[at]!;
    const lift = liftOf(pose);
    this.grips.forEach((button, grip) => {
      const { x, y } = this.see(grip, gripAt(pose, grip), lift);
      const left = Math.min(innerWidth - HALF, Math.max(HALF, x)).toFixed(1);
      const top = Math.max(MENU, y).toFixed(1);
      button.style.transform = `translate(${left}px, ${top}px) translate(-50%, -50%)`;
    });
  }
  private see(grip: number, place: Side, lift: number): { x: number; y: number } {
    return this.bar.hall()!.see(...inHall(GRIPS[grip]!.x, place, lift));
  }

  private grip(name: string, grip: number): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";
    button.ariaLabel = `${name}. The arrow keys move it.`;
    button.addEventListener("pointerdown", (e) => {
      if (e.button || this.at < 0) return;
      button.setPointerCapture(e.pointerId);
      const pose = poses[this.at]!;
      const lift = liftOf(pose);
      const { x, y } = this.see(grip, gripAt(pose, grip), lift);
      this.drag = { grip, dx: x - e.clientX, dy: y - e.clientY, lift };
    });
    button.addEventListener("pointermove", (e) => {
      if (this.drag?.grip === grip) this.pull(e.clientX, e.clientY);
    });
    const drop = () => {
      if (this.drag?.grip !== grip) return;
      this.drag = undefined;
      this.keep();
    };
    button.addEventListener("pointerup", drop);
    button.addEventListener("pointercancel", drop);
    button.addEventListener("keydown", (e) => {
      const [up, ahead] = {
        ArrowUp: [1, 0],
        ArrowDown: [-1, 0],
        // It looks to the left.
        ArrowLeft: [0, 1],
        ArrowRight: [0, -1],
      }[e.key] ?? [0, 0];
      const { at } = this;
      if ((!up && !ahead) || at < 0) return;
      // The same keys turn the hall.
      e.stopPropagation();
      e.preventDefault();
      const [y, z] = gripAt(poses[at]!, grip);
      this.bend(at, reach(poses[at]!, grip, [y + up! * STEP, z + ahead! * STEP]));
      this.keep();
    });
    return button;
  }

  /** Looks for the place in the plane of the joints that lies under the hand, in three guesses. */
  private pull(x: number, y: number): void {
    const { at, drag } = this;
    if (!drag || at < 0) return;
    const { grip, lift } = drag;
    const goal = [x + drag.dx, y + drag.dy] as const;
    let place = gripAt(poses[at]!, grip);
    for (let guess = 0; guess < 3; guess++) {
      const here = this.see(grip, place, lift);
      const up = this.see(grip, [place[0] + 0.01, place[1]], lift);
      const ahead = this.see(grip, [place[0], place[1] + 0.01], lift);
      const [a, b] = [up.x - here.x, ahead.x - here.x];
      const [c, d] = [up.y - here.y, ahead.y - here.y];
      const area = a * d - b * c;
      // Seen from straight ahead, the plane is a line.
      if (Math.abs(area) < 0.05) break;
      const [right, down] = [goal[0] - here.x, goal[1] - here.y];
      place = [
        place[0] + ((d * right - b * down) / area) * 0.01,
        place[1] + ((a * down - c * right) / area) * 0.01,
      ];
    }
    this.bend(at, reach(poses[at]!, grip, place));
  }

  private bend(at: number, pose: Pose): void {
    poses = at ? [poses[0], pose] : [pose, poses[1]];
    this.touched = true;
  }
  private keep(): void {
    if (this.at === 0) this.says.textContent = SAYS.next;
    this.write(`=${fold(poses)}`);
  }

  private write(what: string): void {
    const { pathname, search } = location;
    history.replaceState(history.state, "", pathname + search + (this.open ? HASH + what : ""));
  }

  private async send(): Promise<void> {
    const button = this.buttons.find(({ name }) => name === "copy")!;
    const url = `${location.href.replace(/#.*/, "")}${HASH}=${fold(poses)}`;
    try {
      if (touch.matches && navigator.share)
        return await navigator.share({ text: "I made this figure move.", url });
      await navigator.clipboard.writeText(url);
      button.textContent = "Copied";
    } catch (error) {
      // Whoever closes the sheet of the phone has changed their mind.
      if ((error as Error).name === "AbortError") return;
      button.textContent = "Not copied";
    }
    setTimeout(() => (button.textContent = "Copy link"), SAID);
  }
}
