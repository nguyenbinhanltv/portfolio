import { profile } from "../content/profile";
import type { Hall } from "../hall/hall";
import css from "./sheet.css?inline";
import { BAR, LEGS, LIFT, MIDDLE, type Mark } from "./mark";

/** One number of the title block, as the controls show it. */
export interface Figure {
  name: string;
  value: string;
  /** "warn", "bad" or nothing. */
  level: string;
}
/** What is written on a sheet besides the names of the services. */
export interface Facts {
  title: string;
  /** Opens the same scene again. */
  address: string;
  figures: Figure[];
  /** The names in the order of the system, with their notes. */
  names: { name: string; note: string; level: string }[];
  mark: Mark;
}

/** What the controls and the names say at this moment. */
export function factsNow(
  title: string,
  scene: string,
  load: number,
  labels: HTMLElement,
  mark: Mark,
): Facts {
  const page = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  const address = (page ?? location.origin + location.pathname) + scene;
  return {
    title,
    address: address.replace(/^https?:\/\/|\/$/g, ""),
    figures: [
      { name: "Load", value: `${load}×`, level: "" },
      ...[...document.querySelectorAll(".metrics > div")].map((box) => ({
        name: box.firstElementChild!.textContent!,
        value: box.lastElementChild!.textContent!,
        level: box.className,
      })),
    ],
    names: [...labels.children].map((button) => ({
      name: button.firstChild!.textContent!,
      note: button.lastElementChild!.textContent!,
      level: button.className,
    })),
    mark,
  };
}

interface Box {
  x: number;
  y: number;
  wide: number;
  tall: number;
}

/** Between the edge of the paper, the outer line and the inner line. The marks stand between those two. */
const EDGE = 14;
const MARGIN = 34;
/** Sides of a sheet, as in A4 and A3. */
const RATIO = Math.SQRT2;
const LONG = 1440;
/** On a phone the letters are as large for its width as on the screen. */
const SHORT = 700;

const PAPER = "#07112a";
const INK = "#e6f0ff";
const SOFT = "#a9c0e6";
const LINE = "#6f93d2";
const LEVELS: Record<string, string> = {
  warn: "#ffd58a",
  hot: "#ffd58a",
  bad: "#ff7c5e",
  down: "#ff7c5e",
};
const FACE = '"Archivo Variable", "Helvetica Neue", Arial, sans-serif';

/** The hall turns into its drawing meanwhile, and wants to draw the next picture of that. */
const breathe = () => new Promise((done) => setTimeout(done));

/** Where everything stands on a sheet, in the pixels of a page. Upright for upright screens. */
export function planOf(upright: boolean): {
  wide: number;
  tall: number;
  picture: Box;
  title: Box;
  figures: Box;
  author: Box;
} {
  const wide = upright ? SHORT : LONG;
  const tall = Math.round(upright ? wide * RATIO : wide / RATIO);
  const inner = wide - 2 * MARGIN;
  const rows = upright ? [96, 72, 72] : [118];
  const strip = rows.reduce((a, b) => a + b);
  const top = tall - MARGIN - strip;
  const picture = { x: MARGIN, y: MARGIN, wide: inner, tall: top - MARGIN };
  if (upright)
    return {
      wide,
      tall,
      picture,
      title: { x: MARGIN, y: top, wide: inner, tall: rows[0]! },
      figures: { x: MARGIN, y: top + rows[0]!, wide: inner, tall: rows[1]! },
      author: { x: MARGIN, y: top + rows[0]! + rows[1]!, wide: inner, tall: rows[2]! },
    };
  const [title, author] = [500, 340];
  return {
    wide,
    tall,
    picture,
    title: { x: MARGIN, y: top, wide: title, tall: strip },
    figures: { x: MARGIN + title, y: top, wide: inner - title - author, tall: strip },
    author: { x: MARGIN + inner - author, y: top, wide: author, tall: strip },
  };
}

/** The largest size up to `size` at which this text is not wider than its place. */
export const fitting = (size: number, width: number, place: number) =>
  width > place ? (size * place) / width : size;

type Pen = CanvasRenderingContext2D;

function write(
  pen: Pen,
  text: string,
  x: number,
  y: number,
  { size = 14, weight = 400, stretch = "normal", color = INK, place = Infinity, free = false } = {},
): void {
  const font = (px: number) => `${weight} ${stretch} ${px}px ${FACE}`;
  pen.font = font(size);
  pen.font = font(fitting(size, pen.measureText(text).width, place));
  // Letters on a drawing stand free: no line runs into them.
  if (free) pen.strokeText(text, x, y);
  pen.fillStyle = color;
  pen.fillText(text, x, y);
}

/** The stamp of the author. Its crossbar is where the system had it at that moment. */
const STAMP = 38;
function stamp(pen: Pen, x: number, middle: number, mark: Mark): void {
  const unit = STAMP / 178;
  pen.save();
  pen.translate(x - 44 * unit, middle - 149 * unit);
  pen.scale(unit, unit);
  pen.fillStyle = INK;
  pen.fill(new Path2D(LEGS));
  if (mark === "fallen") pen.fillStyle = LEVELS.down!;
  else {
    pen.translate(MIDDLE.x + LIFT.x, MIDDLE.y + LIFT.y);
    pen.rotate(((LIFT.turn - (mark === "sags" ? 9 : 0)) * Math.PI) / 180);
    pen.translate(-MIDDLE.x, -MIDDLE.y);
    if (mark === "sags") pen.fillStyle = LEVELS.warn!;
  }
  pen.fill(new Path2D(BAR));
  pen.restore();
}

/** Two lines around the drawing, and between them the marks by which people find a place on it. */
function frame(pen: Pen, { wide, tall }: { wide: number; tall: number }): void {
  pen.strokeStyle = LINE;
  pen.lineWidth = 1;
  pen.strokeRect(EDGE, EDGE, wide - 2 * EDGE, tall - 2 * EDGE);
  pen.lineWidth = 2;
  pen.strokeRect(MARGIN, MARGIN, wide - 2 * MARGIN, tall - 2 * MARGIN);
  pen.lineWidth = 1;
  pen.textAlign = "center";
  const between = (EDGE + MARGIN) / 2;
  const marks = (length: number, count: number, at: (along: number, i?: number) => void) => {
    const part = (length - 2 * MARGIN) / count;
    for (let i = 0; i < count; i++) {
      if (i) at(MARGIN + part * i);
      at(MARGIN + part * (i + 0.5), i);
    }
  };
  const small = { size: 11, color: SOFT };
  marks(wide, wide > tall ? 8 : 4, (x, i) => {
    for (const y of [between, tall - between])
      if (i === undefined) pen.strokeRect(x, y - 10, 0, 20);
      else write(pen, String(i + 1), x, y + 4, small);
  });
  marks(tall, wide > tall ? 4 : 6, (y, i) => {
    for (const x of [between, wide - between])
      if (i === undefined) pen.strokeRect(x - 10, y, 20, 0);
      else write(pen, "ABCDEF"[i]!, x, y + 4, small);
  });
  pen.textAlign = "left";
}

function titleBlock(pen: Pen, plan: ReturnType<typeof planOf>, facts: Facts, day: Date): void {
  const { title, figures, author } = plan;
  pen.strokeStyle = LINE;
  pen.lineWidth = 1;
  for (const { x, y, wide, tall } of [title, figures, author]) pen.strokeRect(x, y, wide, tall);
  const pad = 20;
  write(pen, facts.title, title.x + pad, title.y + title.tall * 0.47, {
    size: 32,
    weight: 300,
    stretch: "expanded",
    place: title.wide - 2 * pad,
  });
  write(pen, facts.address, title.x + pad, title.y + title.tall * 0.47 + 29, {
    color: SOFT,
    place: title.wide - 2 * pad,
  });

  const each = figures.wide / facts.figures.length;
  facts.figures.forEach(({ name, value, level }, i) => {
    const x = figures.x + each * i;
    if (i) pen.strokeRect(x, figures.y, 0, figures.tall);
    const middle = figures.y + figures.tall / 2;
    write(pen, name, x + 16, middle - 9, { size: 13, color: SOFT, place: each - 24 });
    write(pen, value, x + 16, middle + 17, {
      size: 21,
      weight: 500,
      color: LEVELS[level] ?? INK,
      place: each - 24,
    });
  });

  const middle = author.y + author.tall / 2;
  stamp(pen, author.x + pad, middle, facts.mark);
  const beside = author.x + pad + STAMP * 1.2 + 14;
  write(pen, `${profile.name}, ${profile.role}`, beside, middle - 5, {
    size: 15,
    weight: 500,
    place: author.x + author.wide - pad - beside,
  });
  const date = day.toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short" });
  write(pen, date, beside, middle + 17, { color: SOFT });
}

/** Draws the scene as it stands on a sheet with a title block. */
export async function drawSheet(
  hall: Hall,
  facts: Facts,
  fine: boolean,
): Promise<HTMLCanvasElement | undefined> {
  const plan = planOf(hall.layout === "tall");
  const { picture } = plan;
  // Large enough to print. A phone gets about as many pixels as its own screen has.
  const ratio = fine ? 5 / 3 : 1.6;
  const print = hall.print(picture.wide, picture.tall, ratio);
  if (!print) return undefined;
  const drawing = await print.picture;
  const sheet = document.createElement("canvas");
  sheet.width = Math.round(plan.wide * ratio);
  sheet.height = Math.round(plan.tall * ratio);
  const pen = sheet.getContext("2d")!;
  pen.scale(ratio, ratio);
  pen.fillStyle = PAPER;
  pen.fillRect(0, 0, plan.wide, plan.tall);
  pen.drawImage(drawing, picture.x, picture.y, picture.wide, picture.tall);
  drawing.close();
  pen.save();
  pen.textAlign = "center";
  pen.strokeStyle = `${PAPER}c0`;
  pen.lineWidth = 6;
  pen.lineJoin = "round";
  facts.names.forEach(({ name, note, level }, i) => {
    const at = print.names[i];
    if (!at) return;
    const [x, y] = [picture.x + at.x, picture.y + at.y];
    const color = LEVELS[level];
    write(pen, name, x, y + 13, { weight: 500, color: level === "down" ? color : INK, free: true });
    if (note) write(pen, note, x, y + 30, { size: 13, color: color ?? SOFT, free: true });
  });
  pen.restore();
  await breathe();
  frame(pen, plan);
  titleBlock(pen, plan, facts, new Date());
  return sheet;
}

/** Where a sheet lies. Most visitors never ask for one, so it comes with this file, and so do its styles. */
function paper(): HTMLDialogElement {
  const known = document.querySelector<HTMLDialogElement>("#sheet");
  if (known) return known;
  const dialog = document.createElement("dialog");
  dialog.id = "sheet";
  dialog.ariaLabel = "Blueprint of the system";
  dialog.innerHTML = `<style>${css}</style>
<img alt="The hall and the system as a drawing with a title block" />
<div><a download>Save</a><form method="dialog"><button>Close</button></form></div>`;
  // A click beside the sheet closes it, as people expect.
  dialog.addEventListener("click", (e) => e.target === dialog && dialog.close());
  // The stage stays when the page changes.
  document.getElementById("stage")!.append(dialog);
  return dialog;
}

/** Shows a sheet over the page, to look at, save or close. */
export async function showSheet(
  drawn: Promise<HTMLCanvasElement | undefined>,
  name: string,
  ready: Promise<unknown>,
): Promise<void> {
  const sheet = await drawn;
  if (!sheet) return;
  await breathe();
  const [file] = await Promise.all([
    new Promise<Blob | null>((done) => sheet.toBlob(done, "image/jpeg", 0.93)),
    ready,
  ]);
  if (!file) return;
  const url = URL.createObjectURL(file);
  const dialog = paper();
  const picture = dialog.querySelector("img")!;
  picture.src = url;
  picture.width = sheet.width;
  picture.height = sheet.height;
  const save = dialog.querySelector("a")!;
  save.href = url;
  save.download = `${name}.jpg`;
  await picture.decode().catch(() => undefined);
  dialog.showModal();
  dialog.addEventListener(
    "close",
    () => {
      URL.revokeObjectURL(url);
      picture.removeAttribute("src");
    },
    { once: true },
  );
}
