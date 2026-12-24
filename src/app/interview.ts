import { type Question, questions } from "../content/interview";
import { captioned, CROSS } from "./caption";
import css from "./interview.css?inline";
import shared from "./tour.css?inline";

const base = import.meta.env.BASE_URL;

/** Questions in place of the title. One press, and there is an answer while the hall shows what it means. */
export class Interview {
  private readonly bar = document.createElement("div");
  private readonly words = document.createElement("p");
  private readonly away = new AbortController();

  constructor(
    private readonly dock: HTMLElement,
    title: Element,
    /** Puts what a question is about into the hall. Without one it is as it was. */
    private readonly show: (asked?: Question) => void,
    /** The question of the address. */
    first: string,
    private readonly over: () => void,
  ) {
    this.words.id = "said";
    this.words.setAttribute("role", "status");
    this.bar.id = "tour";
    this.bar.className = "interview";
    this.bar.setAttribute("role", "group");
    this.bar.setAttribute("aria-label", "Interview");
    this.bar.innerHTML = `<style>${shared}${css}</style>
      <p>What would you like to know?</p>
      <div class="asks">
        ${questions.map(({ id, asks }) => `<button type="button" data-asks="${id}">${asks}</button>`).join("")}
        <a href="#contact">Ask your own</a>
      </div>
      <button type="button" class="next" data-does="list">Next question</button>
      <a class="more"></a>
      <button type="button" data-does="end" aria-label="End the interview">${CROSS}</button>`;
    title.append(this.words);
    dock.append(this.bar);
    document.body.classList.add("touring");
    this.listen();
    const asked = questions.find(({ id }) => id === first);
    if (asked) this.answer(asked);
    else this.list();
  }

  private listen(): void {
    const { signal } = this.away;
    this.bar.addEventListener("click", (e) => {
      const at = e.target as Element;
      const { asks, does } = at.closest<HTMLElement>("button")?.dataset ?? {};
      if (asks) this.answer(questions.find(({ id }) => id === asks)!);
      if (does === "list") this.list();
      if (does === "end") this.end();
      // The first words of it are there when the reader arrives.
      if (at.matches(".asks a"))
        void import("./letter").then(({ ask, topics }) => ask(topics().at(-1)!.text));
    });
    document.addEventListener("keydown", (e) => e.key === "Escape" && this.end(), { signal });
    // Before the address changes, or "Back" would lead to an interview that is over.
    document.addEventListener("astro:before-preparation", () => this.end(), { signal });
  }

  private turnTo(answering: boolean, hash: string): void {
    this.bar.classList.toggle("answering", answering);
    this.dock.classList.toggle("asking", !answering);
    history.replaceState(history.state, "", hash);
  }

  private list(): void {
    this.turnTo(false, "#interview");
    this.words.replaceChildren();
    this.show();
    this.bar
      .querySelector<HTMLElement>("[data-asks]:not(.asked), .asks a")!
      .focus({ preventScroll: true });
  }

  private answer(asked: Question): void {
    const { id, asks, says, to, link } = asked;
    this.turnTo(true, `#interview=${id}`);
    const question = document.createElement("small");
    question.textContent = asks;
    this.words.replaceChildren(question, captioned(says));
    const more = this.bar.querySelector<HTMLAnchorElement>(".more")!;
    more.href = base + to;
    more.textContent = link;
    this.bar.querySelector(`[data-asks="${id}"]`)!.classList.add("asked");
    this.show(asked);
    this.bar.querySelector<HTMLElement>(".next")!.focus({ preventScroll: true });
  }

  /** The visitor asks and the hall answers, so there is nothing to count. */
  step(): void {}

  end(): void {
    if (this.away.signal.aborted) return;
    this.away.abort();
    const held = this.bar.contains(document.activeElement);
    this.words.remove();
    this.bar.remove();
    this.dock.classList.remove("asking");
    document.body.classList.remove("touring");
    if (location.hash.startsWith("#interview"))
      history.replaceState(history.state, "", location.pathname + location.search);
    this.over();
    if (!held) return;
    // Its button is not there while something is being said in its place.
    ["#ask", "#tell button"]
      .map((name) => document.querySelector<HTMLElement>(name)!)
      .find((button) => button.checkVisibility())
      ?.focus({ preventScroll: true });
  }
}
