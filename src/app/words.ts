/** The words of a project page, for whoever builds software or for everybody else. One button changes all. */

const HASH = "#plain";
const KEY = "words";
const root = document.documentElement;

/** It stays while somebody goes from project to project. */
let plainly = false;
try {
  plainly = sessionStorage.getItem(KEY) === "plain";
} catch {
  // Without a memory every page begins with the technical words.
}

function show(): void {
  root.classList.toggle("plainly", plainly);
  for (const button of document.querySelectorAll<HTMLElement>("[data-words]")) {
    button.hidden = false;
    button.textContent = plainly ? "In technical words" : "In plain words";
  }
}

function choose(plain: boolean): void {
  plainly = plain;
  try {
    sessionStorage.setItem(KEY, plain ? "plain" : "trade");
  } catch {
    // Then it lasts as long as the page.
  }
  show();
}

document.addEventListener("click", ({ target }) => {
  if (!(target as Element).closest?.("[data-words]")) return;
  root.classList.add("changed");
  choose(!plainly);
  // The address shows somebody else the same words, unless it says something else already.
  const { hash, pathname, search } = location;
  if (plainly && !hash) history.replaceState(history.state, "", HASH);
  if (!plainly && hash === HASH) history.replaceState(history.state, "", pathname + search);
});
const asked = () => location.hash === HASH && choose(true);
addEventListener("hashchange", asked);
// The next page brings its own root, and is seen right after this.
document.addEventListener("astro:after-swap", show);
document.addEventListener("astro:page-load", () => {
  asked();
  show();
});

export {};
