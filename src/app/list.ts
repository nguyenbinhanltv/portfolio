/** The list of projects or systems: the row a visitor is on decides what stands in the hall. */

/** Long enough that a pointer crossing the list does not start every form on its way. */
const SETTLE = 90;
/** Rows say which form or which system belongs to them. */
const ROW = "li:is([data-form], [data-system])";
/** With less motion the picture goes dark first, and the form changes there. */
const DARK = 160;

/** Pixels over which a line fades on its way up to the picture. */
const FADE = 48;

/** The row closest to the line. */
export function nearest(middles: readonly number[], line: number): number {
  let best = 0;
  middles.forEach((y, i) => {
    if (Math.abs(y - line) < Math.abs(middles[best]! - line)) best = i;
  });
  return best;
}

/** The middle of its name. An open row is much taller than that. */
const middleOf = (row: Element) => {
  const { top, height } = row.querySelector("span")!.getBoundingClientRect();
  return top + height / 2;
};

/** Nothing rises above where the title stood. It is the first of these lines. */
export function fadeAbove(lines: readonly HTMLElement[]): void {
  const top = lines[0]!.getBoundingClientRect().top + scrollY;
  for (const el of lines) {
    const above = top - el.getBoundingClientRect().top;
    el.style.setProperty("--near", String(Math.min(1, Math.max(0, 1 - above / FADE))));
  }
}

export class ProjectList {
  /** Everything on the page. On upright phones they fade before they reach the picture. */
  private readonly lines: HTMLElement[];
  /** A pointer or the keyboard holds a row, so scrolling does not take it away. */
  private held = false;
  /** After a link to a heading, rows pass below a pointer that rests. That is not pointing at one. */
  private jumped = false;
  private timer = 0;

  constructor(
    private readonly section: HTMLElement,
    private readonly stage: HTMLElement,
    private readonly reducedMotion: boolean,
    /** Called when the section names another form or system. */
    private readonly show: (section: HTMLElement) => void,
  ) {
    this.lines = [...section.querySelectorAll<HTMLElement>("h1, h2, li, .wrap > p")];
    const rowOf = (e: Event) => (e.target as Element).closest<HTMLElement>(ROW);
    section.addEventListener("pointerover", (e) => {
      const row = rowOf(e);
      if (!row || this.jumped) return;
      this.held = e.pointerType !== "touch";
      this.choose(row);
    });
    section.addEventListener("pointermove", () => (this.jumped = false));
    section.addEventListener("click", (e) => {
      if (!(e.target as Element).closest('[href^="#"]')) return;
      this.jumped = true;
      this.held = false;
      // "Games" leaves only the games, and the first of them stands in the hall.
      requestAnimationFrame(() => this.scroll());
    });
    section.addEventListener("pointerleave", () => (this.held = false));
    section.addEventListener("focusin", (e) => {
      const row = rowOf(e);
      if (!row) return;
      this.held = (e.target as Element).matches(":focus-visible");
      this.choose(row);
    });
    section.addEventListener("focusout", () => (this.held = false));
  }

  /** Asked for each time: the page that matches a job description takes some out, and sorts them. */
  private get rows(): HTMLElement[] {
    const all = [...this.section.querySelectorAll<HTMLElement>(ROW)];
    // Scrolling does not lead to what steps back, see stack.ts, or to what a filter took out.
    return all.filter((row) => row.getClientRects().length > 0 && !row.matches(".off"));
  }

  /** Only the full list is read by scrolling. The one on the home page fits a screen. */
  scroll(): void {
    const { rows } = this;
    if (!this.section.matches(".list") || !rows.length) return;
    const middles = rows.map(middleOf);
    // The line runs where the first row stands when the page opens.
    const line = middles[0]! + scrollY;
    if (!this.held) this.choose(rows[nearest(middles, line)]!);
    fadeAbove(this.lines);
  }

  /** Somebody points at this project in the hall, or no longer at any. */
  reach(project: string | undefined): void {
    const row = this.rows.find((r) => project && r.dataset.project === project);
    this.held = !!row;
    if (row) this.choose(row);
  }

  private choose(row: HTMLElement): void {
    if (row.classList.contains("on")) return;
    for (const r of this.section.querySelectorAll(ROW)) r.classList.toggle("on", r === row);
    const { dataset } = this.section;
    const same = (["form", "system", "focus", "project"] as const).every(
      (what) => row.dataset[what] === dataset[what],
    );
    if (same) return;
    Object.assign(dataset, row.dataset);
    clearTimeout(this.timer);
    if (this.reducedMotion)
      this.stage.animate({ opacity: [1, 0, 0, 1] }, { duration: DARK * 3, easing: "ease" });
    this.timer = window.setTimeout(
      () => this.section.isConnected && this.show(this.section),
      this.reducedMotion ? DARK : SETTLE,
    );
  }
}
