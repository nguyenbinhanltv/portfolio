import type { Break } from "../content/types";
import { canMend, type Controls, type World } from "../sim/engine";
import { STANDARD } from "./scene";
import type { News, Story } from "./story";

/**
 * The button that breaks something, and the words beside it for what happens then. Whoever has never
 * looked inside a system learns here what the picture means. The words come in a file of their own, once
 * the visitor has touched anything.
 */
export class Teller {
  private readonly button: HTMLButtonElement;
  private readonly words: HTMLElement;
  private world: World | undefined;
  private code: Promise<typeof import("./story")> | undefined;
  private Story: typeof Story | undefined;
  private story: Story | undefined;
  private said: News | undefined;
  /** Which of its breaks a system shows next, and the last one. */
  private turn = 0;
  private broken: Break | undefined;

  constructor(
    private readonly bar: HTMLElement,
    private readonly touch: boolean,
    private readonly onBreak: (next: Break) => void,
    onMend: (ids: string[]) => void,
  ) {
    this.button = bar.querySelector("button")!;
    this.words = bar.querySelector("p")!;
    if (touch) bar.querySelector(":scope > span")!.textContent = "or tap a name";
    this.button.addEventListener("click", () => {
      if (!this.world) return;
      const { breaks } = this.world.def;
      const down = this.down;
      if (down.length > 0) return onMend(down);
      this.hit(breaks[this.turn++ % breaks.length]!);
    });
  }

  /** Breaks this, and tells what comes of it. */
  hit(broken: Break): void {
    this.prepare();
    this.broken = broken;
    this.story?.stage(broken);
    this.onBreak(broken);
  }

  /** What is down, and could be brought back. */
  private get down(): string[] {
    const { def, nodes } = this.world!;
    return def.nodes.map((n) => n.id).filter((id) => canMend(nodes[id]!));
  }

  /** Another system stands in the hall. */
  meet(world: World): void {
    this.world = world;
    this.turn = 0;
    this.broken = undefined;
    this.begin();
  }

  private begin(): void {
    this.story =
      this.world &&
      this.Story &&
      new this.Story(this.world, STANDARD, this.touch ? "Tap" : "Click");
    if (this.broken) this.story?.stage(this.broken);
  }

  /** Fetches the words. */
  prepare(): void {
    this.code ??= Promise.all([import("./story"), import("./after.css?inline")]).then(
      ([story, { default: css }]) => {
        const style = document.createElement("style");
        style.textContent = css;
        // Not in the head, which another page replaces.
        this.bar.closest("#stage")!.append(style);
        return story;
      },
    );
    this.code.then(
      ({ Story }) => {
        if (this.Story) return;
        this.Story = Story;
        this.begin();
      },
      // Without them the button still works. The next touch tries again.
      () => (this.code = undefined),
    );
  }

  /** Nobody has to hear what a hand on a shape does: the visitor knows it by now, or there are none. */
  learned(): void {
    this.bar.classList.add("learned");
  }

  step(controls: Controls, seconds: number): void {
    if (!this.world) return;
    const label =
      this.down.length > 0 ? "Bring it back" : this.turn > 0 ? "Break more" : "Break it";
    if (this.button.textContent !== label) this.button.textContent = label;
    const line = this.story?.step(controls, seconds);
    if (line === this.said) return;
    this.said = line;
    // New elements, so that they fade in.
    const add = (name: "span" | "small", text: string) => {
      const el = document.createElement(name);
      el.textContent = text;
      this.words.append(el, " ");
    };
    this.words.replaceChildren();
    this.bar.classList.toggle("done", line?.phase === "over");
    if (!line) return;
    // On phones the controls come in now, see the home page.
    this.bar.classList.add("told");
    add("span", line.text);
    const known = this.bar.matches(".learned") && line.next?.includes("shape");
    if (line.next && !known) add("small", line.next);
  }
}
