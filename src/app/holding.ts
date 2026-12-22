/** Milliseconds a press has to last. Shorter than what a phone calls a long press. */
const LONG = 320;
/** Pixels a press may wander before it means something else. */
const STEADY = 6;

/**
 * Press and hold: `begin` runs once the press has lasted long enough, and `end` when it is let go.
 * The space bar does the same on a focused button. `begin` says whether there is anything to hold.
 * Returns a test for clicks: true when the press that led to one was held.
 */
export function holding(
  surfaces: readonly HTMLElement[],
  begin: (e: MouseEvent | KeyboardEvent) => (() => boolean) | undefined,
  end: () => void,
): () => boolean {
  let timer = 0;
  let from: { id: number; x: number; y: number } | undefined;
  let held = false;

  const start = (e: MouseEvent | KeyboardEvent) => {
    held = false;
    clearTimeout(timer);
    const go = begin(e);
    if (go) timer = window.setTimeout(() => (held = go()), LONG);
  };
  const stop = () => {
    clearTimeout(timer);
    from = undefined;
    if (held) end();
  };

  for (const surface of surfaces) {
    surface.addEventListener("pointerdown", (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      from = { id: e.pointerId, x: e.clientX, y: e.clientY };
      start(e);
    });
    surface.addEventListener("keydown", (e) => {
      if (e.key === " " && !e.repeat) start(e);
    });
    surface.addEventListener("keyup", (e) => {
      if (e.key !== " ") return;
      // Letting go of the space bar would click the button.
      if (held) e.preventDefault();
      stop();
    });
    surface.addEventListener("focusout", stop);
    // Some phones answer a long press with a menu.
    surface.addEventListener("contextmenu", (e) => held && e.preventDefault());
  }
  addEventListener("pointermove", (e) => {
    if (held || from?.id !== e.pointerId) return;
    if (Math.hypot(e.clientX - from.x, e.clientY - from.y) >= STEADY) clearTimeout(timer);
  });
  addEventListener("pointerup", (e) => from?.id === e.pointerId && stop());
  addEventListener("pointercancel", (e) => from?.id === e.pointerId && stop());
  addEventListener("blur", stop);
  return () => held;
}
