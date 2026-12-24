import "./arcade.css";

/** What a game says when its own menu is asked to leave. */
const LEAVE = "leave-game";

const button = (text: string, act: () => void) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = text;
  b.addEventListener("click", act);
  return b;
};

/**
 * A game of the Lab over the whole page, while the hall rests. It stands on an address of its own, which
 * allows this site to frame it. Every key goes to the game, so the way back is a button.
 */
export function play(link: HTMLAnchorElement, playing: (open: boolean) => void): void {
  const name = link.dataset.game!;
  const dialog = document.createElement("dialog");
  dialog.id = "arcade";
  dialog.ariaLabel = name;

  const title = document.createElement("b");
  title.textContent = name;
  const alone = document.createElement("a");
  Object.assign(alone, { href: link.href, textContent: "Open in a tab", target: "_blank" });
  alone.rel = "noopener";
  // Two of the same game would play at once.
  alone.addEventListener("click", () => dialog.close());
  const frame = document.createElement("iframe");
  const full = button("Full screen", () => {
    void frame.requestFullscreen().catch(() => {});
    frame.focus();
  });
  full.hidden = !document.fullscreenEnabled;
  const back = button("Back to the Lab", () => dialog.close());
  back.className = "cta";
  const bar = document.createElement("div");
  bar.append(title, alone, full, back);

  const wait = document.createElement("p");
  wait.textContent = `Loading ${name}…`;
  frame.title = name;
  frame.allow = "autoplay; fullscreen; gamepad";
  frame.src = link.href;
  frame.addEventListener("load", () => {
    wait.hidden = true;
    frame.focus();
  });
  dialog.append(bar, wait, frame);

  const heard = ({ origin, data }: MessageEvent) => {
    if (origin === new URL(link.href).origin && data === LEAVE) dialog.close();
  };
  const leave = () => dialog.close();
  addEventListener("message", heard);
  // The back button of the browser changes the page underneath.
  document.addEventListener("astro:before-preparation", leave);
  dialog.addEventListener("close", () => {
    removeEventListener("message", heard);
    document.removeEventListener("astro:before-preparation", leave);
    dialog.remove();
    playing(false);
    link.focus({ preventScroll: true });
  });
  document.body.append(dialog);
  playing(true);
  dialog.showModal();
}
