/**
 * Photographs the hall for link previews, and for visitors without WebGL: the opening, every system
 * and every Lab form, as public/share/<name>.jpg. Run it after the hall or a form has changed.
 *
 *   pnpm pictures            all of them
 *   pnpm pictures walker     only some
 *
 * Needs Google Chrome and a graphics card. CHROME names another Chromium.
 */
import { spawn } from "node:child_process";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dev } from "astro";

const root = fileURLToPath(new URL("..", import.meta.url));
const chromePath =
  process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const WIDTH = 1200;
const HEIGHT = 630;
/** The screen is wider than the picture, so the subject can be cut out of its middle. */
const SCREEN = 1820;
const MOST_BYTES = 120_000;

const read = (path) => readFile(join(root, path), "utf8");
const systems = [...(await read("src/content/systems.ts")).matchAll(/^\s+slug: "(.+?)"/gm)];
const forms = (await read("src/hall/forms/registry.ts")).match(/FORMS = \{(.+?)\}/s)[1];
const all = [
  { name: "home", page: "/", view: "opening" },
  // The lists have a side of the building that no other picture shows.
  { name: "work", page: "/work/", view: "work", turn: -50, at: 0.62 },
  { name: "lab", page: "/lab/", view: "lab", form: "walker", turn: -35, at: 0.5 },
  // Here, too, the camera leans to the left, to leave room for words.
  { name: "about", page: "/about/", view: "storey-1", at: 0.67 },
  { name: "surface", page: "/work/", view: "contact", end: true, at: 0.62 },
  ...systems.map(([, slug]) => ({ name: slug, page: `/work/${slug}/`, view: slug })),
  ...forms
    .match(/\w+/g)
    .map((name) => ({ name, page: "/lab/", view: "lab", form: name, at: 0.67 })),
];
const wanted = process.argv.slice(2);
const shots = all.filter(({ name }) => !wanted.length || wanted.includes(name));
if (!shots.length) throw new Error(`Choose from ${all.map(({ name }) => name).join(", ")}`);

const site = await dev({ root, logLevel: "error", server: { port: 4390 } });
const profile = await mkdtemp(join(tmpdir(), "pictures-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--hide-scrollbars",
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);

/** The few words of the DevTools protocol that this needs. */
async function connect() {
  const address = await new Promise((found, failed) => {
    let said = "";
    chrome.on("error", failed);
    chrome.stderr.on("data", (data) => {
      const match = (said += data).match(/ws:\/\/\S+/);
      if (match) found(match[0]);
    });
  });
  const socket = new WebSocket(address);
  await new Promise((open) => (socket.onopen = open));
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const { id, result, error } = JSON.parse(data);
    const answer = waiting.get(id);
    if (!answer) return;
    waiting.delete(id);
    if (error) answer.failed(new Error(error.message));
    else answer.done(result);
  };
  let last = 0;
  return (method, params = {}, sessionId) =>
    new Promise((done, failed) => {
      waiting.set(++last, { done, failed });
      socket.send(JSON.stringify({ id: last, method, params, sessionId }));
    });
}

/** Runs in the page: hides the words, sets the scene, and draws until everything stands still. */
async function pose({ view, form, end, turn = 0 }) {
  const pause = (ms) => new Promise((done) => setTimeout(done, ms));
  for (let i = 0; i < 100 && !window.hall?.quality; i++) await pause(100);
  const style = document.createElement("style");
  style.textContent = `body * { visibility: hidden !important; transition: none !important }
    #hall { visibility: visible !important } main::before { opacity: 0 !important }`;
  document.head.append(style);
  const { hall } = window;
  if (form) hall.stage({ form });
  if (end) {
    // The roof arrives once somebody is near the end of the page. Then the camera flies there.
    await pause(3000);
    scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    for (let i = 0; i < 100 && !hall.aloft; i++) await pause(100);
    await pause(3000);
  }
  // In the building where the page plays.
  const { places } = hall.view;
  hall.aim({ from: view, to: view, blend: 0, textBeside: false, places });
  // As if a hand held the hall there.
  if (turn) Object.defineProperty(hall.orbit, "turn", { get: () => turn, set() {} });
  // The form is cut on another thread.
  await pause(600);
  // The widest step of the walk.
  if (form === "walker") hall.turn(6);
  for (let i = 0; i < 420; i++) hall.frame(1 / 30);
  // The same moment every time, with most of the loose pixels in place.
  hall.uniforms.uT.value = 22.6;
  for (let i = 0; i < 4; i++) hall.frame(1 / 30);
  hall.pause();
  return scrollY;
}

try {
  const send = await connect();
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const tab = (method, params) => send(method, params, sessionId);
  const run = async (expression) => {
    const answer = await tab("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (answer.exceptionDetails) throw new Error(answer.exceptionDetails.exception.description);
    return answer.result.value;
  };
  await tab("Emulation.setDeviceMetricsOverride", {
    width: SCREEN,
    height: HEIGHT,
    deviceScaleFactor: 1,
    mobile: false,
  });
  // The first visit makes the dev server prepare its files, and may reload once.
  await tab("Page.navigate", { url: `http://localhost:${site.address.port}/` });
  await new Promise((done) => setTimeout(done, 5000));

  for (const shot of shots) {
    // Always at night, whatever the time is here.
    await tab("Page.navigate", {
      url: `http://localhost:${site.address.port}${shot.page}?hour=23`,
    });
    await new Promise((done) => setTimeout(done, 500));
    const scrolled = await run(`(${pose})(${JSON.stringify(shot)})`);
    const clip = {
      x: Math.round(SCREEN * (shot.at ?? 0.5) - WIDTH / 2),
      // Counted from the top of the page, not of the screen.
      y: scrolled,
      width: WIDTH,
      height: HEIGHT,
      scale: 1,
    };
    let picture;
    for (let quality = 88; quality > 40; quality -= 6) {
      const { data } = await tab("Page.captureScreenshot", { format: "jpeg", quality, clip });
      picture = Buffer.from(data, "base64");
      if (picture.length <= MOST_BYTES) break;
    }
    if (picture.length > MOST_BYTES) throw new Error(`${shot.name} is too heavy to share.`);
    await writeFile(join(root, "public/share", `${shot.name}.jpg`), picture);
    console.log(`${shot.name}.jpg ${Math.round(picture.length / 1000)} KB`);
  }
  if (!wanted.length)
    for (const file of await readdir(join(root, "public/share")))
      if (!all.some(({ name }) => file === `${name}.jpg`)) console.log(`${file} is not used`);
} finally {
  chrome.kill();
  await site.stop();
  await new Promise((done) => setTimeout(done, 500));
  await rm(profile, { recursive: true, force: true });
}
process.exit();
