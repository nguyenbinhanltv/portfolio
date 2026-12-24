import { moments, nowHere, proposed, shown } from "./hours";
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

export const CALL = "Do you have time for a short call?";
/** The same for a message that says something else. */
const TALK = "Could we talk?";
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
/** The same message with a time in it. `when` begins with a space, as in " on Mon 28 December, 16:00". */
export function withCall(text: string, when: string): string {
  const asks = [CALL, TALK].find((question) => text.includes(question));
  if (asks) return text.replace(asks, `${asks.slice(0, -1)}${when}?`);
  const said = text.trim().replace(/[:,]$/, "");
  return `${/[.!?…]$/.test(said) ? said : `${said}.`} ${TALK.slice(0, -1)}${when}?`;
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
/** The time in the message, as it is written there. */
let agreed: string | undefined;

export function ask(text: string): void {
  own = text;
  open?.write(own);
}

/** A first message in the last section, for whoever would like to write but has to begin somehow. */
export class Letter {
  private readonly field = document.createElement("textarea");
  private readonly note = document.createElement("p");
  private readonly choices: [HTMLButtonElement, Topic][];
  private readonly times: [HTMLButtonElement, when: string][];
  private readonly link: HTMLAnchorElement;

  /** The links work without it, so it only adds to them. */
  static at(section: HTMLElement): void {
    if (!section.querySelector("#letter")) open = new Letter(section.querySelector(".links")!);
  }

  private constructor(links: Element) {
    const { field, note } = this;
    this.link = links.querySelector("a")!;
    this.link.textContent = "Copy, open LinkedIn";
    this.link.target = "_blank";
    this.link.rel = "noopener";
    this.link.addEventListener("click", () => this.copy());

    this.choices = topics(readNow()).map((topic) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = topic.name;
      button.addEventListener("click", () => {
        own = undefined;
        this.write(this.timed(topic.text));
        // This one is only a beginning.
        if (!field.value.endsWith(" ")) return;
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
    const call = document.createElement("div");
    this.times = this.offer(call);
    if (!this.times.some(([, when]) => when === agreed)) agreed = undefined;

    const letter = document.createElement("div");
    letter.id = "letter";
    const style = document.createElement("style");
    style.textContent = css;
    letter.append(style, choices, field, call, note);
    links.before(letter);
    this.write(own ?? this.timed(this.choices[0]![1].text));
  }

  private timed(text: string): string {
    return agreed ? withCall(text, agreed) : text;
  }

  /** Three times for a call, on the clock of the visitor. */
  private offer(call: HTMLElement): [HTMLButtonElement, string][] {
    const { timeZone: zone, hour12: noon } = new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
    }).resolvedOptions();
    let found: Date[];
    try {
      found = moments(zone, new Date());
    } catch {
      // Some browsers hide where they are.
      return [];
    }
    call.className = "call";
    call.role = "group";
    call.ariaLabel = "Propose a call";
    const line = document.createElement("p");
    const tell = () =>
      (line.textContent = `${nowHere(zone, new Date(), noon)} Propose\u00a0a\u00a0call:`);
    tell();
    const clock = setInterval(() => (line.isConnected ? tell() : clearInterval(clock)), 20_000);
    const times = found.map((at): [HTMLButtonElement, string] => {
      const button = document.createElement("button");
      button.type = "button";
      const [day, time] = shown(zone, at, noon).split(", ") as [string, string];
      const small = document.createElement("small");
      small.textContent = day;
      button.append(small, " ", time);
      const when = proposed(zone, at, noon);
      button.addEventListener("click", () => this.agree(when));
      return [button, when];
    });
    call.append(line, ...times.map(([button]) => button));
    return times;
  }

  /** Puts a time into the message. The same button takes it out again. */
  private agree(when: string): void {
    const { value } = this.field;
    const before = this.times.find(([, known]) => value.includes(known))?.[1];
    agreed = before === when ? undefined : when;
    const text = before
      ? value.replace(before, agreed ?? "")
      : withCall(value.trim() || "Hi An, I saw your portfolio.", when);
    // A message that was only chosen stays one, and says exactly what it did without the time.
    const chosen = this.choices.find(([button]) => button.matches("[aria-pressed=true]"))?.[1];
    if (!chosen) own = text;
    this.write(chosen ? this.timed(chosen.text) : text);
  }

  write(text: string): void {
    this.field.value = text;
    this.show();
  }

  private show(): void {
    const { value } = this.field;
    for (const [button, { text }] of this.choices)
      button.setAttribute("aria-pressed", String(value === this.timed(text)));
    for (const [button, when] of this.times)
      button.setAttribute("aria-pressed", String(value.includes(when)));
    this.say(value.trim() ? "Change what you like, then paste it on LinkedIn." : "");
    // Whoever hires for a role can see first how well it fits.
    const role = this.choices.find(([, { name }]) => name === ROLE)![1];
    const link = document.createElement("a");
    link.href = `${import.meta.env.BASE_URL}work/match/`;
    link.textContent = "match the role first";
    if (value === this.timed(role.text) && link.pathname !== location.pathname)
      this.note.replaceChildren("Paste it on LinkedIn. Or ", link, ".");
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
