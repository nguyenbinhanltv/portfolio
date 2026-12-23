/** The page that reads a job description. It takes the rows it asks for, and names what is missing. */
import type { Skill } from "../content/skills";
import { fileName, readSkills, skillsIn, verdict, writeSkills } from "./match";
import { listed } from "./pair";
// Fetched later, it would bring a file of its own into every page.
import { ask, without } from "./letter";

const EXAMPLE = `Solution Architect
You design microservices on Kubernetes and AWS, and lead a team of engineers.
You know NestJS or Spring Boot, PostgreSQL, Redis, and message queues such as RabbitMQ or Kafka.
Experience with payments and high traffic is welcome. Terraform is a plus.`;
/** Milliseconds for which a button says what it did. */
const SAID = 2500;
const touch = matchMedia("(hover: none)");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

let read: (() => void) | undefined;
/** Gets the page ready for paper. Browsers name the file after the title. */
let print: (() => void) | undefined;

function setUp(section: HTMLElement): void {
  const form = section.querySelector("form")!;
  const field = form.querySelector("textarea")!;
  const [example, clear, send, keep] = [...form.querySelectorAll("button")] as [
    HTMLButtonElement,
    HTMLButtonElement,
    HTMLButtonElement,
    HTMLButtonElement,
  ];
  const answer = section.querySelector<HTMLElement>("[role=status]")!;
  const lacks = section.querySelector<HTMLElement>(".lacks")!;
  const list = section.querySelector("ul.rows")!;
  const rows = [...list.children] as HTMLElement[];
  const usual = answer.textContent!;
  let asked: Skill[] = [];
  let missing: string[] = [];

  const put = (next: Skill[]) => {
    asked = next;
    const typed = !!field.value.trim();
    const wanted = asked.flatMap(({ id }) => rows.filter((row) => row.dataset.skill === id));
    const known = new Set(wanted.map((row) => row.dataset.skill));
    missing = asked.filter(({ id }) => !known.has(id)).map(({ name }) => name);
    for (const row of rows) row.hidden = asked.length > 0 && !wanted.includes(row);
    // In the order of the text, and the others after them in their own.
    list.append(...wanted, ...rows.filter((row) => !wanted.includes(row)));
    const said = asked.length
      ? verdict(asked.length, wanted.length)
      : typed
        ? "I found no skill in it that I know by name. These are the ones I can show."
        : usual;
    if (answer.textContent !== said) answer.textContent = said;
    answer.classList.toggle("done", wanted.length > 0);
    lacks.hidden = !missing.length;
    lacks.querySelector("span")!.textContent = `Not on this site: ${listed(missing)}.`;
    clear.hidden = !typed;
    example.hidden = typed;
    send.hidden = keep.hidden = !asked.length;
    // The hall shows the first row, wherever the pointer was.
    dispatchEvent(new Event("scroll"));
  };
  const take = () => {
    put(skillsIn(field.value));
    // The router keeps its own notes in the state.
    history.replaceState(history.state, "", writeSkills(asked) || location.pathname);
  };
  /** The answer stands below the field. Small screens have to go there. */
  const show = () => {
    if (touch.matches) field.blur();
    const { bottom } = lacks.hidden
      ? answer.getBoundingClientRect()
      : lacks.getBoundingClientRect();
    if (bottom < innerHeight * (touch.matches ? 0.6 : 0.8)) return;
    form.scrollIntoView({ block: "start", behavior: calm.matches ? "instant" : "smooth" });
  };

  field.disabled = false;
  form.hidden = false;
  field.addEventListener("input", (e) => {
    take();
    if ((e as InputEvent).inputType === "insertFromPaste" && asked.length) show();
  });
  example.addEventListener("click", () => {
    field.value = EXAMPLE;
    field.scrollTop = 0;
    take();
    clear.focus({ preventScroll: true });
    show();
  });
  clear.addEventListener("click", () => {
    field.value = "";
    take();
    field.focus({ preventScroll: true });
  });
  send.addEventListener("click", async () => {
    const url = location.href;
    const text = `The work of An Nguyen shows ${asked.length - missing.length} of ${asked.length} skills for this role.`;
    try {
      if (touch.matches && navigator.share) return await navigator.share({ text, url });
      await navigator.clipboard.writeText(url);
      send.textContent = "Link copied";
    } catch (error) {
      // Whoever closes the sheet of the phone has changed their mind.
      if ((error as Error).name === "AbortError") return;
      send.textContent = "Not copied";
    }
    setTimeout(() => (send.textContent = "Copy link"), SAID);
  });
  keep.addEventListener("click", () => window.print());
  print = () => {
    const usual = document.title;
    document.title = fileName(asked.length, asked.length - missing.length);
    addEventListener("afterprint", () => (document.title = usual), { once: true });
    // Whoever holds the page can open the same result again.
    section.querySelector<HTMLAnchorElement>(".sheet .live-at")!.href = location.href;
  };
  lacks.querySelector("a")!.addEventListener("click", () => {
    ask(without(missing));
  });

  read = () => {
    const sent = readSkills(location.hash);
    if (!sent.length) return;
    field.value = sent.map(({ name }) => name).join(", ");
    put(sent);
  };
  read();
}

document.addEventListener("astro:page-load", () => {
  read = print = undefined;
  const section = document.querySelector<HTMLElement>("main > .match");
  if (section) setUp(section);
});
addEventListener("hashchange", () => read?.());
addEventListener("beforeprint", () => print?.());
