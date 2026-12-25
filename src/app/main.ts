/** Joins the page, the simulation and the hall. The hall outlives page changes, sections do not. */
import { navigate } from "astro:transitions/client";
import { findSystem, systems } from "../content/systems";
import type { Question } from "../content/interview";
import type { NodeKind, SystemDef } from "../content/types";
import { type HallFile, isSmall, placeUrl } from "../hall/files";
import type { FormName } from "../hall/forms/registry";
import type { HallAssets } from "../hall/assets";
import type { Hall } from "../hall/hall";
import type { Shining } from "../hall/shine";
import { neighbours } from "../hall/pick";
import { type PlaceName, placeOf } from "../hall/buildings";
import { dip, OPENING, type View } from "../hall/shots";
import { hourOf } from "../hall/sky";
import {
  advance,
  canMend,
  canSqueeze,
  carries,
  createWorld,
  failOver,
  fallbackOf,
  GIVES_WAY,
  hasStandby,
  hasten,
  isOverloaded,
  JOBS_PER_UNIT,
  nextConnection,
  shutDown,
  squeeze,
  STEP,
  toggleOutage,
  wake,
  type Controls,
  type World,
  canLose,
  loseOne,
  running,
  REPLACE_SECONDS,
} from "../sim/engine";
import type { Replay } from "../sim/replay";
import { LEAD, Tape, type Settings } from "../sim/tape";
import { keeperOf, Twin } from "../sim/twin";
import { holding } from "./holding";
import { openAhead } from "./ahead";
import { Finder } from "./finder";
import type { KnobBar } from "./knob";
import type { ProjectList } from "./list";
import type { Meeting } from "./meet";
import { litBy } from "./lit";
import { linesOf, Log, SHORT } from "./log";
import { markOf } from "./mark";
import { Pour } from "./pour";
import { type Box, findRoom } from "./room";
import { isNewer } from "./release";
import { nameOf, readScene, SEEN_FALLING, STANDARD, writeScene, type Scene } from "./scene";
import { Sounding } from "./sounding";
import { Teller } from "./teller";
import type { Trial } from "./trial";
import { turning } from "./turning";

const READOUT_SECONDS = 0.12;

const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const stage = byId("stage");
const canvas = byId<HTMLCanvasElement>("hall");
const labels = byId("labels");
const sounding = new Sounding(byId<HTMLButtonElement>("sound"));
const dock = byId("dock");
const mark = byId("mark");
const loadInput = byId<HTMLInputElement>("load");
const autoscaleInput = byId<HTMLInputElement>("autoscale");
const limitInput = byId<HTMLInputElement>("limit");
const printButton = byId<HTMLButtonElement>("print");
const replayButton = byId<HTMLButtonElement>("replay");
const reportButton = byId<HTMLButtonElement>("report");
const timeline = byId<HTMLInputElement>("timeline");
const otherButton = byId<HTMLButtonElement>("other");
/** The share of answers of this system and of the other one. */
const shares = [...otherButton.querySelectorAll("b")];

const controls = {
  load: Number(loadInput.value),
  autoscale: autoscaleInput.checked,
  limit: limitInput.checked,
} satisfies Controls;
let world: World | undefined;
let hall: Hall | undefined;
let sections: HTMLElement[] = [];
let current: HTMLElement | undefined;
let lists: ProjectList[] = [];
let knob: KnobBar | undefined;
/** What takes the place of the title for a while: the tour, the challenge or the interview. */
let act: { step(seconds: number): void; end(): void; hit?(id: string): void } | undefined;
let sinceReadout = 0;
/** Nodes the current step explains. Empty means all of them. */
let focus: string[] = [];
/** The node under the pointer, and what it talks to. */
let traced: string | undefined;
let near: ReadonlySet<string> = new Set();
/** Whether the visitor has found out that shapes can be looked into, followed from, and flooded. */
let looked = false;
let rode = false;
let poured = false;
let mended = false;
let squeezed = false;
let stopped = false;
/** Whether the pointer is on the calls that wait, rather than on the queue they belong to. */
let onKnot = false;
/** The load that a visitor makes by holding a screen. */
const pour = new Pour();
/** Records what happens, and shows the last outage again. */
let tape: Tape | undefined;
/** What the numbers have said, for the lines beside them and for the report of an outage. */
let log: Log | undefined;
let replay: Replay | undefined;
/** The same system without the queue that carries the present outage. The water shows it. */
let twin: Twin | undefined;
/** Whether a hand is on the timeline. */
let grabbed = false;
/** Services that an address wants down, those whose standby takes over, and the seconds until then. */
let due: { slug: string; ids: string[]; saved: string[]; seconds: number } | undefined;
/** Seconds after a fall in which its replay says what a hand can do. */
const HINT_SECONDS = 1.8;

function setLoad(load: number): void {
  controls.load = load;
  loadInput.value = String(load);
  loadInput.style.setProperty("--fill", `${((load - 1) / 9) * 100}%`);
  byId("load-value").textContent = `${load}×`;
}

function setControls({ load, autoscale, limit }: Settings): void {
  if (load !== controls.load) setLoad(load);
  controls.autoscale = autoscaleInput.checked = autoscale;
  controls.limit = limitInput.checked = limit;
}

/** The code for it, fetched once there is something to show again. */
let replays: Promise<typeof import("../sim/replay") | undefined> | undefined;
/** Without a network there is none, and the next click tries again. */
const fetchReplay = () => (replays ??= import("../sim/replay").catch(() => (replays = undefined)));

/** Shows the last outage again. Whatever the visitor does next brings back the present. */
async function startReplay(): Promise<void> {
  const code = await fetchReplay();
  const incident = tape?.incident;
  if (!code || !world || !hall || !incident || replay) return;
  pour.cancel();
  trace(undefined);
  mirror(undefined);
  const { returns, seconds } = incident;
  hall.recall(incident);
  replay = new code.Replay(incident, world, { ...controls });
  // The part of the line in which something was down is red.
  const from = `${(LEAD / seconds) * 100}%`;
  const to = `${((returns.at(-1)?.at ?? seconds) / seconds) * 100}%`;
  timeline.style.setProperty("--from", from);
  timeline.style.setProperty("--to", to);
  timeline.max = String(seconds);
  offerReplay();
}

/** Nothing of the outage stays behind: the world and the controls are as they were. */
function endReplay(): void {
  if (!replay) return;
  setControls(replay.end());
  replay = undefined;
  // The hand may still be there, but the line goes away.
  grabbed = false;
  goOn();
  if (hall?.recalled) hall.leave();
  offerReplay();
  readout();
}

/** Time stands still under a hand on the hall, as long as there is something to walk around. */
function stopTime(): boolean {
  if (!hall?.stopTime()) return false;
  if (replay) replay.still = true;
  document.body.classList.add("still");
  return true;
}

function goOn(): void {
  if (replay) replay.still = false;
  hall?.goOn();
  document.body.classList.remove("still");
}

/** The button is there once an outage is over. */
function offerReplay(): void {
  replayButton.hidden = !hall || !tape?.incident;
  if (!replayButton.hidden) void fetchReplay();
  replayButton.textContent = replay ? "Live" : "Replay";
  replayButton.ariaLabel = replay ? "Live: back to the present" : "Replay the last outage";
  timeline.hidden = !replay;
  document.body.classList.toggle("replay", !!replay);
}

function playBack(seconds: number): void {
  if (!replay || !hall) return;
  setControls(replay.step(seconds, (id) => hall!.drop(id)));
  hall.follows(replay);
  if (!grabbed) timeline.value = String(replay.at);
  timeline.style.setProperty(
    "--fill",
    `${((replay.at / replay.incident.seconds) * 100).toFixed(2)}%`,
  );
  if (replay.over) endReplay();
}

/** Lets the water show the other system, or mirror the hall again. */
function mirror(other: Twin | undefined): void {
  if (!other && !twin) return;
  // An address may break something before anybody has touched the page.
  if (other) teller.prepare();
  twin = other;
  hall?.mirror(other);
}

function drop(id: string): void {
  if (!world) return;
  toggleOutage(world, id);
  const queue = world.nodes[id]!.down > STEP ? keeperOf(world, id) : undefined;
  if (hall && queue && !twin) mirror(new Twin(world, queue));
  hall?.drop(id);
  readout();
}

/** Seconds for which a stack says what it has lost, before it says what the next click does. */
const TELLS = 2.4;

/** Seconds. A standby that is less than this behind has as good as everything. */
const BEHIND = 0.15;

/**
 * What a click on a service does: one of its instances falls, and if there is no other or one is gone
 * already, all of it. The next click brings it back at once. A store has a standby for that.
 */
function strike(id: string, y?: number): void {
  if (world && canLose(world, id)) {
    loseOne(world, id, y === undefined ? undefined : hall?.instanceAt(id, y));
    return hall?.lose(id);
  }
  if (!world || !hasStandby(world, id)) return drop(id);
  failOver(world, id);
  readout();
}

/** A request can be followed from where it starts: a screen or a device. */
const isStart = (id: string | undefined) =>
  world?.def.nodes.some((n) => n.id === id && (n.kind === "client" || n.kind === "device"));

/** Services and stores have work inside. So do queues, but their note says what a click does. */
const opens = (kind: NodeKind) => kind === "service" || kind === "store";

const isQueue = (id: string) =>
  world?.def.nodes.some((n) => n.id === id && n.kind === "queue" && world!.nodes[id]!.down <= 0);

function reconnect(id: string): void {
  if (!world) return;
  nextConnection(world, id);
  // A request on its way was sent through the other system.
  hall?.leave();
}

/**
 * Clicking where requests start follows one. Clicking a queue leaves it out, to see what it is good
 * for, then lets the callers back off, then puts a circuit breaker in its place, then one with a store to fall back on, then the queue
 * again. Clicking any other shape takes it down, and a store that is down hands over to its standby.
 */
function press(id: string | undefined, y?: number): void {
  // What was cannot be changed.
  if (replay) return endReplay();
  if (id && act?.hit) return act.hit(id);
  if (!id) hall?.leave();
  else if (hall && isStart(id)) {
    hall.ride(id);
    rode = true;
  } else if (isQueue(id)) reconnect(id);
  else strike(id, y);
  if (id) teller.learned();
  pressed = traced;
  meeting?.close();
  // A finger has left already.
  if (touch) trace(undefined);
  if (id && !isStart(id)) record();
  readout();
}

/**
 * What a click on the calls that wait does: it leaves as many of them as the service can carry once it is
 * back, or lets everyone in again. Holding them does the same slowly, to find out how many that are.
 */
function pinch(id: string): void {
  if (!world) return;
  const s = world.nodes[id]!;
  s.budget = s.budget > 0 ? 0 : carries(world.def, id);
  squeezed = true;
  record();
  readout();
}

/** What the visitor did, as the end of an address that shows the same to someone else. */
function sceneNow({ def, nodes }: World): string {
  const which = (test: (s: World["nodes"][string]) => boolean) =>
    def.nodes.filter((n) => test(nodes[n.id]!)).map((n) => nameOf(n.label));
  return writeScene({
    ...controls,
    load: pour.rest ?? controls.load,
    section: current?.id === "top" ? "" : (current?.id ?? ""),
    bypass: which((s) => s.bypassed && !s.backoff && !s.breaker),
    budget: Math.round(Math.max(...def.nodes.map((n) => nodes[n.id]!.budget)) * JOBS_PER_UNIT),
    backoff: which((s) => s.backoff && !s.breaker),
    breaker: which((s) => s.breaker && !s.fallback),
    fallback: which((s) => s.fallback),
    // One that was just brought back is up at the next step.
    down: which((s) => s.down > STEP && s.standby <= 0),
    standby: which((s) => s.standby > 0),
  });
}

/** Puts that into the address, so that it can be copied. */
function record(): void {
  // The page for wrong addresses is dark by itself.
  if (!world || act || document.body.classList.contains("dark")) return;
  const hash = sceneNow(world);
  history.replaceState(history.state, "", hash || location.pathname + location.search);
}

/** Turns the scene into a sheet with a title block: the hall becomes its drawing, then the sheet lies there. */
async function print(): Promise<void> {
  if (!world || !hall?.standing || printButton.disabled) return;
  printButton.disabled = true;
  try {
    const { drawSheet, factsNow, showSheet } = await import("./sheet");
    readout(true);
    const { title } = world.def;
    const facts = factsNow(title, sceneNow(world), controls.load, labels, markOf(world));
    await showSheet(drawSheet(hall, facts, !touch), nameOf(title), hall.develop());
  } catch (error) {
    // The GPU went away while it drew. The hall comes back by itself, and so does the button.
    console.warn("The blueprint did not arrive.", error);
  } finally {
    printButton.disabled = false;
  }
}

/** Sets a system up as a scene says. The outage comes after `seconds`, or at once. */
function play(scene: Scene, seconds = 0): void {
  if (!world) return;
  teller.prepare();
  tell.classList.add("told");
  endReplay();
  const { slug, nodes } = world.def;
  pour.cancel();
  setControls(scene);
  for (const { id, label } of nodes.filter((n) => n.kind === "queue")) {
    const falls = scene.fallback.includes(nameOf(label));
    const fallback = falls && !!fallbackOf(world.def, id);
    const breaker = falls || scene.breaker.includes(nameOf(label));
    const backoff = breaker || scene.backoff.includes(nameOf(label));
    const bypassed = backoff || scene.bypass.includes(nameOf(label));
    const s = world.nodes[id]!;
    while (
      s.bypassed !== bypassed ||
      s.backoff !== backoff ||
      s.breaker !== breaker ||
      s.fallback !== fallback
    )
      reconnect(id);
    if (bypassed && !backoff) s.budget = scene.budget / JOBS_PER_UNIT;
  }
  const named = (names: string[]) =>
    nodes
      .filter((n) => names.includes(nameOf(n.label)) && n.kind !== "queue" && !isStart(n.id))
      .map((n) => n.id);
  const saved = named(scene.standby);
  due = { slug, ids: [...new Set([...named(scene.down), ...saved])], saved, seconds };
  fall(0);
}

/** Whether an address asked for the report, before there was anything to write. */
let awaited = false;
/** The report of the last outage, or of the one that goes on. The code for it comes with the click. */
async function openReport(): Promise<void> {
  awaited = false;
  const { showReport } = await import("./report");
  const outage = log?.outage;
  if (!world || !outage) return;
  const { slug, title } = world.def;
  const { load, states } = outage.moments.find((m) => m.at >= outage.began)!;
  const down = world.def.nodes.filter((_, i) => states[i]! > SHORT).map((n) => nameOf(n.label));
  const section = current?.id === "top" ? "" : (current?.id ?? "");
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  const page = canonical ?? location.origin + location.pathname;
  const base = import.meta.env.BASE_URL;
  const again = { ...STANDARD, section, load };
  showReport(
    stage,
    outage,
    title,
    page + writeScene({ ...again, down }),
    `${base}work/${slug}/#what-if`,
    (store) => play({ ...again, standby: [nameOf(store)] }, 0.8),
    () => (hall && tape?.incident ? () => void startReplay() : undefined),
  );
}
reportButton.addEventListener("click", () => void openReport());

/** Counts down to the outage of a scene. */
function fall(seconds: number): void {
  if (!due || (due.seconds -= seconds) > 0) return;
  const { slug, ids, saved } = due;
  due = undefined;
  if (slug !== world?.def.slug) return;
  for (const id of ids) if (world.nodes[id]!.down <= 0) drop(id);
  // The second time round everything is down already.
  if (ids.length === 0) for (const id of saved) failOver(world, id);
  else if (saved.length > 0) due = { slug, ids: [], saved, seconds: SEEN_FALLING };
}

/** Seconds until a system stands in place of another. Before that nobody would see it fail. */
const STANDS = 2.6;

/**
 * The tour through an outage, for whoever would rather watch than press, the challenge, for whoever would
 * rather press, and the interview, for whoever came with questions. Their code comes with the click.
 */
const shows = {
  tour: () => import("./tour"),
  challenge: () => import("./challenge"),
  interview: () => import("./interview"),
};
async function begin(name: keyof typeof shows, goal = "") {
  const acts = await shows[name]();
  if (act || !world || !current || !("opening" in current.dataset)) return;
  // Without shapes there is nothing to hit.
  if (stills && "Challenge" in acts) return;
  const before = { ...controls };
  const title = current.firstElementChild!;
  /** The next page brings its own system. */
  const back = () => {
    const system = current?.dataset.system;
    if (!system || document.documentElement.matches(".leaving")) return;
    stand(system);
    still("home");
  };
  const over = () => {
    act = undefined;
    back();
    play(STANDARD);
    setControls(before);
    // Nobody has to wait for the story to end.
    for (const { id } of world!.def.nodes) if (canMend(world!.nodes[id]!)) drop(id);
    shine([]);
    // What happened meanwhile has been told.
    meet(world!);
  };
  hall?.leave();
  play(STANDARD);
  if ("Tour" in acts) {
    const halt = (still: boolean) => hall && (hall.halted = still);
    const hands = { controls, setLoad, drop, light: shine };
    act = new acts.Tour(world, dock, title, hands, halt, over);
  } else if ("Interview" in acts) {
    const show = (asked?: Question) => {
      if (asked) {
        stand(asked.system);
        still(asked.system);
      } else back();
      play({ ...STANDARD, ...asked?.scene }, STANDS);
      shine(asked?.parts ?? []);
    };
    act = new acts.Interview(dock, title, show, goal, over);
  } else {
    const reset = () => {
      play({ ...STANDARD, ...acts.RULES });
      tape = new Tape(world!);
    };
    const fists = { strike, cut: reconnect, reset };
    act = new acts.Challenge(
      world,
      dock,
      title,
      fists,
      touch ? "Tap" : "Click",
      Number(goal) || 0,
      over,
    );
  }
}
byId("watch").addEventListener("click", () => void begin("tour"));
byId("ask").addEventListener("click", () => void begin("interview"));

/** Plays the scene of the address, if it has one. */
function playAddress(seconds: number): void {
  const [, name, goal] =
    /^#(tour|challenge|interview)(?:=(\d{1,4}|[a-z]+))?$/.exec(location.hash) ?? [];
  if (name) return void begin(name as keyof typeof shows, goal);
  if (location.hash === "#report" && world) {
    awaited = true;
    const { nodes, breaks } = world.def;
    const { label } = nodes.find((n) => n.id === breaks[0]![1])!;
    return play({ ...STANDARD, down: [nameOf(label)] }, seconds);
  }
  const scene = readScene(location.hash);
  if (!scene) return;
  if (scene.section) {
    document.getElementById(scene.section)?.scrollIntoView({ behavior: "instant" });
    follow();
  }
  play(scene, seconds);
}

const time = (seconds: number) =>
  seconds < 1 ? `${Math.round(seconds * 1000)} ms` : `${seconds.toFixed(1)} s`;

function trace(id: string | undefined): void {
  // Up close every shape is somewhere else.
  if (id === traced || hall?.inside || hall?.pouring || hall?.recalled || hall?.squeezing) return;
  traced = id;
  near = id && world ? neighbours(world.def, id) : new Set();
  hall?.trace(id);
  introduce();
  canvas.style.cursor = id ? "pointer" : "";
  readout();
}

/** The part that somebody points at says what it is. Its words come with the first move of a hand. */
let meeting: Meeting | undefined;
let meetings: Promise<void> | undefined;
/** The part that was pressed. It has said enough until somebody points at it again. */
let pressed: string | undefined;
function openMeetings(): void {
  meetings ??= Promise.all([
    import("./meet"),
    fetch(`${import.meta.env.BASE_URL}parts.json`).then((r) => r.json()),
  ])
    .then(([{ Meeting }, all]) => {
      meeting = new Meeting(stage, all, touch);
      describeNames();
      introduce();
    })
    .catch((error) => {
      console.warn("The parts have nothing to say.", error);
      // The next hand asks again.
      meetings = undefined;
    });
}
for (const hand of ["pointerover", "focusin"]) document.addEventListener(hand, openMeetings);

/** Only a part that works as it was built. Otherwise its name says what is wrong, which matters more. */
function introducible(id: string | undefined): id is string {
  if (!id || !world || !hall || act || replay || hall.riding || labels.inert) return false;
  if (document.body.matches(".flat, .dark")) return false;
  const s = world.nodes[id]!;
  const well = s.down <= 0 && running(s) >= s.instances && s.strain <= 0.2;
  return well && !s.bypassed && !s.breaker && !s.backoff;
}
function nameBox(id: string): Box | undefined {
  const i = world!.def.nodes.findIndex((n) => n.id === id);
  const [at, size] = [namePlaces[i], nameSizes[i]];
  if (!at || !size) return undefined;
  const top = at.y + size.above;
  return {
    left: at.x - size.wide / 2,
    right: at.x + size.wide / 2,
    top,
    bottom: top + size.tall,
  };
}
function introduce(): void {
  if (traced !== pressed) pressed = undefined;
  const box = traced !== pressed && introducible(traced) ? nameBox(traced) : undefined;
  if (!box) return meeting?.close();
  measureWords();
  meeting?.show(world!.def.slug, traced!, box, hall!.topOf(traced!), texts, lowest);
}

/** The queue whose waiting calls a pointer event means. */
const knotOf = (e: MouseEvent) =>
  e.target === canvas && !replay && !document.body.classList.contains("reading")
    ? hall?.knotAt(e.clientX, e.clientY)
    : undefined;

/** The node a pointer event means: a name, a row about it, the shape itself, or the calls that wait in place of it. */
function nodeOf(e: MouseEvent): string | undefined {
  if (document.body.classList.contains("reading")) return undefined;
  if (e.target === canvas) return knotOf(e) ?? hall?.nodeAt(e.clientX, e.clientY);
  return (e.target as Element).closest?.<HTMLElement>("[data-id]")?.dataset.id;
}

/** What stands on the plinths of the workshop: the project, its form, its name, and whether it has a page. */
const exhibits: [slug: string, form: FormName, title: string, page: boolean][] = JSON.parse(
  stage.dataset.exhibits ?? "[]",
);
/** The project a pointer event means. The full list covers the hall, and lets it through where it is empty. */
const plinthOf = (e: MouseEvent) =>
  e.target === canvas || (e.target as Element).matches?.(".list")
    ? hall?.plinthAt(e.clientX, e.clientY)
    : undefined;

/** A visitor who points at a plinth sees the name of the project, and its row in the list. */
function reach(slug: string | undefined): void {
  if (slug === reached) return;
  reached = slug;
  const title = exhibits.find((e) => e[0] === slug)?.[2] ?? "";
  for (const el of [canvas, ...sections]) {
    el.title = title;
    el.style.cursor = slug ? "pointer" : "";
  }
  for (const list of lists) list.reach(slug);
}
let reached: string | undefined;

/** Opens the page of a project, or the list if it has none. */
function visit(slug: string): void {
  const page = exhibits.find((e) => e[0] === slug)?.[3];
  const to = `${import.meta.env.BASE_URL}lab/${page ? `${slug}/` : ""}`;
  if (to !== location.pathname) void navigate(to);
}

/** Where the hall has put the names. */
let namePlaces: { x: number; y: number }[] = [];
/** What the hall needs to know to keep names apart. Read only when a text has changed. */
const nameSizes: { text: string; wide: number; tall: number; above: number }[] = [];
const words = document.createRange();

function measureNames(): void {
  [...labels.children].forEach((button, i) => {
    const text = button.textContent!;
    if (nameSizes[i]?.text === text) return;
    words.selectNodeContents(button);
    const { width, height, top } = words.getBoundingClientRect();
    nameSizes[i] = {
      text,
      wide: width,
      tall: height,
      above: top - button.getBoundingClientRect().top,
    };
  });
}
function measureAgain(): void {
  nameSizes.length = 0;
  measureNames();
}
// The type is smaller on small screens, and has its own width once it has arrived.
addEventListener("resize", measureAgain);
void document.fonts.ready.then(measureAgain);

function drawLabels(def: SystemDef): void {
  nameSizes.length = 0;
  labels.replaceChildren(
    ...def.nodes.map((n) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.id = n.id;
      button.append(n.label, document.createElement("small"));
      return button;
    }),
  );
  describeNames();
}
/** For whoever listens to the page: what a part is, once that is known, and what holding it does. */
function describeNames(): void {
  if (!world) return;
  const { slug, nodes } = world.def;
  nodes.forEach(({ id, kind }, i) => {
    const hold =
      kind === "client" || kind === "device"
        ? "Hold to send more and more requests"
        : opens(kind)
          ? "Hold to look inside"
          : kind === "queue"
            ? "Hold to look inside, or to let fewer calls retry"
            : "";
    const button = labels.children[i];
    if (button) button.ariaDescription = meeting?.tell(slug, id) || hold;
  });
}

/**
 * The numbers are read eight times a second and mostly stay the same. Writing a text again makes the
 * browser lay out the page again, even when it says the same.
 */
function put(el: Element, what: "textContent" | "className" | "ariaLabel", value: string): void {
  if (el[what] !== value) el[what] = value;
}

function metric(id: string, value: string, level: "" | "warn" | "bad" = ""): void {
  const box = byId(id);
  put(box, "className", level);
  put(box.lastElementChild!, "textContent", value);
}

/** The lines beside the numbers. */
const lines = [...document.querySelectorAll(".metrics svg")].map((svg) => svg.children);
function drawLines(): void {
  if (!log || dock.hidden) return;
  linesOf(log).forEach((paths, i) =>
    paths.forEach((path, j) => lines[i]![j]!.setAttribute("d", path)),
  );
}

const percent = (share: number) => `${(share * 100).toFixed(share > 0.9995 ? 0 : 1)}%`;

/** Where words stand on screen, for the line on the water, and how low that may lie. */
let texts: Box[] = [];
let lowest = 0;
let lineSize = { wide: 0, tall: 22 };
let headings: HTMLElement[] = [];
let sentences: HTMLElement[] = [];
const tell = byId("tell");
function measureWords(): void {
  lowest = dock.getBoundingClientRect().top;
  // Without the padding around it, which only makes it easier to hit.
  lineSize = { wide: otherButton.offsetWidth - 28, tall: 22 };
  texts = [...headings, ...sentences, tell].map((el) => {
    const words = document.createRange();
    words.selectNodeContents(el);
    return words.getBoundingClientRect();
  });
}

/** The light on each title, as it was written last. */
const lit = new WeakMap<HTMLElement, string>();

/** The titles stand in the hall, so its lights fall on them. At rest they are plain text. */
function lightTitles(shining: Shining): void {
  const calm = shining.lights.length === 0 && shining.left > 0.995;
  for (const title of headings) {
    if (calm && !lit.get(title)) continue;
    const box = title.getBoundingClientRect();
    const seen = box.bottom > 0 && box.top < innerHeight;
    const picture = seen ? litBy(box, shining) : "";
    if (picture === lit.get(title)) continue;
    lit.set(title, picture);
    title.style.backgroundImage = picture;
    title.classList.toggle("lit", picture !== "");
  }
}
/** On paper stands what is, not what a tap would do. */
function readout(onPaper = false): void {
  if (!world) return;
  const { success, latency, waiting, instances, def, nodes } = world;
  const riding = hall?.riding;
  const inside = hall?.inside;
  const comparing = !!hall?.comparing;
  document.body.classList.toggle("riding", !!riding || !!inside || !!hall?.squeezing || comparing);
  document.body.classList.toggle("comparing", comparing);
  // Not before the two differ, and only where the water is.
  otherButton.hidden = !hall || !twin || (!comparing && twin.world.success > success - 0.02);
  if (!otherButton.hidden) measureWords();
  if (twin) {
    put(shares[0]!, "textContent", percent(success));
    put(shares[1]!, "textContent", percent(twin.world.success));
  }
  metric("success", percent(success), success < 0.95 ? "bad" : success < 0.995 ? "warn" : "");
  metric("latency", time(latency), latency > 1.5 ? "bad" : latency > 0.4 ? "warn" : "");
  metric("waiting", String(Math.round(waiting * JOBS_PER_UNIT)));
  metric("instances", String(instances));

  const turnedAway = 1 - (world.share ?? 1);
  /** On a phone nothing hovers, so what lies on the water says at once what can be done. */
  const offered = (id: string) => traced === id || (touch && !onPaper);
  /** Its card says the same, and more. */
  const hinted = (id: string) => traced === id && !meeting?.open;
  const doored = (id: string) => def.links.some((l, i) => l.from === id && world!.doors[i]);
  def.nodes.forEach((n, i) => {
    const button = labels.children[i] as HTMLButtonElement;
    const s = nodes[n.id]!;
    const hot = isOverloaded(s) || s.strain > 0.2;
    const jobs = Math.round(s.queued * JOBS_PER_UNIT);
    let note = "";
    const spent = riding?.spent.get(n.id);
    if (s.down > 0)
      note =
        replay && !stopped && n.id === hall?.recalled && replay.at < LEAD + HINT_SECONDS
          ? "drag to stop time"
          : s.standby > 0
            ? "standby takes over"
            : offered(n.id) && hasStandby(world!, n.id)
              ? s.lag > BEHIND
                ? `use standby, ${s.lag.toFixed(1)} s behind`
                : "use the standby"
              : offered(n.id) && !mended && !onPaper && !replay && canMend(s)
                ? `hold to repair, ${Math.ceil(s.down)} s`
                : `${s.overrun ? "overrun, " : ""}back in ${Math.ceil(s.down)} s`;
    else if (inside === n.id)
      note =
        n.kind === "queue"
          ? `${jobs} waiting`
          : `${Math.round(Math.min(1, s.throughput / (n.capacity * running(s))) * 100)}% busy`;
    else if (running(s) < s.instances)
      note =
        traced === n.id && s.hurt < REPLACE_SECONDS - TELLS
          ? "take the rest down"
          : `${running(s)} of ${s.instances} instances`;
    else if (s.strain > 0.2) note = `gives way in ${Math.ceil(GIVES_WAY - s.strain)} s`;
    else if (s.served > 0) note = `answers ${Math.max(1, Math.round(s.age))} s old`;
    else if (s.open > 0) note = `open, retry in ${Math.ceil(s.open)} s`;
    else if (s.breaker)
      note =
        traced !== n.id
          ? s.fallback
            ? "fallback ready"
            : "breaker on"
          : !s.fallback && fallbackOf(def, n.id)
            ? "add a fallback"
            : "put the queue back";
    else if (s.bypassed) {
      const again = Math.round(s.again * JOBS_PER_UNIT);
      const most = Math.round(s.budget * JOBS_PER_UNIT);
      const grip = (traced === n.id && onKnot) || (touch && !onPaper && !replay);
      if (hall?.squeezing === n.id) note = `${most || again} may retry`;
      else if (grip && !squeezed && canSqueeze(s)) note = `hold to squeeze, ${again}`;
      else if (traced === n.id && onKnot)
        note = most
          ? "let all retry"
          : `let ${Math.round(carries(def, n.id) * JOBS_PER_UNIT)} retry`;
      else if (traced === n.id) note = s.backoff ? "add a breaker" : "add backoff";
      else if (most && again > 1) note = `${again} of ${most} may retry`;
      else if (most) note = `${most} may retry`;
      else if (s.next > 0) note = `next try in ${Math.ceil(s.next)} s`;
      else if (again > 1) note = `${again} retrying`;
      else note = s.backoff ? "backoff on" : "bypassed";
    } else if (
      riding?.done !== undefined &&
      riding.answers < riding.route.indexOf(n.id) &&
      n.id === riding.route.at(-1)
    )
      note = `done after ${time(riding.done)}`;
    else if (spent !== undefined) note = time(spent);
    else if (riding && isStart(n.id))
      note =
        n.id !== riding.route[0]
          ? ""
          : riding.failed !== undefined
            ? `failed after ${time(riding.failed)}`
            : riding.answered !== undefined
              ? `answered in ${time(riding.answered)}`
              : "";
    else if (doored(n.id) && turnedAway > 0.005)
      note = `${Math.round(turnedAway * 100)}% turned away`;
    else if (hall?.pouring === n.id) note = `${controls.load}×`;
    else if (hinted(n.id) && isStart(n.id))
      note = rode && !poured ? "hold for a crowd" : "follow a request";
    else if (hinted(n.id) && n.kind === "queue") note = "bypass it";
    else if (s.standby > 0)
      note = s.lag > BEHIND ? `standby, ${s.lag.toFixed(1)} s missing` : "on the standby";
    else if (hinted(n.id) && opens(n.kind) && !looked) note = "hold to look in";
    else if (traced === n.id && n.kind === "store" && s.lag > BEHIND)
      note = `standby ${s.lag.toFixed(1)} s behind`;
    else if (n.kind === "queue" && jobs > 2) note = `${jobs} waiting`;
    else if (s.instances > 1) note = `${s.instances} instances`;
    else if (hot) note = "overloaded";
    const apart = riding
      ? !riding.route.includes(n.id)
      : inside
        ? inside !== n.id
        : hall?.subject
          ? hall.subject !== n.id
          : hall?.squeezing
            ? !neighbours(def, hall.squeezing).has(n.id)
            : traced && !hall?.pouring
              ? !near.has(n.id)
              : focus.length > 0 && !focus.includes(n.id);
    const far = !apart ? "" : hall?.subject ? "gone" : "far";
    // In the first close-up nothing else calls for attention, not even trouble.
    const alarm = hot && far !== "gone";
    put(button, "className", s.down > 0 ? "down" : alarm ? "hot" : far);
    put(
      button,
      "ariaLabel",
      isStart(n.id)
        ? `Follow a request from ${n.label}`
        : s.down > 0
          ? `${n.label} is down. ${hasStandby(world!, n.id) ? "Use the standby" : "Bring it back"}`
          : n.kind === "queue"
            ? s.breaker
              ? !s.fallback && fallbackOf(def, n.id)
                ? `Fall back on the last answers in place of ${n.label}`
                : `Put ${n.label} back`
              : s.backoff
                ? `Add a circuit breaker in place of ${n.label}`
                : s.bypassed
                  ? `Let callers back off in place of ${n.label}`
                  : `Bypass ${n.label}`
            : canLose(world!, n.id)
              ? `Take one of ${s.instances} instances of ${n.label} down`
              : `Take ${n.label} down`,
    );
    put(button.lastElementChild!, "textContent", note);
  });
  // The one switch that would still save it. In a replay nobody can.
  const wanted = !replay && !limitInput.checked && def.nodes.some((n) => nodes[n.id]!.strain > 0.2);
  limitInput.classList.toggle("wanted", wanted);
  measureNames();
  // Until the hall stands the logo is as everybody knows it, with the crossbar on the floor.
  if (hall?.standing || stills) put(mark, "className", markOf(world));
  const ready = !!hall?.standing;
  if (printButton.hidden !== ready) return;
  printButton.hidden = !ready;
  lookAhead();
}

function tick(seconds: number): void {
  if (hall) sounding.step(seconds, (out) => hall!.listen(out));
  if (!world) return;
  // Scrolling, Escape and turning the hall make it let go.
  if (replay && !hall?.recalled) endReplay();
  if (!replay) live(seconds * (hall?.tempo ?? 1));
  else playBack(seconds);
  sinceReadout += seconds;
  if (sinceReadout > READOUT_SECONDS) {
    sinceReadout = 0;
    readout();
    drawLines();
    reportButton.hidden = !log?.outage || !!act;
    if (awaited && log?.outage) void openReport();
    if (hall) knob?.follow(hall.knob);
  }
}

function live(seconds: number): void {
  if (!world || seconds <= 0) return;
  // The clock of the opening stands still while the hall waits for its pictures.
  if (!hall?.waiting) fall(seconds);
  // Scrolling, Escape and other shapes make the hall let go as well.
  if (!hall?.pouring) pour.end();
  const load = pour.step(seconds);
  if (load !== undefined && load !== controls.load) setLoad(load);
  if (hall?.mending) hasten(world, hall.mending, seconds);
  if (hall?.squeezing) squeeze(world, hall.squeezing, seconds);
  advance(world, controls, seconds);
  if (!hall || hall.standing) act?.step(seconds);
  log?.record(controls, seconds);
  teller.step(controls, seconds);
  twin?.step(controls, seconds);
  if (twin?.over) mirror(undefined);
  const before = tape?.incident;
  tape?.record(seconds, controls);
  if (tape?.incident !== before) offerReplay();
}

/** The hall follows the clock of the visitor. `?hour=18` shows it at another time. */
const asked = Number.parseFloat(new URLSearchParams(location.search).get("hour") ?? "");

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
/** A finger never hovers, so what a tap would do has to stand there already. */
const touch = matchMedia("(pointer: coarse)").matches;
const finder = new Finder(
  byId<HTMLDialogElement>("finder"),
  byId<HTMLButtonElement>("find"),
  byId<HTMLButtonElement>("sound"),
  touch,
  () => rest(),
);

const teller = new Teller(
  tell,
  touch,
  ([way, id]) => {
    if (!world) return;
    endReplay();
    hall?.leave();
    if (way === "one") strike(id);
    else {
      due = { slug: world.def.slug, ids: [id], saved: way === "standby" ? [id] : [], seconds: 0 };
      fall(0);
    }
    record();
    readout();
  },
  (ids) => {
    for (const id of ids) drop(id);
    record();
  },
);

/** The hall takes this long to appear. An outage before that would fall in the dark. */
const OPENING_SECONDS = reducedMotion ? 1 : 5;
/** The same after a link on another page, when only the camera still has to arrive. */
const FOLLOWED_SECONDS = 2.5;
/** The address counts once, on arrival. Going back repeats nothing. */
let arrived = false;

/** The shot a section asks for. Sections without one cover the hall. */
const stopOf = (section: HTMLElement) =>
  "opening" in section.dataset ? OPENING : (section.dataset.view ?? section.dataset.system);

/** The building in which a section plays. */
const placeFor = (section: HTMLElement | undefined) =>
  (section?.dataset.place ?? "hall") as PlaceName;

/** What the hall shows for a section: the shot, and the shapes it lights. */
const pictureOf = ({ dataset }: HTMLElement, stop: string) =>
  [stop, dataset.form, dataset.focus, dataset.parts].join();

/** Without WebGL the hall is a photograph of what would stand in it. `pnpm pictures` takes them. */
let stills = false;
function still(name: string): void {
  if (stills)
    canvas.style.background = `url(${import.meta.env.BASE_URL}share/${name}.jpg) center / cover`;
}

/** Asks for the project form of a section. Sections without one leave the form as it is. */
function gather(section: HTMLElement | undefined): void {
  const form = section?.dataset.form;
  if (!form) return;
  hall?.stage(section.dataset);
  still(form);
}
// A drawing is another form for its section, see board.ts.
addEventListener("drawn", (e) => gather(e.target as HTMLElement));
/** The parts of the form that a step explains. */
const partsOf = ({ dataset }: HTMLElement) => dataset.parts?.split(" ").filter(Boolean) ?? [];

/** The knob belongs to one form, and has nothing to turn without a hall. */
const showKnob = () =>
  knob?.show(!!hall && current?.dataset.form === knob.form && !current.matches(".inside"));

/** On arrival: the form in view, or else the first one further down, so that it is ready in time. */
const gatherFirst = () =>
  gather(current?.dataset.form ? current : sections.find((s) => s.dataset.form));

/** Where the reader stands between two systems. */
function viewNow(): View {
  const stops = sections.filter(stopOf);
  const tops = stops.map((s) => s.getBoundingClientRect().top);
  const last = Math.max(
    0,
    tops.findLastIndex((top) => top <= 0),
  );
  const next = Math.min(stops.length - 1, last + 1);
  // Lists and notes are as long as they need to be, so the camera waits for their last screen.
  const long = stops[last]!.matches(".list, .note");
  const way = Math.min(tops[next]! - tops[last]!, long ? innerHeight : Infinity);
  const blend = way > 0 ? Math.min(1, Math.max(0, 1 - tops[next]! / way)) : 0;
  if (reducedMotion) {
    // The cut hides in the dark. Two sections that share a picture need none.
    const [a, b] = [stops[last]!, stops[next]!].map((s) => pictureOf(s, stopOf(s)!));
    stage.style.setProperty("--dip", String(a === b ? 1 : dip(blend)));
  }
  return {
    from: stopOf(stops[last]!)!,
    to: stopOf(stops[next]!)!,
    // Without motion the camera cuts from shot to shot.
    blend: reducedMotion ? Math.round(blend) : blend,
    textBeside: stops[last]!.matches(".work, .step, .next"),
    places: [placeFor(stops[last]), placeFor(stops[next])],
  };
}

/** Words fade while the camera travels, so a title never slides across the system. Pictures do not. */
function fadeWords(): void {
  for (const s of sections) {
    if (!s.matches(".slide, .step:not(.inside), [data-opening]")) continue;
    const away = Math.abs(s.getBoundingClientRect().top) / innerHeight;
    s.style.setProperty("--near", String(Math.min(1, Math.max(0, 1 - (away - 0.08) / 0.2))));
  }
}

/** The section under the reading line decides which system stands in the hall. */
function follow(): void {
  for (const list of lists) list.scroll();
  if (sections.some(stopOf)) hall?.aim(viewNow());
  if (hall) fadeWords();
  const line = innerHeight * 0.5;
  const section = sections.find((s) => {
    const box = s.getBoundingClientRect();
    return box.top <= line && box.bottom > line;
  });
  if (!section || section === current) return;
  current = section;
  lookAhead();
  if (!("opening" in section.dataset)) act?.end();

  const slug = section.dataset.system;
  // A list is read like the last sections: no names and no controls next to it.
  document.body.classList.toggle("reading", !slug || section.matches(".list"));
  document.body.classList.toggle("covered", !stopOf(section));
  document.body.classList.toggle("opening", "opening" in section.dataset);
  document.body.classList.toggle("choosing", section.matches(".slide"));
  document.body.classList.toggle("drilling", section.matches(".work"));
  document.body.classList.toggle("stepping", section.matches(".step"));
  document.body.classList.toggle("noting", section.matches(".note"));
  document.body.classList.toggle("inside", section.matches(".inside"));
  // A list may show the names of the parts it speaks of, but they are not there to be pressed.
  labels.inert = document.body.classList.contains("reading");
  lightUp(section);
  hall?.light(partsOf(section));
  showKnob();
  gather(section);
  if (slug) {
    stand(slug);
  }
  if (section.dataset.place === "shaft") still("about");
  else if (slug) still("opening" in section.dataset ? "home" : slug);
  readout();
}

/** Lights the parts of the system that a section, or a row of a list, speaks of. */
function lightUp({ dataset }: HTMLElement): void {
  shine(dataset.focus?.split(" ").filter(Boolean) ?? []);
  // One piece of work on its way, see follow.ts.
  hall?.carry(dataset.way?.split(" "));
}
function shine(ids: string[]): void {
  focus = ids;
  hall?.focusOn(ids);
}

/** What a list shows for the row in hand. */
function present(list: HTMLElement): void {
  gather(list);
  lightUp(list);
  const { system } = list.dataset;
  if (!system) return;
  stand(system);
  still(system);
}

// The page for comparing shows the project of the column in hand.
document.addEventListener("stand", (e) => present(e.target as HTMLElement));
/** The page of problems tries things out, each time on a system that nobody has touched. See solve.ts. */
document.addEventListener("trial", (e) => {
  const { detail } = e as CustomEvent<Trial>;
  stand(detail.system, true);
  play(detail.scene, detail.seconds);
  detail.world = world!;
});

/** Nobody has seen anything happen to this system yet. */
function meet(system: World): void {
  log = new Log(system);
  teller.meet(system);
}

function stand(slug: string, again = false): void {
  if (slug === world?.def.slug && !again) return;
  endReplay();
  trace(undefined);
  mirror(undefined);
  world = createWorld(findSystem(slug));
  tape = new Tape(world);
  drawLabels(world.def);
  meet(world);
  hall?.show(world);
  offerReplay();
  readout();
}

/** The page for wrong addresses: everything is down until the visitor leaves it. */
function setDark(dark: boolean): void {
  document.body.classList.toggle("dark", dark);
  if (!world) return;
  mirror(undefined);
  if (dark) shutDown(world);
  else if (Object.values(world.nodes).every((s) => s.down === Infinity)) {
    wake(world);
    // Nobody saw it fall.
    tape = new Tape(world);
    meet(world);
  }
  offerReplay();
  readout();
}

/** On a small screen the menu covers everything. */
const covers = matchMedia("(max-width: 600px), (max-height: 479px)");

/** A game of the Lab is open over the page, see arcade.ts. */
let playing = false;
/** Nothing is drawn while solid sections, the menu or a game cover the whole screen. */
function rest(): void {
  const seen = sections.some((s) => stopOf(s) && s.dataset.seen === "true");
  if (seen && !playing && !(finder.isOpen && covers.matches)) hall?.resume();
  else hall?.pause();
}
const covered = new IntersectionObserver((entries) => {
  for (const e of entries) (e.target as HTMLElement).dataset.seen = String(e.isIntersecting);
  rest();
});

/** Lists stand further down on the front page, so their code comes with the first touch. */
async function readLists(): Promise<void> {
  const long = sections.filter((s) => s.querySelector(".rows:not(.first)"));
  if (!long.length || lists.length) return;
  const { ProjectList } = await import("./list");
  if (!long[0]!.isConnected || lists.length) return;
  lists = long.map((s) => new ProjectList(s, stage, reducedMotion, present));
  for (const list of lists) list.scroll();
}

function mount(): void {
  covered.disconnect();
  sections = [...document.querySelectorAll<HTMLElement>("main > section")];
  // Only those with the hall behind them.
  const all = (names: string) =>
    sections.filter(stopOf).flatMap((s) => [...s.querySelectorAll<HTMLElement>(names)]);
  headings = all("h1, h2");
  sentences = all(".brief");
  current = undefined;
  lists = [];
  if (stirred || sections.some((s) => s.matches(".list"))) void readLists();
  const bar = document.getElementById("knob");
  hall?.turn(undefined);
  knob = undefined;
  // Only the pages of the Lab have one.
  if (bar)
    void import("./knob").then(({ KnobBar }) => {
      if (!bar.isConnected) return;
      knob = new KnobBar(bar, () => hall);
      showKnob();
    });
  const burn = document.getElementById("fire");
  if (burn)
    void import("./burn").then(({ Burn }) => {
      if (burn.isConnected) new Burn(burn, () => hall);
    });
  const whip = document.getElementById("whip");
  if (whip)
    void import("./whip").then(({ Whip }) => {
      if (whip.isConnected) new Whip(whip, () => hall);
    });
  const ship = document.getElementById("ship");
  if (ship)
    void import("./ship").then(({ Ship }) => {
      if (ship.isConnected) new Ship(ship, () => hall);
    });
  // A reload can land below the work, where no section names a system. The last one passed stands.
  const passed = sections.filter(
    (s) => s.dataset.system && s.getBoundingClientRect().top <= innerHeight * 0.5,
  );
  const slug = passed.at(-1)?.dataset.system;
  if (slug) stand(slug);
  // The Lab names no system. The hall still needs one: its dust becomes the picture of a project.
  else if (!world) stand(systems[0]!.slug);
  setDark(sections.some((s) => "dark" in s.dataset));
  follow();
  if (!arrived) playAddress(hall ? FOLLOWED_SECONDS : OPENING_SECONDS);
  arrived = true;
  gatherFirst();
  for (const s of sections) if (stopOf(s)) covered.observe(s);
  lookAhead();
}

const small = isSmall(touch, Math.min(screen.width, screen.height));
/** Those that the visitor could go to, and that are here or on their way. */
const brought = new Set<PlaceName>();

/** The building behind a link of this site. */
const behind = ({ pathname, hash }: HTMLAnchorElement): PlaceName =>
  hash === "#contact"
    ? "surface"
    : pathname.endsWith("/about/")
      ? "shaft"
      : placeOf(
          /\/(?:work\/([\w-]+)|(lab)(?:\/[\w-]+)?)\/$/.exec(pathname)?.slice(1).join("") ?? "",
        );

/** Where the links of a section lead. A list of several rooms does not say which one it will be. */
function leadsTo(section: HTMLElement): PlaceName[] {
  const links = [...section.querySelectorAll<HTMLAnchorElement>("a[href]")];
  const places = [...new Set(links.map(behind))].filter((place) => place !== "hall");
  return places.length > 1 ? [] : places;
}

/** Other buildings that this section and the next one lead to. All of them lead back to the hall. */
function placesAhead(): PlaceName[] {
  const at = Math.max(0, current ? sections.indexOf(current) : 0);
  const next = sections.slice(at, at + 2).flatMap(leadsTo);
  // Every page ends on the roof. It has time until the reader comes near.
  const here = sections.filter((s, i) => placeFor(s) !== "surface" || i <= at + 2).map(placeFor);
  return [...new Set<PlaceName>(["hall", ...here, ...next])];
}

/** Fetches them once this one stands, so that a visitor who goes there does not wait at the door. */
const sparing = () => !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData;

/** What lies on the roof, if the visit begins there: on the front page, with nothing else to show first. */
async function roofFirst(section: HTMLElement): Promise<HallAssets | undefined> {
  // An address with something behind it leads there.
  if (!("opening" in section.dataset) || location.hash) return undefined;
  if (reducedMotion || sparing()) return undefined;
  try {
    const { loadHall } = await import("../hall/assets");
    const roof = await loadHall(
      // It is of the same concrete as the hall, which brings that along.
      (file) =>
        file === "tConcrete"
          ? undefined
          : placeUrl(import.meta.env.BASE_URL, "surface", file, small),
      Promise.resolve(),
    );
    await roof.whole;
    return roof;
  } catch (error) {
    console.warn("The roof did not arrive.", error);
    return undefined;
  }
}
/** Milliseconds that the hall waits for that. */
const ROOF_LATE = 500;

function lookAhead(): void {
  if (!hall?.standing) return;
  hall.nearby = placesAhead();
  if (sparing() || !stirred) return;
  for (const place of hall.nearby) void bring(place);
}

/**
 * Whoever only looks at the first picture goes nowhere, and needs no other building. The first touch, key
 * or movement comes some time before the click that leads there.
 */
let stirred = false;
for (const sign of ["pointermove", "pointerdown", "keydown", "wheel", "scroll"])
  addEventListener(
    sign,
    () => {
      if (stirred) return;
      stirred = true;
      teller.prepare();
      lookAhead();
      void readLists();
    },
    { once: true, passive: true },
  );

// The menu is on every page, and a list leads to many places. So what is behind those links is only
// fetched once somebody reaches for one of them.
for (const reach of ["pointerover", "focusin"])
  document.addEventListener(reach, ({ target }) => {
    const link = (target as Element).closest?.<HTMLAnchorElement>("a[href]");
    if (link && hall?.standing && link.origin === location.origin) void bring(behind(link));
  });

async function bring(place: PlaceName): Promise<void> {
  if (!hall || brought.has(place) || hall.has(place)) return;
  brought.add(place);
  try {
    const { loadHall } = await import("../hall/assets");
    const urlOf = (file: HallFile) => placeUrl(import.meta.env.BASE_URL, place, file, small);
    await hall.prepare(place, await loadHall(urlOf, Promise.resolve(), hall.shared));
  } catch (error) {
    // The page plays in the building that is there.
    console.warn(`The ${place} did not arrive.`, error);
  } finally {
    brought.delete(place);
  }
}

async function openHall(): Promise<void> {
  if (!world || !current) return;
  try {
    const code = import("../hall/hall");
    const place = placeFor(sections[0]);
    const above = roofFirst(current);
    const [{ Hall }, assets] = await Promise.all([
      code,
      import("../hall/assets").then((m) =>
        m.loadHall((file) => placeUrl(import.meta.env.BASE_URL, place, file, small), code),
      ),
    ]);
    const roof = await Promise.race([
      above,
      new Promise<undefined>((done) => setTimeout(done, ROOF_LATE, undefined)),
    ]);
    hall = new Hall({
      canvas,
      coarsePointer: touch,
      reducedMotion,
      place,
      assets,
      roof,
      world,
      exhibits: exhibits.map(([slug, form]) => ({ slug, form })),
      ahead: systems.filter((d) => document.querySelector(`main [data-system="${d.slug}"]`)),
      view: viewNow(),
      hour: () => (Number.isNaN(asked) ? hourOf(new Date()) : asked),
      load: () => controls.load,
      nameSizes: () => nameSizes,
      onFrame: tick,
      onLabels(points, visible) {
        // Reads places on the page, so it comes before anything is written.
        if (hall) lightTitles(hall.shining);
        namePlaces = points;
        points.forEach(({ x, y }, i) => {
          const style = (labels.children[i] as HTMLElement).style;
          style.transform = `translate(-50%, 0) translate(${x}px, ${y}px)`;
          style.visibility = visible ? "visible" : "hidden";
        });
        if (meeting?.open) {
          const box = visible && introducible(traced) && nameBox(traced);
          if (box) meeting.move(box);
          else meeting.close();
        }
        if (otherButton.hidden || !hall) return;
        const { shore, comparing } = hall;
        const names = points.map(({ x, y }, i): Box => {
          const { wide, tall, above } = nameSizes[i]!;
          return {
            left: x - wide / 2,
            right: x + wide / 2,
            top: y + above,
            bottom: y + above + tall,
          };
        });
        const room = comparing
          ? shore
          : findRoom(shore, lineSize, names, texts, { right: innerWidth, bottom: lowest });
        const { style } = otherButton;
        style.visibility = room ? "visible" : "hidden";
        if (!room) return;
        const across = comparing ? "0" : `calc(${room.x}px - 50%)`;
        style.transform = `translate(${across}, calc(${room.y}px - 50%))`;
      },
    });
    sounding.ready();
    hall.focusOn(focus);
    hall.light(partsOf(current));
    if (due?.ids[0]) hall.arrive(due.ids[0]);
    showKnob();
    gatherFirst();
    if (import.meta.env.DEV) Object.assign(window, { hall });
  } catch (error) {
    // No WebGL: the text, the controls and the numbers still work.
    console.warn("The 3D hall could not start.", error);
    labels.hidden = true;
    stills = true;
    if (act?.hit) act.end();
    teller.learned();
    if (current.dataset.place === "shaft") still("about");
    else still("opening" in current.dataset ? "home" : world.def.slug);
    gather(current);
    let last = performance.now();
    setInterval(() => {
      const now = performance.now();
      tick((now - last) / 1000);
      last = now;
    }, 100);
  }
}

loadInput.addEventListener("input", () => {
  const load = Number(loadInput.value);
  endReplay();
  pour.cancel();
  setLoad(load);
});
// Not on every step of a drag: browsers limit how often an address may change.
loadInput.addEventListener("change", record);
autoscaleInput.addEventListener("change", () => {
  const { checked } = autoscaleInput;
  endReplay();
  controls.autoscale = autoscaleInput.checked = checked;
  record();
});
limitInput.addEventListener("change", () => {
  const { checked } = limitInput;
  endReplay();
  controls.limit = limitInput.checked = checked;
  record();
});
printButton.addEventListener("click", () => void print());
otherButton.addEventListener("click", () => {
  if (hall?.comparing) hall.leave();
  else hall?.compare();
  readout();
});
replayButton.addEventListener("click", () => (replay ? endReplay() : void startReplay()));
// Some phones move a slider only by its thumb, which is a hairline here. So the whole line listens.
const seekTo = (e: PointerEvent) => {
  if (!replay) return;
  const { left, width } = timeline.getBoundingClientRect();
  const at = Math.min(1, Math.max(0, (e.clientX - left) / width)) * replay.incident.seconds;
  timeline.value = String(at);
  replay.seek(at);
};
timeline.addEventListener("pointerdown", (e) => {
  if (!replay || e.button > 0) return;
  grabbed = true;
  timeline.setPointerCapture(e.pointerId);
  seekTo(e);
});
timeline.addEventListener("pointermove", (e) => grabbed && seekTo(e));
for (const sign of ["pointerup", "pointercancel", "lostpointercapture"])
  timeline.addEventListener(sign, () => {
    grabbed = false;
    replay?.release();
  });
// Keys, and the tools of people who do not use a pointer.
timeline.addEventListener("input", () => {
  if (grabbed || !replay) return;
  replay.seek(Number(timeline.value));
  replay.release();
});
const wasHeld = holding(
  [labels, canvas],
  (e) => {
    const id = e instanceof KeyboardEvent ? traced : nodeOf(e);
    // In a replay a hand on the hall stops time. It may turn the hall then, or just hold it.
    if (replay && e.target === canvas) return () => (stopTime(), (stopped = true));
    // Nothing but the hall itself.
    if (!id && e instanceof PointerEvent) return () => hall?.draft(e) ?? false;
    if (!id || replay) return undefined;
    return () => {
      if (hall && isStart(id)) {
        poured = true;
        pour.begin(controls.load);
        hall.pour(id);
        readout();
        return true;
      }
      if (world && canMend(world.nodes[id]!)) return (mended = !!hall?.mend(id));
      if (hall?.squeeze(id)) {
        squeezed = true;
        readout();
        return true;
      }
      if (!hall?.enter(id)) return false;
      looked = true;
      readout();
      return true;
    };
  },
  () => {
    if (hall?.drafting) return hall.finish();
    if (replay) return;
    const id = hall?.squeezing;
    hall?.leave();
    if (id && world) {
      // Whole jobs, so that the address says the same.
      const s = world.nodes[id]!;
      s.budget = Math.round(s.budget * JOBS_PER_UNIT) / JOBS_PER_UNIT;
      record();
    }
    readout();
  },
);
const wasDrag = turning(
  canvas,
  () => hall?.orbit,
  () => {
    if (stopTime()) stopped = true;
    // Down at the water a hand looks around, and the comparison goes on.
    else if (!hall?.comparing) hall?.leave();
  },
  goOn,
  // In a replay the hand that stops time is the one that turns the hall.
  () => wasHeld() && !replay,
);
for (const surface of [labels, canvas])
  surface.addEventListener("click", (e) => {
    if (wasHeld() || (surface === canvas && wasDrag())) return;
    const knot = knotOf(e);
    const plinth = plinthOf(e);
    if (plinth) visit(plinth);
    else if (knot) pinch(knot);
    else {
      const id = nodeOf(e);
      // Nothing hovers under a finger, so the first tap on a name asks, and the second one presses.
      if (touch && surface === labels && !(meeting?.open && traced === id) && introducible(id))
        return trace(id);
      press(id, surface === canvas ? e.clientY : undefined);
    }
  });
// A finger has no hover: it would leave the light on after the tap.
document.addEventListener("pointermove", (e) => {
  if (e.pointerType === "touch") return;
  // The hand holds the hall now, not a shape.
  const free = !document.documentElement.matches(".turning");
  const was = onKnot;
  onKnot = free && knotOf(e) !== undefined;
  reach(free ? plinthOf(e) : undefined);
  trace(free ? nodeOf(e) : undefined);
  if (was !== onKnot) readout();
});
document.documentElement.addEventListener(
  "pointerleave",
  // A finger leaves after every tap, and the name that it asked goes on speaking.
  (e) => {
    if (e.pointerType !== "touch") (trace(undefined), reach(undefined));
  },
);
document.addEventListener("click", (e) => {
  const plinth = e.target !== canvas && plinthOf(e);
  if (plinth) visit(plinth);
});
labels.addEventListener("focusin", (e) => {
  if ((e.target as Element).matches(":focus-visible"))
    trace((e.target as HTMLElement).closest("button")?.dataset.id);
});
labels.addEventListener("focusout", () => trace(undefined));
// The buttons of a project page, see parts.ts. With a load of their own they speak of the system as it was built.
document.addEventListener("break", ({ detail: { slug, load, broken } }: CustomEventInit) => {
  if (slug !== world?.def.slug) return;
  if (load) {
    play({ ...STANDARD, load });
    record();
  }
  if (broken && (broken[0] !== "one" || canLose(world!, broken[1]))) teller.hit(broken);
});
/** Where the hall stands beside a note. Elsewhere the text covers it. */
const beside = matchMedia("(min-width: 861px) and (min-height: 480px)");
// The experiments of a note play next to its text, if there is room for both.
document.addEventListener(
  "click",
  (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>(".note a[href]");
    if (!link || !current || !beside.matches || !hall || e.metaKey || e.ctrlKey || e.shiftKey)
      return;
    const scene = link.pathname === import.meta.env.BASE_URL && readScene(link.hash);
    if (!scene || (scene.section || systems[0]!.slug) !== current.dataset.system) return;
    // Before the router sees the click, which would open the home page for it.
    e.preventDefault();
    play(scene, 0.8);
  },
  true,
);
/** What the router wrote about this page. Without it, Back would change the address and not the page. */
let entry: unknown;
document.addEventListener("astro:page-load", () => (entry = history.state));
// Another address in the same page. Entries of the router have a state: going back repeats nothing.
addEventListener("hashchange", () => {
  if (history.state !== null) return;
  history.replaceState(entry, "");
  playAddress(0.8);
});
addEventListener(
  "scroll",
  () => {
    // The shapes move away from under a resting pointer.
    trace(undefined);
    hall?.leave();
    follow();
  },
  { passive: true },
);
document.addEventListener("keydown", (e) => e.key === "Escape" && hall?.leave());
/** Milliseconds for the words of a page to leave. They fade while the next page loads. */
const LEAVE = 220;
document.addEventListener("astro:before-preparation", (e) => {
  document.querySelector<HTMLDialogElement>("#sheet")?.close();
  arrived = e.navigationType === "traverse";
  const { loader } = e;
  const root = document.documentElement;
  root.classList.remove("arriving");
  if (!reducedMotion) root.classList.add("leaving");
  e.loader = async () => {
    const faded = new Promise((done) => setTimeout(done, reducedMotion ? 0 : LEAVE));
    const load = async () => {
      const page = e.formData ? undefined : await openAhead(e.to);
      if (page) e.newDocument = page;
      else await loader();
    };
    await Promise.all([load(), faded]);
    if (e.defaultPrevented || !isNewer(e.newDocument, document)) return;
    // The site was updated during this visit. Astro then lets the browser load the page as a whole.
    e.preventDefault();
    // Going back, the address is there already, and the browser would only scroll.
    if (e.navigationType === "traverse") location.reload();
  };
});
document.addEventListener("astro:after-swap", () => {
  const root = document.documentElement;
  root.classList.remove("leaving");
  // Only after a page change: on the first visit the words are there from the start.
  root.classList.add("arriving");
});
/** The card of An, see card.ts. Its links lead to the contact file, for whoever has no scripts. */
const cardLink = () => document.querySelector<HTMLAnchorElement>("a[data-card]")!.href;
const openCard = () => void import("./card").then(({ showCard }) => showCard(cardLink()));
const cardAsked = () => location.hash === "#card" && openCard();
addEventListener("hashchange", cardAsked);
document.addEventListener("astro:page-load", cardAsked);
document.addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || !(e.target as Element).closest("a[data-card]")) return;
  e.preventDefault();
  openCard();
});
document.addEventListener("hush", (e) => sounding.hush((e as CustomEvent<boolean>).detail));
/** Where a game opens over the page. Two pictures in 3D are too much for phones: they go to its own page. */
const roomy = matchMedia("(min-width: 1000px) and (min-height: 560px) and (pointer: fine)");
document.addEventListener("click", (e) => {
  const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-game]");
  if (!link || !roomy.matches || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  import("./arcade").then(
    ({ play }) =>
      play(link, (open) => {
        playing = open;
        sounding.hush(open);
        rest();
      }),
    () => location.assign(link.href),
  );
});
/** A first message to send comes along shortly before the last section does. */
const nearEnd = new IntersectionObserver(
  ([end]) =>
    end!.isIntersecting &&
    void import("./letter").then(({ Letter }) => Letter.at(end!.target as HTMLElement)),
  { rootMargin: "100%" },
);
document.addEventListener("astro:page-load", () => {
  mount();
  nearEnd.disconnect();
  nearEnd.observe(byId("contact"));
  dock.hidden = false;
  if (!hall) void openHall();
});
