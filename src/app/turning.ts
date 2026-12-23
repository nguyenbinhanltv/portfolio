import type { Orbit } from "../hall/orbit";

/** Pixels a press may wander and still be a click. */
const STEADY = 6;
/** Degrees for one press of an arrow key. */
const STEP = 9;
/** Milliseconds after the last arrow key until the look around is over. */
const RESTS = 900;
/** Controls that use the arrow keys themselves. */
const OWN_ARROWS = "input, textarea, select, video, [contenteditable]";

/**
 * Dragging the hall turns it. Fingers turn it sideways only, because up and down scrolls the page.
 * `onTurn` runs when somebody starts to look around, and `onRest` when the hand is gone. While `taken`,
 * the press means something else. Returns a test for clicks: true when the press that led to one was a
 * drag.
 */
export function turning(
  canvas: HTMLElement,
  orbit: () => Orbit | undefined,
  onTurn: () => void,
  onRest: () => void,
  taken: () => boolean,
): () => boolean {
  let press: { id: number; x: number; y: number } | undefined;
  let dragging = false;
  let rest = 0;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = false;
    if (e.isPrimary && e.button === 0) press = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener("pointermove", (e) => {
    if (press?.id !== e.pointerId || taken()) return;
    const [x, y] = [e.clientX - press.x, e.clientY - press.y];
    if (!dragging) {
      if (Math.hypot(x, y) < STEADY) return;
      dragging = true;
      canvas.setPointerCapture(e.pointerId);
      document.documentElement.classList.add("turning");
      onTurn();
      orbit()?.grab();
    }
    orbit()?.drag(x / innerWidth, e.pointerType === "touch" ? 0 : y / innerHeight);
    press = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  const letGo = (e: PointerEvent) => {
    if (press?.id !== e.pointerId) return;
    press = undefined;
    document.documentElement.classList.remove("turning");
    orbit()?.release();
    onRest();
  };
  canvas.addEventListener("pointerup", letGo);
  canvas.addEventListener("pointercancel", letGo);

  document.addEventListener("keydown", (e) => {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!way || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if ((e.target as Element).closest?.(OWN_ARROWS)) return;
    onTurn();
    orbit()?.nudge(way * STEP);
    clearTimeout(rest);
    rest = window.setTimeout(() => press || onRest(), RESTS);
  });
  return () => dragging;
}
