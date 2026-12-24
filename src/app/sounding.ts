import type { Heard } from "../sound/heard";
import { RATE } from "../sound/rate";
import type { Sound } from "../sound/sound";

/** Seconds in which it comes up, and goes. */
const UP = 1.6;
const DOWN = 0.5;

/**
 * The button for the sound of the hall. There is none until somebody asks for it: nothing is loaded, and
 * no page ever begins to sound by itself. Once on, it stays on from page to page.
 */
export class Sounding {
  private ctx: AudioContext | undefined;
  private sound: Sound | undefined;
  private on = false;
  private rest: ReturnType<typeof setTimeout> | undefined;
  private heard: Heard | undefined;

  constructor(private readonly button: HTMLButtonElement) {
    button.addEventListener("click", () => void this.turn(!this.on));
    // A tab in the background is quiet.
    document.addEventListener("visibilitychange", () => {
      this.hush(document.hidden);
    });
  }

  /** While something else sounds, or nobody listens. */
  hush(quiet: boolean): void {
    if (this.on) void (quiet ? this.ctx?.suspend() : this.ctx?.resume());
  }

  /** There is a hall to listen to. */
  ready(): void {
    this.button.disabled = false;
  }

  /** Called once a picture. */
  step(seconds: number, listen: (out: Heard) => Heard): void {
    if (this.on && this.heard) this.sound?.hear(listen(this.heard), seconds);
  }

  private async turn(on: boolean): Promise<void> {
    this.on = on;
    this.button.setAttribute("aria-pressed", String(on));
    clearTimeout(this.rest);
    if (!on) {
      this.sound?.fade(0, DOWN);
      this.rest = setTimeout(() => void this.ctx?.suspend(), DOWN * 1500);
      return;
    }
    try {
      // Browsers only allow this inside of the click, so it comes before anything is waited for.
      this.ctx ??= new AudioContext({ latencyHint: "balanced", sampleRate: RATE });
      const awake = this.ctx.resume();
      const { Sound, silence } = await import("../sound/sound");
      await awake;
      this.sound ??= new Sound(this.ctx);
      this.heard ??= silence();
      if (this.on) this.sound.fade(1, UP);
    } catch (error) {
      console.warn("The sound could not start.", error);
      this.on = false;
      this.button.setAttribute("aria-pressed", "false");
    }
  }
}
