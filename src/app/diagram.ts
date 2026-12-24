/**
 * The other way to look at a project: its parts as boxes and lines, like on a whiteboard. The boxes are the
 * names of the hall, which are buttons and say how each part is doing. So the drawing lives: what is
 * pressed falls, what waits counts, and the hall goes on behind it.
 */
import type { Drawing } from "../content/diagram";
import { headOf, pathOf, routes, runsLater, sheetFor } from "./wires";
import css from "./diagram.css?inline";

const SVG = "http://www.w3.org/2000/svg";
/** What the address of a page ends with to open it like this. */
const HASH = "#diagram";
const [SEE, BACK] = ["See the diagram", "Back to 3D"];
/** Milliseconds in which the names travel between their shapes and their boxes. */
const TRAVEL = 700;
/** Pixels. Boxes that are narrower have smaller words. */
const SMALL = 124;

const labels = document.getElementById("labels")!;
const names = () => [...labels.children] as HTMLButtonElement[];

const board = document.createElement("div");
board.id = "flat";
const wires = document.createElementNS(SVG, "svg");
wires.ariaHidden = "true";
const legend = document.createElement("p");
legend.innerHTML = "<span>Visitor waits</span><span>Runs later</span>";
board.append(wires, legend);
const style = document.createElement("style");
style.textContent = css;
labels.before(style, board);

/** In the row with "Blueprint", for the parts of the page below the first. */
const change = document.createElement("button");
change.type = "button";
change.id = "change";
change.dataset.flat = "";
document.querySelector(".extras")!.prepend(change);

/** Whether the visitor wants it. It stays that way from one project to the next. */
let on = false;
let shown: Drawing | undefined;
/** Those of the pages so far. The names of one project are still there when the page of another arrives. */
const drawings: Drawing[] = [];
let lines: { path: SVGGElement; from: string; to: string }[] = [];

/** Finds the drawing of the system whose names are there. */
function read(): void {
  const ids = names().map(({ dataset }) => dataset.id!);
  shown = drawings.find(
    ({ kinds }) => ids.length === Object.keys(kinds).length && ids.every((id) => kinds[id]),
  );
}

const make = (name: string, d: string) => {
  const path = document.createElementNS(SVG, "path");
  path.setAttribute("class", name);
  path.setAttribute("d", d);
  return path;
};

function draw(): void {
  if (!on || !shown) return;
  const { clientWidth: wide, clientHeight } = board;
  const tall = clientHeight - legend.offsetHeight;
  if (wide <= 0 || tall <= 0) return;
  const { left, top } = board.getBoundingClientRect();
  const sheet = sheetFor(shown, { wide, tall });
  labels.style.setProperty("--wide", `${sheet.box.wide}px`);
  labels.style.setProperty("--tall", `${sheet.box.tall}px`);
  labels.classList.toggle("small", sheet.box.wide < SMALL);
  for (const button of names()) {
    const id = button.dataset.id!;
    const [x, y] = sheet.at[id]!;
    button.style.setProperty("--at", `translate(${left + x}px, ${top + y}px)`);
    button.dataset.kind = shown.kinds[id]!;
    button.dataset.with = shown.with[id] ?? "";
    // Without the hall there is no request to follow from here.
    button.disabled = labels.hidden && /client|device/.test(button.dataset.kind);
  }
  wires.setAttribute("viewBox", `0 0 ${wide} ${tall}`);
  wires.style.height = `${tall}px`;
  const ways = routes(sheet, shown.links);
  lines = shown.links.map(({ from, to }, i) => {
    const path = document.createElementNS(SVG, "g");
    const d = pathOf(ways[i]!);
    path.append(make("way", d), make("runs", d), make("head", headOf(ways[i]!)));
    return { path, from, to };
  });
  wires.replaceChildren(...lines.map(({ path }) => path));
  follow();
}

/** A line belongs to the two parts at its ends, and is as well as they are. */
function follow(): void {
  if (!on || !shown) return;
  const by = new Map(names().map((b) => [b.dataset.id, b.classList]));
  // What a press on a queue does next tells whether it is in use.
  const without = names().filter(
    (b) => b.dataset.kind === "queue" && b.ariaLabel && !b.ariaLabel.startsWith("Bypass"),
  );
  for (const b of names()) b.toggleAttribute("data-out", without.includes(b));
  const later = runsLater(shown, new Set(without.map((b) => b.dataset.id!)));
  lines.forEach(({ path, from, to }, i) => {
    path.classList.toggle("later", later[i]);
    const ends = [by.get(from), by.get(to)];
    path.classList.toggle(
      "cut",
      ends.some((c) => c?.contains("down")),
    );
    path.classList.toggle(
      "far",
      ends.some((c) => c?.contains("far")),
    );
  });
}

let travels: ReturnType<typeof setTimeout> | undefined;
function show(wanted: boolean, atOnce = false): void {
  const { classList } = document.body;
  const here = !!document.querySelector(".work [data-flat]");
  const flat = wanted && here;
  if (!atOnce && flat !== classList.contains("flat")) {
    classList.add("travels");
    clearTimeout(travels);
    travels = setTimeout(() => classList.remove("travels"), TRAVEL);
  }
  classList.toggle("flat", flat);
  change.hidden = !here || labels.hidden;
  change.textContent = flat ? "3D view" : "Diagram";
  for (const button of document.querySelectorAll<HTMLElement>("main [data-flat]")) {
    button.textContent = flat ? BACK : SEE;
    // Without the hall there is nothing to go back to.
    button.hidden = labels.hidden;
  }
  if (!flat) return;
  read();
  draw();
}

/** Other names: another system stands there. Without WebGL they are hidden, and this is the way to see them. */
new MutationObserver((changes) => {
  if (changes.some(({ type, target }) => type === "childList" && target === labels)) {
    read();
    draw();
  }
  if (changes.some(({ attributeName }) => attributeName === "hidden") && labels.hidden) {
    on = true;
    show(on, true);
  }
  follow();
}).observe(labels, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["class", "hidden", "aria-label"],
});
new ResizeObserver(draw).observe(board);

document.addEventListener("click", ({ target }) => {
  if (!(target as Element).closest?.("[data-flat]")) return;
  on = !on;
  show(on);
  const { hash, pathname, search } = location;
  if (on && !hash) history.replaceState(history.state, "", HASH);
  if (!on && hash === HASH) history.replaceState(history.state, "", pathname + search);
});
// The search leads here too, also from this page.
addEventListener("hashchange", () => {
  if (location.hash === HASH && !on) show((on = true));
});
document.addEventListener("astro:after-swap", () => show(on, true));
document.addEventListener("astro:page-load", () => {
  drawings.unshift(...JSON.parse(document.getElementById("drawings")?.textContent ?? "[]"));
  if (location.hash === HASH) on = true;
  show(on, true);
});
