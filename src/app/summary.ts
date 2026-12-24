/** The buttons of the summary on one page: on paper, as text, or handed to another app of a phone. */

/** Milliseconds for which a button says what it did. */
const SAID = 2500;
const touch = matchMedia("(hover: none)");

/** Browsers name the file after the title. */
const FILE = "An Nguyen, solution architect and tech lead";

let sheet: HTMLElement | null = null;

function setUp(section: HTMLElement): void {
  const tools = section.querySelector<HTMLElement>(".tools")!;
  const [paper, text, share] = [...tools.children] as [
    HTMLButtonElement,
    HTMLButtonElement,
    HTMLButtonElement,
  ];
  const said = section.querySelector<HTMLElement>("[role=status]")!;

  const usual = text.textContent!;
  let back = 0;

  paper.addEventListener("click", () => window.print());
  text.addEventListener("click", async () => {
    let done = "Copied";
    try {
      const whole = section.querySelector('script[type="text/plain"]')!.textContent!;
      await navigator.clipboard.writeText(whole);
    } catch {
      done = "Not copied";
    }
    text.textContent = said.textContent = done;
    clearTimeout(back);
    back = window.setTimeout(() => {
      text.textContent = usual;
      said.textContent = "";
    }, SAID);
  });
  share.hidden = !touch.matches || !navigator.share;
  share.addEventListener("click", () => {
    const url = location.href.replace(/#.*/, "");
    // Whoever closes the sheet of the phone has changed their mind.
    navigator.share({ title: document.title, url }).catch(() => undefined);
  });
  tools.hidden = false;
}

document.addEventListener("astro:page-load", () => {
  sheet = document.querySelector<HTMLElement>("main > .one");
  if (sheet) setUp(sheet);
});
addEventListener("beforeprint", () => {
  if (!sheet) return;
  const usual = document.title;
  document.title = FILE;
  addEventListener("afterprint", () => (document.title = usual), { once: true });
});
