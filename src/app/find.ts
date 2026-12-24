import type { Place } from "../content/places";

/** A piece of text, and whether the visitor asked for it. */
export type Piece = [text: string, asked: boolean];
export interface Found {
  place: Place;
  /** The part of the page where the line stands. */
  to: string;
  title: Piece[];
  tag: Piece[];
  /** The line that says so, and the words above it on the page. */
  where: Piece[];
  line: Piece[];
}
export interface Answer {
  found: Found[];
  /** Nothing has all of the words. These have some. */
  close: boolean;
}

/** Left what people type, right what the pages say. Only words that mean the same or a kind of it. */
const ALSO: Record<string, string[]> = {
  k8s: ["kubernetes", "eks", "gke"],
  kubernetes: ["eks", "gke"],
  amazon: ["aws"],
  gcp: ["google"],
  mq: ["bullmq", "rabbitmq", "queue"],
  queue: ["bullmq", "rabbitmq"],
  queues: ["queue", "bullmq", "rabbitmq"],
  queueing: ["queue", "bullmq", "rabbitmq"],
  messaging: ["message", "bullmq", "rabbitmq", "mqtt"],
  pubsub: ["sns", "mqtt"],
  node: ["nestjs"],
  nodejs: ["nestjs"],
  nest: ["nestjs"],
  java: ["spring"],
  php: ["laravel"],
  frontend: ["react", "angular", "vue", "nextjs"],
  backend: ["nestjs", "spring", "laravel", "nodejs"],
  database: ["postgresql", "mysql", "sqlite"],
  databases: ["postgresql", "mysql", "sqlite"],
  sql: ["postgresql", "mysql", "sqlite"],
  cache: ["caching"],
  mobile: ["flutter"],
  ios: ["flutter"],
  android: ["flutter"],
  websocket: ["socketio"],
  websockets: ["socketio"],
  blockchain: ["ethereum", "solana", "polygon"],
  web3: ["ethereum", "solana", "polygon"],
  crypto: ["ethereum", "solana", "polygon"],
  devops: ["gitops", "argocd", "pipelines", "actions"],
  ci: ["pipelines", "actions"],
  cicd: ["pipelines", "actions", "gitops"],
  cd: ["argocd", "argo"],
  observability: ["monitors", "monitoring", "grafana", "cloudwatch"],
  permissions: ["casl", "permission"],
  rbac: ["casl"],
  microservices: ["services"],
  leadership: ["lead"],
  leading: ["lead"],
  leader: ["lead"],
  webgl: ["threejs"],
  llm: ["ai", "agents"],
  cto: ["co-founder"],
  email: ["contact"],
  mail: ["contact"],
  hire: ["contact"],
  hiring: ["contact"],
  cv: ["strengths"],
  resume: ["strengths"],
  video: ["watch", "clip"],
  videos: ["watch", "clip"],
  movie: ["watch"],
  trailer: ["watch"],
  demo: ["watch", "tour", "visit"],
  guide: ["visit", "tour"],
  guided: ["visit", "tour"],
  walkthrough: ["visit", "tour"],
  animation: ["animate"],
  animations: ["animate"],
  paint: ["draw"],
  sketch: ["draw"],
  versus: ["compare"],
  vs: ["compare"],
  failover: ["standby"],
  replica: ["standby"],
  redundancy: ["standby"],
};
/** Names of languages that are words of their own as well. The word is not what somebody looks for. */
const INSTEAD: Record<string, string> = { go: "golang", r: "rlang", c: "clang" };
/** They say nothing about what is looked for. */
const EMPTY = new Set(
  "a an and as at by for from in of on or the to with experience skill skills used using".split(
    " ",
  ),
);
/** How much a hit counts, by where it stands. */
const [TITLE, TAG, BUILT, ROLE, FACT, SUMMARY, STEP] = [100, 60, 50, 45, 35, 25, 20];
/** More for a title that has the word itself: "play" is not the beginning of "player". */
const WHOLE = 5;
const FACTS: Record<string, number> = {
  "": SUMMARY,
  "Built with": BUILT,
  Role: ROLE,
  // A row of a table. It counts less than any sentence, and is there for what only the table knows.
  "What if it fails?": 5,
  Strengths: 10,
};
/** A sentence about what it was used for says more than a list with its name, so that is only shown without one. */
const LISTED = 10;
/** Shorter words are too much alike for a guess. */
const GUESSED = 5;

const plain = (text: string) =>
  text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
/** Words with what holds them together, as in "Node.js" or "co-founder". */
const WORD = /[\p{L}\p{N}]+(?:[.'’/-][\p{L}\p{N}]+)*/gu;

/** Whether the word begins like this, but for one letter that is wrong, missing, too much or swapped. */
export function almost(typed: string, word: string): boolean {
  if (typed.length < GUESSED) return false;
  let i = 0;
  while (i < typed.length && typed[i] === word[i]) i++;
  // The first letter is rarely wrong, and other words begin there.
  if (i === 0) return false;
  const rest = (from: number, at: number) => word.startsWith(typed.slice(from), at);
  return (
    rest(i + 1, i + 1) ||
    rest(i, i + 1) ||
    rest(i + 1, i) ||
    (typed[i] === word[i + 1] && typed[i + 1] === word[i] && rest(i + 2, i + 2))
  );
}

type Fits = (word: string) => boolean;

/** What counts as a hit for each word that was typed. With `guess`, also what is nearly the same. */
function wishes(typed: string, guess: boolean): Fits[] {
  const all = (typed.match(WORD) ?? []).map(plain).filter(Boolean);
  const said = all.filter((w) => !EMPTY.has(w));
  return (said.length ? said : all).map((w) => {
    const own = INSTEAD[w] ?? w;
    const same = [own, ...(ALSO[own] ?? [])].map(plain);
    // "reactjs" is React.
    if (guess && own.length > 4 && own.endsWith("js")) same.push(own.slice(0, -2));
    return (word) =>
      // Two letters are the beginning of many words, so first they have to be the whole one.
      same.some((s) =>
        s.length > 2 || (guess && s.length > 1) ? word.startsWith(s) : word === s,
      ) ||
      (guess && almost(own, word));
  });
}

/** Cuts a text where it was hit. Says as well which of the wishes it fulfils. */
function mark(text: string, fits: Fits[]): { pieces: Piece[]; hits: Set<number> } {
  const pieces: Piece[] = [];
  const hits = new Set<number>();
  let done = 0;
  for (const { 0: word, index } of text.matchAll(WORD)) {
    const forms = [word, ...word.split(/[.'’/-]/)].map(plain);
    const hit = fits.flatMap((fit, i) => (forms.some(fit) ? [i] : []));
    if (!hit.length) continue;
    for (const i of hit) hits.add(i);
    if (index > done) pieces.push([text.slice(done, index), false]);
    pieces.push([word, true]);
    done = index + word.length;
  }
  if (done < text.length) pieces.push([text.slice(done), false]);
  return { pieces, hits };
}

/** A line can be long. The first sentence with a hit says enough. */
const sentences = (text: string) => text.match(/[^.]+(?:\.(?!\s|$)[^.]*)*\.?\s*/g) ?? [text];

/** Letters of a line that stay before its first hit, and after its last. */
const [BEFORE, AFTER] = [44, 76];

/** Lists can be long. What stands around the hits says enough. */
export function cut(pieces: Piece[]): Piece[] {
  const last = pieces.length - 1;
  if (last < 1) return pieces;
  return pieces.map(([text, hit], i): Piece => {
    if (hit) return [text, hit];
    if (i === 0 && text.length > BEFORE + 12)
      return [`… ${text.slice(text.indexOf(" ", text.length - BEFORE) + 1)}`, false];
    if (i === last && text.length > AFTER + 12)
      return [`${text.slice(0, text.lastIndexOf(" ", AFTER)).replace(/[,.]$/, "")} …`, false];
    return [text, hit];
  });
}

/** Places with at least `share` of the words. */
function look(places: readonly Place[], typed: string, guess: boolean, share: number): Found[] {
  const fits = wishes(typed, guess);
  const said = new Set((typed.match(WORD) ?? []).map(plain));
  const found: { met: number; score: number; it: Found }[] = [];
  for (const place of places) {
    const title = mark(place.title, fits);
    const tag = mark(place.tag, fits);
    const best = fits.map((_, i) => (title.hits.has(i) ? TITLE : tag.hits.has(i) ? TAG : 0));
    let most = 0;
    let line: Pick<Found, "to" | "where" | "line"> = {
      to: place.to,
      where: [],
      line: [[sentences(place.says[0]![1])[0]!.trim(), false]],
    };
    for (const [i, [where, text, at]] of place.says.entries()) {
      const above = mark(where, fits);
      const known = FACTS[where] ?? (/^[A-Z][a-z]+( in)?$/.test(where) ? FACT : STEP);
      for (const sentence of sentences(text)) {
        const { pieces, hits } = mark(sentence.trim(), fits);
        const both = new Set([...hits, ...above.hits]);
        for (const w of both) best[w] = Math.max(best[w]!, known);
        // What answers more of the question goes first, then what counts more, then what comes first.
        const tells = known === BUILT ? LISTED : known;
        const worth = both.size && both.size * 1000 + (hits.size ? 500 : 0) + tells - i / 100;
        if (worth <= most) continue;
        most = worth;
        const to = at ? `${place.to}#${at}` : place.to;
        line = { to, where: above.pieces, line: cut(pieces) };
      }
    }
    const met = best.filter(Boolean).length;
    const whole = title.pieces.some(([text, hit]) => hit && said.has(plain(text)));
    if (met > 0 && met >= share * fits.length)
      found.push({
        met,
        score: best.reduce((a, b) => a + b, whole ? WHOLE : 0),
        it: { place, title: title.pieces, tag: tag.pieces, ...line },
      });
  }
  const top = Math.max(...found.map(({ met }) => met));
  return (
    found
      .filter(({ met }) => met === top)
      .sort((a, b) => b.score - a.score)
      .map(({ it }) => it)
      // A problem and its project can both lead to the step that solves it. Once is enough.
      .filter(({ to }, i, all) => all.findIndex((f) => f.to === to) === i)
  );
}

/** Only the places that say all of it, letter by letter or in words that mean the same. */
export const shows = (places: readonly Place[], typed: string): Found[] =>
  look(places, typed, false, 1);

/** The places that say what was typed, the best first. */
export function find(places: readonly Place[], typed: string): Answer {
  for (const [guess, share] of [
    [false, 1],
    [true, 1],
    [false, 1 / 3],
  ] as const) {
    const found = look(places, typed, guess, share);
    if (found.length) return { found, close: share < 1 };
  }
  return { found: [], close: false };
}
