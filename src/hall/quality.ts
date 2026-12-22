/** Picks a starting quality from the GPU name, then steps down if real frames run long. */
export interface Quality {
  dpr: number;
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

const TIERS: Record<Tier, Quality> = {
  high: {
    dpr: 1.5,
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

/** Cheapest loss first. Particles and labels are never cut: they are the content. */
const STEPS: ((q: Quality) => void)[] = [
  (q) => (q.softFocus = false),
  (q) => (q.beamSteps = 0),
  (q) => (q.reflectionEvery = Math.max(q.reflectionEvery, 4)),
  (q) => (q.dpr = Math.min(q.dpr, 1)),
  (q) => (q.dpr = Math.min(q.dpr, 0.75)),
];
export const LOWEST_RUNG = STEPS.length;

export function qualityFor(tier: Tier, rung = 0): Quality {
  const q = { ...TIERS[tier] };
  for (const lower of STEPS.slice(0, rung)) lower(q);
  return q;
}

/**
 * Samples per pixel. From this many pixels to a point on, steps along an edge are too small to see,
 * and two samples look like four. They are also half the memory to fill and to read in every frame.
 */
const FINE = 1.4;
export const samplesFor = ({ msaa }: Quality, ratio: number): number =>
  ratio >= FINE ? Math.min(msaa, 2) : msaa;

const FLOOR_FPS = 45;
const WINDOW_MS = 2000;
/** Gaps this long come from a hidden tab, not a slow GPU. */
const PAUSE_MS = 250;

/**
 * Two slow windows in a row cost one rung. If two rungs in a row gain under 5%, graphics are not
 * the bottleneck, so it stops.
 */
export class Governor {
  private frames: number[] = [];
  private elapsed = 0;
  private slow = 0;
  private before = 0;
  private useless = 0;
  private done = false;

  constructor(
    public rung: number,
    private readonly onLower: (rung: number) => void,
  ) {}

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
        return;
      }
    }
    if (fps >= FLOOR_FPS) {
      this.slow = 0;
      return;
    }
    if (++this.slow < 2) return;
    this.slow = 0;
    if (this.rung >= LOWEST_RUNG) {
      this.done = true;
      return;
    }
    this.before = fps;
    this.onLower(++this.rung);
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
