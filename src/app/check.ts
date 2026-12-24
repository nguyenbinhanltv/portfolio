/** Five questions about the platform of the visitor, in place of what the page says about mine. */
import {
  type Answer,
  message,
  named,
  readCheck,
  risks,
  verdict,
  writeCheck,
  type Risk,
} from "../content/check";
import { ask, CALL } from "./letter";

const base = import.meta.env.BASE_URL;
/** Two quick presses are one answer, not the answer to two questions. */
const PAUSE = 250;

function make<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  ...inside: (string | Node)[]
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.append(...inside);
  return element;
}

class Check {
  private readonly box = make("div", "check");
  private answers: Answer[] = [];
  private since = 0;

  constructor(
    private readonly section: HTMLElement,
    private readonly ways: HTMLAnchorElement[],
  ) {
    const { box } = this;
    box.hidden = true;
    box.role = "group";
    box.ariaLabel = "Check your platform";
    box.addEventListener("keydown", (e) => e.key === "Escape" && this.close());
    section.firstElementChild!.append(box);
    for (const way of ways)
      way.addEventListener("click", (e) => {
        e.preventDefault();
        this.open([]);
      });
    const read = () => {
      if (!section.isConnected) return removeEventListener("hashchange", read);
      const asked = readCheck(location.hash);
      if (asked) this.open(asked);
    };
    addEventListener("hashchange", read);
    read();
  }

  private open(answers: Answer[]): void {
    const { box, section } = this;
    // The heading stays where it is while the questions change.
    if (box.hidden) box.style.minHeight = `${this.room()}px`;
    section.classList.add("checking");
    box.hidden = false;
    this.turnTo(answers);
    section.scrollIntoView({ block: "start" });
  }
  /** How high the words are that make room for it. */
  private room(): number {
    const heading = this.section.querySelector("h2")!.getBoundingClientRect();
    return Math.round(
      this.section.firstElementChild!.getBoundingClientRect().bottom - heading.bottom - 16,
    );
  }
  private close(): void {
    this.section.classList.remove("checking");
    this.box.hidden = true;
    history.replaceState(history.state, "", location.pathname + location.search);
    this.ways.at(-1)!.focus({ preventScroll: true });
  }

  /** The next question, or the result once all of them have an answer. */
  private turnTo(answers: Answer[]): void {
    this.answers = answers;
    history.replaceState(history.state, "", writeCheck(answers));
    const risk = risks[answers.length];
    const first = make("p", risk ? "asks" : "verdict", risk ? risk.asks : verdict(answers));
    first.tabIndex = -1;
    this.box.replaceChildren(this.marks(), first, ...(risk ? this.ask(risk) : this.tell()));
    // Whoever listens hears the question, and the next Tab is its first answer.
    first.focus({ preventScroll: true });
    // The result is higher than a question, and all of it should be in view.
    if (!risk) this.section.scrollIntoView({ block: "start", behavior: "instant" });
  }

  /** A line for each question: white holds, amber fails, and a gap in it is not known. */
  private marks(): HTMLElement {
    const { answers } = this;
    const lines = make(
      "span",
      "marks",
      ...risks.map((_, i) => make("i", answers[i] ?? (i === answers.length ? "now" : ""))),
    );
    lines.ariaHidden = "true";
    const count = answers.length < risks.length ? `${answers.length + 1} of ${risks.length}` : "";
    return make("p", "count", lines, count || "Your platform");
  }

  private ask({ asks, fails, holds }: Risk): HTMLElement[] {
    const answer = (name: string, said: Answer) =>
      this.button(name, "", () => this.turnTo([...this.answers, said]));
    const answers = make(
      "div",
      "tries",
      answer(fails, "n"),
      answer(holds, "y"),
      answer("Not sure", "u"),
    );
    answers.role = "group";
    answers.ariaLabel = asks;
    const back = this.answers.length
      ? this.button("Back", "quiet", () => this.turnTo(this.answers.slice(0, -1)))
      : this.button("Close", "quiet", () => this.close());
    return [answers, back];
  }

  private tell(): HTMLElement[] {
    const { answers } = this;
    const rows = risks.flatMap(({ name, advice, to }, i) => {
      if (answers[i] === "y") return [];
      const link = make("a", "", name);
      link.href = base + to;
      const state = make("small", answers[i]!, answers[i] === "n" ? "Would fail" : "Find out");
      return [make("li", "", link, state, make("p", "", advice))];
    });
    const holds = named(answers, "y");
    const way = make("a", "cta main", rows.length ? "Ask about it" : "Break mine");
    way.href = rows.length ? "#contact" : `${base}#challenge`;
    if (rows.length) way.addEventListener("click", () => ask(message(answers, CALL)));
    const said = rows.length
      ? [make("ul", "proof pairs", ...rows), ...(holds ? [make("p", "", `Holds: ${holds}.`)] : [])]
      : [make("p", "", "Mine should too. You have three hits to prove me wrong.")];
    return [
      ...said,
      make(
        "p",
        "actions",
        way,
        this.button("Start again", "quiet", () => this.turnTo([])),
        this.button("Close", "quiet", () => this.close()),
      ),
    ];
  }

  private button(name: string, className: string, does: () => void): HTMLButtonElement {
    const button = make("button", className, name);
    button.type = "button";
    button.addEventListener("click", (e) => {
      if (e.timeStamp - this.since < PAUSE) return;
      this.since = e.timeStamp;
      does();
    });
    return button;
  }
}

document.addEventListener("astro:page-load", () => {
  const ways = [...document.querySelectorAll<HTMLAnchorElement>("[data-check]")];
  const section = ways.at(-1)?.closest("section");
  if (section) new Check(section, ways);
});
