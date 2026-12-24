/** What a project was built with: a press lights the parts that use it, and says how in place of the summary. */
import { lit, toolIn } from "./used";

const pressed = () => document.querySelector<HTMLElement>('.tools [aria-pressed="true"]');
/** The summary, while a sentence about a tool stands in its place. */
let summary: { lead: HTMLElement; text: string } | undefined;

function tell(lead: HTMLElement, { dataset, textContent }: HTMLElement): void {
  const line = dataset.line!;
  const name = textContent!.trim();
  // "self-hosted Kubernetes" is only "Kubernetes" in a sentence.
  lead.replaceChildren(...lit(line, line.includes(name) ? name : name.split(" ").at(-1)!));
}

function choose(button: HTMLElement | null): void {
  const before = pressed();
  const top = (button ?? before)?.closest<HTMLElement>("[data-system]");
  if (!top) return;
  before?.setAttribute("aria-pressed", "false");
  button?.setAttribute("aria-pressed", "true");
  const lead = top.querySelector<HTMLElement>(".lead")!;
  if (button) {
    if (!before) {
      summary = { lead, text: lead.textContent! };
      // Nothing below it moves.
      lead.style.minHeight = `${lead.offsetHeight}px`;
      lead.ariaLive = "polite";
    }
    tell(lead, button);
    button.scrollIntoView({ block: "nearest", inline: "nearest" });
  } else if (summary?.lead === lead) lead.textContent = summary.text;
  top.dataset.focus = button?.dataset.nodes ?? "";
  // The page of the hall lights what a section asks for.
  top.dispatchEvent(new Event("stand", { bubbles: true }));
}

document.addEventListener("click", (e) => {
  const target = e.target as Element;
  const button = target.closest<HTMLElement>(".tools button");
  if (button) choose(button === pressed() ? null : button);
  // What falls has to be seen, wherever it stands.
  else if (target.closest("[data-break]")) choose(null);
});

/** The list of the work leads here with the tool that was pressed there. */
function read(): void {
  const asked = toolIn(location.hash);
  const button = asked && document.querySelector<HTMLElement>(`.tools [data-tool="${asked}"]`);
  if (button && button !== pressed()) choose(button);
}
document.addEventListener("astro:page-load", read);
addEventListener("hashchange", read);
