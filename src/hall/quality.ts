/** Picks a starting quality from the GPU name, then follows how long real frames take. */
export interface Quality {
  dpr: number;
  /** The most pixels of a picture. Beyond that it is drawn smaller and enlarged by the browser. */
  pixels: number;
  particles: number;
  packets: number;
  dust: number;
  /** Drops in the air at the highest load. */
  rain: number;
  reflectionScale: number;
  /** Redraw the floor reflection every n frames. */
  reflectionEvery: number;
  msaa: number;
  /** Samples along the moon beam. Zero draws it without the shadows of the bars. */
  beamSteps: number;
  /** Softens what lies far behind the system, or close to the lens. */
  softFocus: boolean;
}

export type Tier = "high" | "phone" | "low";

/**
 * What a Full HD screen gets at a ratio of 1.5. On 4K and 5K screens the picture would be almost twice
 * as large: 17 instead of 10 ms on an M4, for steps that only a loupe shows. Names and texts belong to
 * the page and stay as sharp as the screen.
 */
const MOST = 4_670_000;

const TIERS: Record<Tier, Quality> = {
  high: {
    dpr: 1.5,
    pixels: MOST,
    particles: 110_000,
    packets: 5200,
    dust: 2600,
    rain: 1400,
    reflectionScale: 0.34,
    reflectionEvery: 1,
    msaa: 4,
    beamSteps: 12,
    softFocus: true,
  },
  phone: {
    dpr: 1.4,
    pixels: MOST,
    particles: 36_000,
    packets: 2600,
    dust: 900,
    rain: 420,
    reflectionScale: 0.3,
    reflectionEvery: 3,
    msaa: 0,
    beamSteps: 5,
    softFocus: false,
  },
  low: {
    dpr: 0.6,
    pixels: MOST,
    particles: 18_000,
    packets: 1600,
    dust: 300,
    rain: 0,
    reflectionScale: 0.25,
    reflectionEvery: 6,
    msaa: 0,
    beamSteps: 0,
    softFocus: false,
  },
};

export function pickTier(gpu: string, coarsePointer: boolean): Tier {
  if (/swiftshader|llvmpipe|softpipe|basic render|software/i.test(gpu)) return "low";
  return coarsePointer ? "phone" : "high";
}

/** On a large screen the limit on pixels counts, so that sinks as well. */
function shrink(q: Quality, dpr: number): void {
  q.dpr = Math.min(q.dpr, dpr);
  q.pixels = MOST * (dpr / 1.5) ** 2;
}

/** Cheapest loss first. Particles and labels are never cut: they are the content. */
const STEPS: ((q: Quality) => void)[] = [
  (q) => (q.softFocus = false),
  (q) => (q.beamSteps = 0),
  (q) => (q.reflectionEvery = Math.max(q.reflectionEvery, 4)),
  (q) => shrink(q, 1),
  (q) => shrink(q, 0.75),
];
export const LOWEST_RUNG = STEPS.length;

export function qualityFor(tier: Tier, rung = 0): Quality {
  const q = { ...TIERS[tier] };
  for (const lower of STEPS.slice(0, rung)) lower(q);
  return q;
}

/** Real pixels for each one of the page, in a picture of this size. */
export const ratioFor = (
  { dpr, pixels }: Quality,
  width: number,
  height: number,
  screen: number,
): number => Math.min(screen, dpr, Math.sqrt(pixels / (width * height)));

/**
 * Samples per pixel. From this many pixels to a point on, steps along an edge are too small to see,
 * and two samples look like four. They are also half the memory to fill and to read in every frame.
 */
const FINE = 1.4;
export const samplesFor = ({ msaa }: Quality, ratio: number): number =>
  ratio >= FINE ? Math.min(msaa, 2) : msaa;

const FLOOR_FPS = 45;
/** As good as every tick of a common screen. */
const SMOOTH_FPS = 57;
const WINDOW_MS = 2000;
/** Smooth windows in a row before a lost rung is tried again. */
const CALM_WINDOWS = 6;
/** Gaps this long come from a hidden tab, not a slow GPU. */
const PAUSE_MS = 250;

/**
 * Two slow windows in a row cost one rung. If two rungs in a row gain under 5%, graphics are not
 * the bottleneck: phones that save power show 30 pictures a second whatever is in them. Then both
 * come back, and it stops.
 *
 * Often the computer was only busy with something else. So after a calm while a lost rung comes back
 * too. One that turns out too slow a second time is gone for the rest of the visit.
 */
export class Governor {
  private frames: number[] = [];
  private elapsed = 0;
  private slow = 0;
  private before = 0;
  private useless = 0;
  private calm = 0;
  /** The rung that came back last, and the best one that is still allowed. */
  private regained = -1;
  private best = 0;
  private done = false;

  constructor(
    public rung: number,
    private readonly onChange: (rung: number) => void,
  ) {}

  private go(rung: number): void {
    this.calm = this.slow = 0;
    this.rung = rung;
    this.onChange(rung);
  }

  frame(ms: number): void {
    if (this.done) return;
    if (ms > PAUSE_MS) {
      this.frames = [];
      this.elapsed = 0;
      return;
    }
    this.frames.push(ms);
    this.elapsed += ms;
    if (this.elapsed < WINDOW_MS) return;

    const kept = this.frames
      .sort((a, b) => a - b)
      .slice(0, Math.max(1, Math.floor(this.frames.length * 0.95)));
    const fps = (1000 * kept.length) / kept.reduce((a, b) => a + b, 0);
    this.frames = [];
    this.elapsed = 0;

    if (this.before) {
      this.useless = fps < this.before * 1.05 ? this.useless + 1 : 0;
      this.before = 0;
      if (this.useless >= 2) {
        this.done = true;
        this.go(this.rung - 2);
        return;
      }
    }
    if (fps >= FLOOR_FPS) {
      this.slow = 0;
      this.calm = fps >= SMOOTH_FPS ? this.calm + 1 : 0;
      if (this.calm < CALM_WINDOWS || this.rung <= this.best) return;
      this.regained = this.rung - 1;
      this.useless = 0;
      this.go(this.regained);
      return;
    }
    this.calm = 0;
    if (++this.slow < 2) return;
    this.slow = 0;
    if (this.rung >= LOWEST_RUNG) {
      this.done = true;
      return;
    }
    this.before = fps;
    if (this.rung === this.regained) this.best = this.rung + 1;
    this.go(this.rung + 1);
  }
}

const KEY = "hall.quality";
const KEEP_MS = 14 * 24 * 3600 * 1000;

/** Starts one rung above the remembered one, in case the machine was only busy last time. */
export function recallRung(gpu: string): number {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!saved || saved.gpu !== gpu || !(Date.now() - saved.at < KEEP_MS)) return 0;
    return Number.isInteger(saved.rung) ? Math.min(LOWEST_RUNG, Math.max(0, saved.rung - 1)) : 0;
  } catch {
    return 0;
  }
}

export function rememberRung(gpu: string, rung: number): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ gpu, rung, at: Date.now() }));
  } catch {
    // Private windows may refuse storage. The governor just starts over next time.
  }
}
