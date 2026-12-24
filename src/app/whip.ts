/** Visitors take the whip of the dev in their hand, or let him crack it. The robot types faster. */
import { inReach, Lash } from "../hall/forms/lash";
import { HAND } from "../hall/forms/loop";
import type { Hall } from "../hall/hall";
import "./pose.css";

const HASH = "#crack";
/** Depth of the hand in the hall. */
const NEAR = 0.26;
/** Seconds of one jump, its height in metres, and until the shock is over, more or less. */
const [JUMP, HIGH, SHOCK] = [0.42, 0.34, 0.5];
/** Seconds after which it is calm again, and a new row of cracks begins. The same as in the app. */
const CALM = 4;
/** Cracks in a row that overclock the robot. */
const MOST = 5;
/** How much faster it types with each of them, in radians a second. */
const FASTER = 9;
/** Milliseconds until the dev shows how it is done, and until the next look for the hall. */
const [SHOWS, LATER] = [2600, 200];
/** Pixels at the top that belong to the menu, and half a grip. */
const [MENU, HALF] = [98, 22];
/** One hundredth of a metre, to feel how far a pixel is. */
const FEEL = 0.01;

const HINT = "Hold the orange dot and flick it.";

const calm = matchMedia("(prefers-reduced-motion: reduce)");

/** What the page says after so many cracks in a row. */
export const says = (row: number): string =>
  !row
    ? HINT
    : row >= MOST
      ? "Overclocked!"
      : row > 1
        ? `Combo ×${row}. It types faster.`
        : "It types faster.";

export class Whip {
  private readonly lash = new Lash();
  private readonly grip = document.createElement("button");
  private readonly layer = document.createElement("div");
  private readonly says = document.getElementById("cracks")!;
  private readonly numbers = new Float32Array(this.lash.at.length + 8);
  private last = performance.now();
  private held = false;
  private goal: readonly [number, number] = HAND;
  private row = 0;
  private since = 99;
  private typed = 0;
  private from = { x: 0, y: 0 };

  constructor(
    private readonly button: HTMLElement,
    private readonly hall: () => Hall | undefined,
  ) {
    this.layer.id = "grips";
    this.layer.append(this.grip);
    this.grip.type = "button";
    // The button above does the same for whoever cannot drag.
    this.grip.tabIndex = -1;
    this.grip.ariaHidden = "true";
    document.body.append(this.layer);
    button.addEventListener("click", () => this.crack());
    this.listen();
    const asked = location.hash === HASH;
    if (asked) scrollTo({ top: 0 });
    if (asked || !calm.matches)
      setTimeout(() => button.isConnected && !this.row && !this.held && this.crack(), SHOWS);
    requestAnimationFrame(this.frame);
  }

  /** The dev swings it himself. With less motion there is only what comes of it. */
  private crack(): void {
    if (scrollY > innerHeight / 2) scrollTo({ top: 0 });
    if (calm.matches) this.heard();
    else this.lash.swing();
  }

  private heard(): void {
    this.row = this.since < CALM ? this.row + 1 : 1;
    this.since = 0;
    this.says.textContent = says(this.row);
  }

  private listen(): void {
    const { grip } = this;
    grip.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      grip.setPointerCapture(e.pointerId);
      this.held = true;
      this.lash.take();
      const at = this.see(this.goal)!;
      this.from = { x: at.x - e.clientX, y: at.y - e.clientY };
    });
    grip.addEventListener("pointermove", (e) => {
      if (this.held) this.pull(e.clientX + this.from.x, e.clientY + this.from.y);
    });
    const drop = () => {
      this.held = false;
      this.goal = HAND;
    };
    grip.addEventListener("pointerup", drop);
    grip.addEventListener("pointercancel", drop);
  }

  private see([x, y]: readonly [number, number]) {
    return this.hall()?.see(x, y, NEAR);
  }

  /** The place in the plane of the whip that lies under the pointer, in two guesses. */
  private pull(x: number, y: number): void {
    let [a, b] = this.goal;
    for (let guess = 0; guess < 2; guess++) {
      const [here, right, up] = [
        this.see([a, b]),
        this.see([a + FEEL, b]),
        this.see([a, b + FEEL]),
      ];
      if (!here || !right || !up) return;
      const [xx, xy, yx, yy] = [right.x - here.x, up.x - here.x, right.y - here.y, up.y - here.y];
      const area = xx * yy - xy * yx;
      if (Math.abs(area) < 1e-4) return;
      a += ((yy * (x - here.x) - xy * (y - here.y)) / area) * FEEL;
      b += ((xx * (y - here.y) - yx * (x - here.x)) / area) * FEEL;
    }
    this.goal = inReach([a, b]);
  }

  private readonly frame = (now: number): void => {
    const { lash, numbers, layer } = this;
    if (!this.button.isConnected) return layer.remove();
    const hall = this.hall();
    layer.hidden = !hall;
    if (!hall) return void setTimeout(requestAnimationFrame, LATER, this.frame);
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    this.since += dt;
    const cracked = !calm.matches && lash.step(dt, this.goal);
    if (cracked) this.heard();
    if (this.since > CALM && this.row) {
      this.row = 0;
      this.says.textContent = says(0);
    }
    this.typed += dt * FASTER * Math.min(this.row, MOST);
    const jump = calm.matches ? 1 : Math.min(this.since / JUMP, 1);
    numbers.set(lash.at);
    const shock = Math.exp(-Math.max(this.since - JUMP, 0) / (SHOCK / 3));
    numbers.set(
      [
        4 * jump * (1 - jump) * HIGH,
        this.typed,
        calm.matches ? 9 : this.since,
        shock,
        ...lash.struck,
      ],
      lash.at.length,
    );
    hall.swing(numbers, cracked);

    const there = this.button.getBoundingClientRect().bottom > 0;
    layer.hidden = !there || calm.matches;
    if (there) {
      const { x, y } = this.see([lash.at[0]!, lash.at[1]!])!;
      const left = Math.min(innerWidth - HALF, Math.max(HALF, x)).toFixed(1);
      this.grip.style.transform = `translate(${left}px, ${Math.max(MENU, y).toFixed(1)}px) translate(-50%, -50%)`;
    }
    requestAnimationFrame(this.frame);
  };
}
