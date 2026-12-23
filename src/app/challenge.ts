import type { World } from "../sim/engine";
import { captioned, CROSS } from "./caption";
import { type Fists, HITS, Round, RULES, SECONDS, verdict } from "./round";
import { Story } from "./story";
import css from "./challenge.css?inline";
import shared from "./tour.css?inline";

export { RULES };

const NOTE = 3;

/** Can you make claims fail? Three hits on the running system, and the hall counts what they cost. */
export class Challenge {
  private round!: Round;
  private story!: Story;
  private readonly bar = document.createElement("div");
  private readonly words = document.createElement("p");
  private readonly away = new AbortController();
  private said = "";
  private done = false;
  /** Seconds for which a note stays, before the hall has the word again. */
  private noted = 0;

  constructor(
    private readonly world: World,
    private readonly dock: HTMLElement,
    title: Element,
    private readonly fists: Fists & {
      /** Sets up the system as it was before anybody touched it, with the controls of the challenge. */
      reset(): void;
    },
    private readonly press: "Click" | "Tap",
    private readonly goal: number,
    private readonly over: () => void,
  ) {
    this.words.id = "said";
    this.words.setAttribute("role", "status");
    this.bar.id = "tour";
    this.bar.className = "challenge";
    this.bar.setAttribute("role", "group");
    this.bar.setAttribute("aria-label", "Challenge");
    this.bar.innerHTML = `<style>${shared}${css}</style>
      <dl>
        <div><dt>Hits</dt><dd></dd></div>
        <div><dt>Failed</dt><dd></dd></div>
        <div><dt>Time</dt><dd></dd></div>
      </dl>
      <button type="button" class="cta" data-does="again">Try again</button>
      <button type="button" data-does="send">Send it</button>
      <a href="${import.meta.env.BASE_URL}work/${world.def.slug}/#what-if">What caught it</a>
      <button type="button" data-does="end" aria-label="End the challenge">${CROSS}</button>`;
    // Its button goes. Whoever pressed it with a key goes on from here.
    const held = document.activeElement?.matches("#dare");
    title.append(this.words);
    dock.append(this.bar);
    document.body.classList.add("touring");
    this.setControls(true);
    this.listen();
    history.replaceState(history.state, "", goal ? `#challenge=${goal}` : "#challenge");
    this.begin();
    if (held) this.close.focus({ preventScroll: true });
  }

  private get close(): HTMLElement {
    return this.bar.querySelector('[data-does="end"]')!;
  }

  /** The load and the switches are the same for everybody. */
  private setControls(fixed: boolean): void {
    for (const label of this.dock.querySelectorAll<HTMLElement>(":scope > label"))
      label.inert = fixed;
  }

  private begin(): void {
    this.done = false;
    this.bar.classList.remove("last");
    this.fists.reset();
    this.round = new Round(this.world, this.fists);
    this.story = new Story(this.world, RULES, this.press);
    this.say(
      this.goal
        ? `Somebody made *${this.goal}* claims fail. Can you do more with *${HITS}* hits? ${this.press} any shape.`
        : `Can you make claims fail? You have *${HITS}* hits and *${SECONDS}* seconds. ${this.press} any shape.`,
    );
    this.count();
  }

  private listen(): void {
    const { signal } = this.away;
    this.bar.addEventListener("click", (e) => {
      const button = (e.target as Element).closest<HTMLElement>("[data-does]");
      const does = button?.dataset.does;
      if (does === "end") this.end();
      if (does === "send") void this.send(button!);
      if (does !== "again") return;
      this.begin();
      // The button has gone. Whoever uses keys goes on from here.
      this.close.focus({ preventScroll: true });
    });
    document.addEventListener("keydown", (e) => e.key === "Escape" && this.end(), { signal });
    // Before the address changes, or "Back" would lead to a challenge that is over.
    document.addEventListener("astro:before-preparation", () => this.end(), { signal });
  }

  /** A shape was pressed. */
  hit(id: string): void {
    const { round, world } = this;
    if (this.done) return;
    this.noted = 0;
    if (round.hit(id)) return this.count();
    const { label, kind } = world.def.nodes.find((n) => n.id === id)!;
    if (kind === "client" || kind === "device") {
      this.say(`Claims come from the ${label.toLowerCase()}. Hit what stands behind it.`);
      this.noted = NOTE;
    }
  }

  step(seconds: number): void {
    if (this.done) return;
    const { round } = this;
    round.step(seconds);
    this.noted -= seconds;
    const line = round.begun && this.story.step(RULES, seconds);
    if (line && this.noted <= 0) this.say(line.text);
    this.count();
    if (!round.over) return;
    this.done = true;
    const held = this.bar.contains(document.activeElement);
    this.say(verdict(round, this.goal));
    this.bar.classList.add("last");
    const none = Math.round(round.failed) < 1;
    this.bar.querySelector<HTMLElement>('[data-does="send"]')!.hidden = none;
    if (held) this.bar.querySelector<HTMLElement>(".cta")!.focus({ preventScroll: true });
  }

  private count(): void {
    const { hits, failed, left } = this.round;
    const now = [`${hits} of ${HITS}`, String(Math.round(failed)), `${Math.ceil(left)} s`];
    this.bar.querySelectorAll("dd").forEach((el, i) => {
      if (el.textContent !== now[i]) el.textContent = now[i]!;
    });
    this.bar.classList.toggle("fails", failed >= 1);
  }

  private say(text: string): void {
    if (text === this.said) return;
    this.said = text;
    this.words.replaceChildren(captioned(text));
  }

  /** Hands the result on, with a link that lets somebody else try. */
  private async send(button: HTMLElement): Promise<void> {
    const failed = Math.round(this.round.failed);
    const text = `I made ${failed} claims fail with ${HITS} hits. Can you do more?`;
    const url = `${location.origin}${location.pathname}#challenge=${failed}`;
    try {
      if (this.press === "Tap" && navigator.share) return await navigator.share({ text, url });
      await navigator.clipboard.writeText(`${text} ${url}`);
      button.textContent = "Copied";
    } catch (error) {
      // Whoever closes the sheet of the phone has changed their mind.
      if ((error as Error).name === "AbortError") return;
      button.textContent = "Not copied";
    }
    setTimeout(() => (button.textContent = "Send it"), 2500);
  }

  end(): void {
    if (this.away.signal.aborted) return;
    this.away.abort();
    const held = this.bar.contains(document.activeElement);
    this.words.remove();
    this.bar.remove();
    this.setControls(false);
    document.body.classList.remove("touring");
    if (location.hash.startsWith("#challenge"))
      history.replaceState(history.state, "", location.pathname + location.search);
    this.over();
    if (!held) return;
    for (const button of document.querySelectorAll<HTMLElement>("#dare, #tell button"))
      if (button.checkVisibility()) return button.focus({ preventScroll: true });
  }
}
