/** The report of an outage over the hall. It is written while the outage goes on, and finished after it. */
import { clock, heading, type Report, reportOf, textOf } from "./incident";
import { type Moment, type Outage, UP } from "./log";
import css from "./report.css?inline";

/** Milliseconds between two readings, and for which a button says what it did. */
const [EVERY, SAID] = [250, 2000];
/** Seconds that the chart shows at least, and before the fall. */
const [LEAST, LEAD] = [12, 1.5];
/** Height of a row in its own units, and what stays free above and below the line. */
const [TALL, EDGE] = [40, 2];

const make = <K extends keyof HTMLElementTagNameMap>(
  name: K,
  text = "",
  className = "",
): HTMLElementTagNameMap[K] => {
  const el = document.createElement(name);
  el.textContent = text;
  if (className) el.className = className;
  return el;
};

let dialog: HTMLDialogElement | undefined;
let timer = 0;

export function showReport(
  stage: HTMLElement,
  outage: Outage,
  title: string,
  address: string,
  project: string,
  onTry: (store: string) => void,
  /** Shows it again in the hall, once there is a recording of it. */
  again: () => (() => void) | undefined,
): void {
  dialog ??= build(stage);
  const box = dialog;
  const part = <T extends HTMLElement>(name: string) => box.querySelector<T>(name)!;
  part(".where").textContent = `${title}, simulated at ${outage.moments[0]!.load}× load`;

  let report = reportOf(outage);
  const chart = new Chart(part(".chart"), outage);
  const attempt = part<HTMLButtonElement>(".try");
  attempt.onclick = () => {
    box.close();
    onTry(report.remedy!);
  };
  const write = () => {
    report = reportOf(outage);
    const { over, what, effect, facts, events, verdict, next, remedy } = report;
    const state = part(".state");
    state.textContent = over ? "Resolved" : "Ongoing";
    state.classList.toggle("over", over);
    part(".what").textContent = `${what} ${effect}`;
    part("dl").replaceChildren(
      ...facts.map(({ name, value, bad }) => {
        const pair = make("div");
        pair.append(make("dt", name), make("dd", value, bad ? "bad" : ""));
        return pair;
      }),
    );
    part("ol").replaceChildren(
      ...events.map(({ at, text }) => {
        const row = make("li");
        row.append(make("time", clock(at)), make("span", text));
        row.addEventListener("pointerenter", () => chart.point(at));
        row.addEventListener("pointerleave", () => chart.point());
        return row;
      }),
    );
    const lesson = part(".lesson");
    lesson.replaceChildren();
    if (verdict) {
      const [held, then] = [make("div"), make("div")];
      held.append(make("h3", heading(verdict), verdict.held ? "" : "bad"), make("p", verdict.text));
      const all = make("a", "What else can fail?");
      all.href = project;
      all.addEventListener("click", () => box.close());
      held.append(all);
      then.append(make("h3", "Next"), make("p", next));
      lesson.append(held, then);
    } else lesson.append(make("p", "The rest is written once it is over."));
    attempt.hidden = !remedy;
    chart.draw(report);
  };
  const copy = part<HTMLButtonElement>(".copy");
  copy.onclick = async () => {
    let done = "Copied";
    try {
      await navigator.clipboard.writeText(textOf(report, title, address));
    } catch {
      done = "Not copied";
    }
    copy.textContent = part('[role="status"]').textContent = done;
    setTimeout(() => {
      copy.textContent = "Copy report";
      part('[role="status"]').textContent = "";
    }, SAID);
  };
  clearInterval(timer);
  const replay = part<HTMLButtonElement>(".again");
  replay.hidden = true;
  timer = window.setInterval(() => {
    // What is finished stays as it is under a hand.
    if (!report.over) write();
    replay.hidden = !again();
  }, EVERY);
  replay.onclick = () => {
    box.close();
    again()?.();
  };
  write();
  if (!box.open) box.showModal();
  box.scrollTop = 0;
}

function build(stage: HTMLElement): HTMLDialogElement {
  const style = make("style", css);
  const box = make("dialog");
  box.id = "incident";
  box.setAttribute("aria-labelledby", "incident-title");
  box.innerHTML = `
    <header>
      <h2 id="incident-title">Incident report</h2>
      <span class="state"></span>
      <button class="shut" type="button">Close</button>
    </header>
    <div class="sheet">
      <p class="where"></p>
      <p class="what"></p>
      <dl></dl>
      <div class="chart"></div>
      <section class="times"><h3>Timeline</h3><ol></ol></section>
      <section class="lesson"></section>
    </div>
    <footer>
      <button class="copy" type="button">Copy report</button>
      <button class="again" type="button" hidden>Watch again</button>
      <button class="try" type="button" hidden>Try the standby</button>
      <span role="status"></span>
    </footer>`;
  const shut = () => box.close();
  box.querySelector(".shut")!.addEventListener("click", shut);
  // Beside the sheet is the hall, and a press there leads back to it.
  box.addEventListener("click", (e) => e.target === box && shut());
  box.addEventListener("close", () => clearInterval(timer));
  // Another page brings another system.
  document.addEventListener("astro:before-swap", shut);
  stage.append(style, box);
  return box;
}

/** What the visitors got and what piled up, one above the other, over the same seconds. */
class Chart {
  private readonly said = make("p", "", "said");
  private readonly hand = make("i", "", "hand");
  private from = 0;
  private wide = LEAST;
  private name: "waiting" | "latency" = "waiting";

  constructor(
    private readonly box: HTMLElement,
    private readonly outage: Outage,
  ) {
    box.onpointermove = (e) => {
      const { left, width } = box.getBoundingClientRect();
      this.point(this.from + ((e.clientX - left) / width) * this.wide - this.outage.began);
    };
    box.onpointerleave = () => this.point();
  }

  draw({ down }: Report): void {
    const { moments, began, def } = this.outage;
    this.from = began - LEAD;
    const seen = moments.filter((m) => m.at >= this.from);
    this.wide = Math.max(LEAST, seen.at(-1)!.at - this.from);
    const peak = Math.max(...seen.map((m) => m.waiting));
    const slow = Math.max(...seen.map((m) => m.latency));
    const least = Math.min(...seen.map((m) => m.success));
    this.name = peak >= 5 ? "waiting" : "latency";
    const work = def.work[0]!.toUpperCase() + def.work.slice(1);
    const rows = [
      this.row(
        `${work} that get through`,
        least > 0.995 ? "all of them" : `lowest ${Math.round(least * 100)}%`,
        seen.map((m) => m.success),
        1,
        seen,
      ),
      this.name === "waiting"
        ? this.row(
            "Jobs waiting",
            `highest ${Math.round(peak)}`,
            seen.map((m) => m.waiting),
            peak,
            seen,
          )
        : this.row(
            "Time for an answer",
            `highest ${Math.round(slow * 1000)} ms`,
            seen.map((m) => m.latency),
            slow * 1.4,
            seen,
          ),
    ];
    const axis = make("div", "", "axis");
    const step = this.wide > 40 ? 10 : 5;
    for (let s = 0; s < this.wide - LEAD - 0.5; s += step) {
      const tick = make("span", `${s} s`);
      tick.style.left = `${((s + LEAD) / this.wide) * 100}%`;
      axis.append(tick);
    }
    this.box.replaceChildren(make("p", down, "key"), this.said, ...rows, axis, this.hand);
  }

  private row(name: string, note: string, values: number[], most: number, seen: Moment[]) {
    const x = (m: Moment) => (((m.at - this.from) / this.wide) * 100).toFixed(2);
    const y = (v: number) => (TALL - EDGE - (v / most) * (TALL - 2 * EDGE)).toFixed(1);
    const line = seen.map((m, i) => `${i ? "L" : "M"}${x(m)} ${y(values[i]!)}`).join("");
    const down = seen
      .map((m, i) => {
        const next = seen[i + 1];
        return next && m.states.some((s) => s > UP) ? `M${x(m)} 0H${x(next)}V${TALL}H${x(m)}Z` : "";
      })
      .join("");
    const row = make("div", "", "row");
    const words = make("p");
    words.append(make("span", name), make("b", note));
    row.append(words);
    row.insertAdjacentHTML(
      "beforeend",
      `<svg aria-hidden="true" viewBox="0 0 100 ${TALL}" preserveAspectRatio="none"><path class="down" d="${down}"/><path d="${line}"/></svg>`,
    );
    return row;
  }

  /** Says how things were at this second after the fall, or stops saying it. */
  point(at?: number): void {
    const { moments, began } = this.outage;
    const last = moments.at(-1)!.at - began;
    const show = at !== undefined && at >= -LEAD && at <= last + 0.3;
    this.box.classList.toggle("pointed", show);
    if (!show) return;
    const m = moments.reduce((a, b) =>
      Math.abs(b.at - began - at) < Math.abs(a.at - began - at) ? b : a,
    );
    this.hand.style.left = `${((m.at - this.from) / this.wide) * 100}%`;
    const other =
      this.name === "waiting"
        ? `${Math.round(m.waiting)} jobs wait`
        : `answers in ${Math.round(m.latency * 1000)} ms`;
    const when = Math.max(0, m.at - began).toFixed(1);
    this.said.textContent = `After ${when} s: ${(m.success * 100).toFixed(m.success > 0.9995 ? 0 : 1)}% get through, ${other}`;
  }
}
