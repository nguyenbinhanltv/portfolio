import css from "./letter.css?inline";
import { listed } from "./pair";

/** A project that somebody has just read about. */
export interface Read {
  title: string;
  lab: boolean;
}
export interface Topic {
  name: string;
  text: string;
}
/** An invitation on LinkedIn has room for about this many letters, so nothing has to be cut there. */
export const MOST = 200;

const CALL = "Do you have time for a short call?";
/** "the dashcam dispatch platform", but "the IoT power bank network". */
const within = (title: string) =>
  title.replace(/^[A-Z](?=[a-z]+ )/, (first) => first.toLowerCase());

const ROLE = "A role";
/** What a first message can be about, the most likely first. */
export function topics(read?: Read): Topic[] {
  const hello = "Hi An, I saw your portfolio.";
  const role = {
    name: ROLE,
    text: `${hello} We are looking for a solution architect. ${CALL}`,
  };
  const question = { name: "A question", text: "Hi An, I have a question about your work: " };
  if (!read)
    return [
      role,
      {
        name: "A project",
        text: `${hello} We are planning a platform and need an architect for it. ${CALL}`,
      },
      question,
    ];
  const { title, lab } = read;
  return [
    {
      name: "This project",
      text: lab
        ? `Hi An, I looked at ${title} in your portfolio. I would like to hear how you built it.`
        : `Hi An, I read about the ${within(title)} in your portfolio. We face something similar. ${CALL}`,
    },
    role,
    question,
  ];
}
/** For somebody whose search found nothing. */
export const about = (searched: string) =>
  `Hi An, I looked for “${searched.slice(0, 60)}” in your portfolio. Do you have experience with it?`;

/** For somebody whose job description asks for more than this site shows. */
export function without(names: readonly string[]): string {
  const some = names.length > 4 ? [...names.slice(0, 4), "more"] : names;
  return `Hi An, we are hiring for a role that also needs ${listed(some)}. Do you have experience with that?`;
}

const readNow = (): Read | undefined => {
  const top = document.querySelector<HTMLElement>(".work:is([data-system], [data-project])");
  const title = top?.querySelector("h1")?.textContent.trim();
  return title ? { title, lab: !!top!.dataset.project } : undefined;
};

/** What the visitor wrote or asked for. It stays while they look around. */
let own: string | undefined;
let open: Letter | undefined;

export function ask(text: string): void {
  own = text;
  open?.write(own);
}

/** A first message in the last section, for whoever would like to write but has to begin somehow. */
export class Letter {
  private readonly field = document.createElement("textarea");
  private readonly note = document.createElement("p");
  private readonly choices: [HTMLButtonElement, Topic][];
  private readonly link: HTMLAnchorElement;

  /** The links work without it, so it only adds to them. */
  static at(section: HTMLElement): void {
    if (!section.querySelector("#letter")) open = new Letter(section.querySelector(".links")!);
  }

  private constructor(links: Element) {
    const { field, note } = this;
    this.link = links.querySelector("a")!;
    this.link.textContent = "Continue on LinkedIn";
    this.link.target = "_blank";
    this.link.rel = "noopener";
    this.link.addEventListener("click", () => this.copy());

    this.choices = topics(readNow()).map((topic) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = topic.name;
      button.addEventListener("click", () => {
        own = undefined;
        this.write(topic.text);
        // This one is only a beginning.
        if (!topic.text.endsWith(" ")) return;
        field.focus({ preventScroll: true });
        field.setSelectionRange(topic.text.length, topic.text.length);
      });
      return [button, topic];
    });
    const choices = document.createElement("div");
    choices.className = "tries";
    choices.role = "group";
    choices.ariaLabel = "What is it about?";
    choices.append(...this.choices.map(([button]) => button));

    field.rows = 4;
    field.ariaLabel = "Your first message";
    field.addEventListener("input", () => {
      own = field.value;
      this.show();
    });
    note.role = "status";

    const letter = document.createElement("div");
    letter.id = "letter";
    const style = document.createElement("style");
    style.textContent = css;
    letter.append(style, choices, field, note);
    links.before(letter);
    this.write(own ?? this.choices[0]![1].text);
  }

  write(text: string): void {
    this.field.value = text;
    this.show();
  }

  private show(): void {
    const { value } = this.field;
    for (const [button, { text }] of this.choices)
      button.setAttribute("aria-pressed", String(value === text));
    this.say(value.trim() ? "Change what you like. The button copies it." : "");
    // Whoever hires for a role can see first how well it fits.
    const role = this.choices.find(([, { name }]) => name === ROLE)![1];
    const link = document.createElement("a");
    link.href = `${import.meta.env.BASE_URL}work/match/`;
    link.textContent = "match the role first";
    if (value === role.text && link.pathname !== location.pathname)
      this.note.replaceChildren("The button copies it. Or ", link, ".");
  }
  private say(text: string, done = false): void {
    this.note.textContent = text;
    this.note.classList.toggle("done", done);
  }

  /** The link opens right after it, so this has to be done at once. That is what the old command can do. */
  private copy(): void {
    const { field } = this;
    const text = field.value.trim();
    if (!text) return;
    // A field that cannot be written in brings up no keyboard.
    field.readOnly = true;
    field.focus({ preventScroll: true });
    field.select();
    const copied = document.execCommand("copy");
    field.readOnly = false;
    if (copied) {
      field.setSelectionRange(0, 0);
      this.link.focus({ preventScroll: true });
      return this.say("Copied. Paste it into your message.", true);
    }
    navigator.clipboard?.writeText(text).then(
      () => this.say("Copied. Paste it into your message.", true),
      () => this.say("It could not be copied. Select the text to take it with you."),
    );
  }
}
