/** Visitors send a version of a game to its players, with a fault in it or without, and past the checks. */
import type { Hall } from "../hall/hall";
import { BELT, CHECKS, TALL, THEIRS } from "../hall/forms/stops";
import { checks, says } from "../content/pipeline";
import { checking, lasts, outcomeOf, shipped, type Shipment, waiting } from "./shipping";
import "./ship.css";

/** The first fault is the one that everybody understands: a bot finds it. */
const ORDER = [1, 2, 3, 0];
/** Milliseconds until the page shows how it goes, and until the next look for the hall. */
const [SHOWS, LATER] = [2400, 200];
/** Seconds in which the old version comes back, and the next one waits on the belt. */
const [BACK, READY] = [0.6, 1.4];
/** Pixels between two frames, below which their names do not fit beside each other. */
const APART = 62;
/** Where the names stand, over the lamps and over the version that players have. */
const [OVER, ABOVE] = [BELT + TALL + 0.42, THEIRS[1] + 0.52];

const calm = matchMedia("(prefers-reduced-motion: reduce)");
const byId = (id: string) => document.getElementById(id)!;

export class Ship {
  private readonly layer = document.createElement("div");
  private readonly names: HTMLElement[];
  private readonly good = byId("good");
  private readonly skip = byId("skip");
  private readonly says = byId("said");
  private numbers = waiting();
  private shipment: Shipment | undefined;
  private since = 0;
  private sent = 0;
  private decided = false;
  private last = performance.now();
  /** Seconds since somebody called the old version back. */
  private returning: number | undefined;

  constructor(
    private readonly bad: HTMLElement,
    private readonly hall: () => Hall | undefined,
  ) {
    this.layer.id = "checks";
    this.layer.ariaHidden = "true";
    this.names = [...checks.map(({ name }) => name), "Players"].map((name) => {
      const span = document.createElement("span");
      span.textContent = name;
      return span;
    });
    this.layer.append(...this.names);
    document.body.append(this.layer);
    bad.addEventListener("click", () => this.send(ORDER[this.sent++ % ORDER.length]));
    this.good.addEventListener("click", () => (this.leaked ? this.back() : this.send(undefined)));
    this.skip.addEventListener("click", () => {
      this.skip.ariaPressed = String(!this.skipping);
      this.send(ORDER[this.sent % ORDER.length]);
    });
    if (location.hash === "#skip") this.skip.ariaPressed = "true";
    const asked = /^#(bug|skip)$/.test(location.hash);
    if (asked) scrollTo({ top: 0 });
    if (asked || !calm.matches)
      setTimeout(
        () =>
          bad.isConnected && !this.shipment && (asked || scrollY < innerHeight / 2) && bad.click(),
        SHOWS,
      );
    requestAnimationFrame(this.frame);
  }

  private get skipping(): boolean {
    return this.skip.ariaPressed === "true";
  }
  private get leaked(): boolean {
    return this.decided && outcomeOf(this.shipment!) === "leaked" && this.returning === undefined;
  }

  private send(fault: number | undefined): void {
    this.shipment = { fault, skip: this.skipping };
    this.since = calm.matches ? 99 : 0;
    this.decided = false;
    this.returning = undefined;
    this.good.textContent = "Ship it";
  }

  /** What the cluster does after `k3s.sh rollback`. */
  private back(): void {
    this.returning = calm.matches ? READY : 0;
    this.good.textContent = "Ship it";
    this.say(says.back, true);
  }

  private say(text: string, aloud: boolean): void {
    if (this.says.textContent === text) return;
    // Four questions in five seconds are for the eye.
    this.says.ariaLive = aloud ? "polite" : "off";
    this.says.textContent = text;
  }

  /** Moves everything on, and returns whether something arrived just now. */
  private step(dt: number): boolean {
    const { shipment } = this;
    if (!shipment) return false;
    if (this.returning !== undefined) {
      this.returning += dt;
      const gone = Math.min(1, this.returning / BACK);
      if (this.returning >= READY) {
        this.shipment = this.returning = undefined;
        this.numbers = waiting();
        return false;
      }
      // The version with the bug shrinks away, and the old one stands there again.
      this.numbers[12] = gone;
      this.numbers[14] = 0;
      this.numbers[15] = 1 - gone;
      this.numbers[3] = 1 - gone;
      return false;
    }
    this.since += dt;
    shipped(this.since, shipment, this.numbers);
    // A box that starts again grows out of nothing, so it does not seem to jump back.
    this.numbers[15] = Math.min(1, this.since * 5);
    if (this.decided) return false;
    if (this.since >= lasts(shipment)) {
      this.decided = true;
      const outcome = outcomeOf(shipment);
      const found = outcome === "stopped" ? `${checks[shipment.fault!]!.finds} ` : "";
      this.say(found + says[outcome], true);
      if (outcome === "leaked") this.good.textContent = "Roll back";
      return true;
    }
    const i = checking(this.since, shipment);
    if (i !== undefined) this.say(checks[i]!.asks, false);
    else if (this.since < 0.3)
      this.say(shipment.skip ? "No checks this time." : "On its way.", false);
    return false;
  }

  private readonly frame = (now: number): void => {
    const { layer } = this;
    if (!this.bad.isConnected) return layer.remove();
    const hall = this.hall();
    layer.hidden = !hall;
    if (!hall) return void setTimeout(requestAnimationFrame, LATER, this.frame);
    const arrived = this.step(Math.min((now - this.last) / 1000, 0.05));
    this.last = now;
    hall.ship(this.numbers, arrived);
    const there = this.bad.getBoundingClientRect().bottom > 0;
    layer.classList.toggle("away", !there);
    if (there) this.label(hall);
    requestAnimationFrame(this.frame);
  };

  private label(hall: Hall): void {
    const now = this.shipment && checking(this.since, this.shipment);
    const [a, b] = [hall.see(CHECKS[0], OVER, 0), hall.see(CHECKS[1], OVER, 0)];
    this.layer.classList.toggle("tight", b.x - a.x < APART);
    this.names.forEach((name, i) => {
      const check = i < CHECKS.length;
      const { x, y } = check ? hall.see(CHECKS[i]!, OVER, 0) : hall.see(THEIRS[0], ABOVE, 0);
      name.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      const no = check ? this.numbers[8 + i]! < 0 : this.numbers[14]! > 0.5;
      name.classList.toggle("no", no);
      name.classList.toggle("on", no || i === now || (!check && this.decided));
    });
  }
}
