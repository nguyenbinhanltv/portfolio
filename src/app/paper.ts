/** What the drawing board and the review of sprites share: the picture on the page, and the dust that stands as it. */
import { type Mark, SIDE } from "../hall/forms/art";

/** The same colours as the paints of the board, see Board.astro. */
const COLOURS: Record<Mark, number[]> = {
  ".": [0, 0, 0, 0],
  "#": [234, 240, 243, 255],
  o: [116, 130, 139, 255],
  "*": [255, 213, 138, 255],
};

/** Puts a picture on a canvas that has one dot for each of its pixels. */
export function print(paper: HTMLCanvasElement, art: string, left = 0, top = 0): void {
  const bytes = [...art].flatMap((mark) => COLOURS[mark as Mark]);
  const picture = new ImageData(Uint8ClampedArray.from(bytes), SIDE);
  paper.getContext("2d")!.putImageData(picture, left, top);
}

/** Every section of the page names the picture, so it stands there while somebody reads on. */
export function stand(top: HTMLElement, art?: string): void {
  for (const section of document.querySelectorAll<HTMLElement>(
    `main > [data-project="${top.dataset.project}"]`,
  ))
    if (art) section.dataset.art = art;
    else delete section.dataset.art;
}
/** Without WebGL nobody listens, and the picture on the page is all there is. */
export const gather = (top: HTMLElement) =>
  void top.dispatchEvent(new Event("drawn", { bubbles: true }));

/** A panel takes the place of the words. On phones the hall stands above it, and both fill the screen. */
export function unfold(top: HTMLElement, panel: HTMLElement, name = ""): void {
  panel.hidden = false;
  top.dataset.drawing = name;
  scrollTo({ top: 0, behavior: "instant" });
  const from = panel.getBoundingClientRect().top;
  top.dataset.words = String(Math.round(innerHeight - from - scrollY + 32));
}
export function fold(top: HTMLElement, panel: HTMLElement): void {
  panel.hidden = true;
  delete top.dataset.drawing;
  delete top.dataset.words;
}
