/** The card of An: to save as a contact, to scan with a phone, or to pass on. Loaded with the first click. */
import { profile } from "../content/profile";
import { pathOf, qr } from "../content/qr";
import css from "./card.css?inline";

/** What the code on the card opens: the site with this card, where a phone can save it. */
export const CARD = "#card";
/** Milliseconds for which a button says what it did. */
const SAID = 2500;
/** Degrees that the card leans towards the pointer at its edge. */
const LEAN = 9;

const make = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...inside: (Node | string)[]
): HTMLElementTagNameMap[K] => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...inside);
  return el;
};
const drawn = (html: string) => make("div", { innerHTML: html }).firstElementChild!;

/** A code needs light around it, four modules wide. */
function codeOf(address: string): Element {
  const rows = qr(address);
  const size = rows.length + 8;
  const svg = drawn(
    `<svg viewBox="-4 -4 ${size} ${size}" shape-rendering="crispEdges" role="img"><path d="${pathOf(rows)}"/></svg>`,
  );
  svg.ariaLabel = `Code that opens ${address.replace("https://", "")}`;
  return svg;
}
const LOGO =
  '<svg viewBox="44 60 214 178" aria-hidden="true"><path fill="var(--ink)" d="M124 60h60l74 178h-31L166 68 94 238H44z"/><path fill="var(--down)" d="M114 211.5 190 171l14 26.5L128 238z"/></svg>';

let dialog: HTMLDialogElement | undefined;

function build(home: string, file: string): HTMLDialogElement {
  const address = home + CARD;
  const card = make(
    "div",
    { className: "card" },
    make(
      "div",
      {},
      drawn(LOGO),
      make("h2", { id: "card-name", textContent: profile.name }),
      make("p", { textContent: profile.brief.join(" ") }),
      make("p", { textContent: `${profile.city}, Vietnam` }),
    ),
    make("span", { textContent: new URL(home).host }),
    make("figure", {}, codeOf(address), make("figcaption", { textContent: "Scan to save" })),
  );

  const save = make("a", { className: "cta main", href: file, textContent: "Save contact" });
  save.download = "An-Nguyen.vcf";
  const phone = matchMedia("(hover: none)").matches && !!navigator.share;
  const label = phone ? "Share" : "Copy link";
  const send = make("button", { type: "button", className: "cta", textContent: label });
  send.addEventListener("click", async () => {
    try {
      if (phone)
        return await navigator.share({
          text: `${profile.name}, ${profile.brief[0]}`,
          url: address,
        });
      await navigator.clipboard.writeText(address);
      send.textContent = "Link copied";
    } catch (error) {
      // Whoever closes the sheet of the phone has changed their mind.
      if ((error as Error).name === "AbortError") return;
      send.textContent = "Not copied";
    }
    setTimeout(() => (send.textContent = label), SAID);
  });
  const close = make("button", { type: "button", ariaLabel: "Close the card" });
  close.append(
    drawn(
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.5 5.5 13 13m0-13-13 13"/></svg>',
    ),
  );

  const all = make(
    "dialog",
    { id: "card" },
    make("style", { textContent: css }),
    make("div", {}, card, make("div", { className: "actions" }, save, send, close)),
  );
  all.setAttribute("aria-labelledby", "card-name");
  close.addEventListener("click", () => all.close());
  all.addEventListener("click", ({ target }) => target === all && all.close());
  all.addEventListener("close", () => {
    if (location.hash === CARD)
      history.replaceState(history.state, "", location.pathname + location.search);
    all.remove();
  });

  // It leans towards the pointer, and the light on it moves along.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    all.addEventListener("pointermove", ({ clientX, clientY, pointerType }) => {
      if (pointerType === "touch") return;
      const { left, top, width, height } = card.getBoundingClientRect();
      const part = (at: number) => Math.min(1, Math.max(-1, 2 * at - 1));
      const [x, y] = [part((clientX - left) / width), part((clientY - top) / height)];
      card.style.setProperty("--x", x.toFixed(3));
      card.style.setProperty("--y", y.toFixed(3));
      card.style.rotate = `${-y} ${x} 0 ${(Math.hypot(x, y) * LEAN).toFixed(2)}deg`;
    });
  return all;
}

/** `file` is the contact beside the pages. */
export function showCard(file: string): void {
  if (dialog?.open) return;
  const { href } = new URL("./", file);
  dialog = build(href, file);
  document.body.append(dialog);
  dialog.showModal();
}
