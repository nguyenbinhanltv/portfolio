import type * as THREE from "three";

/** One lamp stands at the foot of every fin, 18 degrees apart, from -117 to 117 as seen from the front. */
export const LAMPS = 14;
const angleOf = (lamp: number) => lamp * 18 - 117;
/** Metres from the middle of the hall to the lamps. */
const WALL = 12.6;

/** A service that goes down takes all light this close behind it, in degrees, and none farther away. */
const DARK = 12;
const LIT = 56;
/** What is left of a lamp that is off. */
const OFF = 0.02;
/** The darkness spreads from behind the service: seconds for each degree. */
const SPREAD = 0.011;
/** Old lamps stutter while they go out or come back, in seconds. */
const STUTTER = 0.44;
/** A lamp of idle services, and what full work adds. At normal load this comes to about 1. */
const IDLE = 0.84;
const WORK = 0.5;
/** Degrees within which one service counts most. Lamps far from all of them follow the average. */
const NEAR = 20;

/** A power cut: the lamps flare up with the lightning, die, and come back one after another. Seconds. */
const SURGE = 0.12;
const BLACKOUT = 3;
const NEXT = 0.17;
/** While it warms up, a lamp glows orange, and it dips once before it holds. */
const WARMUP = 0.9;
const DIP = [0.1, 0.2] as const;

/** Seconds. Marks what was already so when the visitor came in. */
const ALWAYS = 99;

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

interface Point {
  x: number;
  z: number;
}

/** The place on the wall behind a shape, for somebody who stands at `eye`. Degrees, 0 is the back. */
export function behind(shape: Point, eye: Point): number {
  const [dx, dz] = [shape.x - eye.x, shape.z - eye.z];
  const a = dx * dx + dz * dz;
  // The camera starts in the middle of the hall, where a shape may stand. Then there is no direction,
  // and a lamp that is once told NaN keeps it: the whole hall stays black.
  if (a < 1e-6) return 0;
  const b = eye.x * dx + eye.z * dz;
  const c = eye.x * eye.x + eye.z * eye.z - WALL * WALL;
  const t = (Math.sqrt(Math.max(0, b * b - a * c)) - b) / a;
  return (Math.atan2(eye.x + dx * t, -(eye.z + dz * t)) * 180) / Math.PI;
}

interface Supply {
  /** Where on the wall this service stands, held while it is down so the darkness stays put. */
  angle: number;
  down: boolean;
  since: number;
}

/** The lamps run on the services: when one fails, the hall behind it goes dark. */
export class Lamps {
  private supplies: Supply[] = [];
  /** Seconds since the power failed. */
  private dark = Infinity;

  constructor(
    /** x: brightness, 1 is normal. y: heat, 0 to 1. */
    private readonly light: readonly THREE.Vector2[],
    private readonly calm: boolean,
  ) {}

  /** The power fails in the whole hall, and the emergency supply takes over, lamp by lamp. */
  cut(since = 0): void {
    this.dark = since;
  }

  /** How many lamps have power, counted from the left. Falls to 0 in a power cut. */
  get powered(): number {
    if (this.dark < SURGE) return LAMPS;
    return Math.min(LAMPS, Math.max(0, (this.dark - BLACKOUT) / NEXT));
  }

  /** How much of the usual light is missing, 0 to 1. */
  get darkness(): number {
    let sum = 0;
    for (const { x } of this.light) sum += x;
    return Math.max(0, 1 - sum / LAMPS / IDLE);
  }

  /** `shapes` and `nodes` as the shaders see them. Of a node, x says how busy it is, z how overloaded. */
  step(
    dt: number,
    eye: Point,
    shapes: readonly Point[],
    nodes: readonly THREE.Vector4[],
    down: readonly boolean[],
  ): void {
    // Another system: its services start out with the lamps as they are.
    if (this.supplies.length !== down.length)
      this.supplies = down.map((d, k) => ({
        angle: behind(shapes[k]!, eye),
        down: d,
        since: ALWAYS,
      }));
    this.supplies.forEach((supply, k) => {
      if (down[k] !== supply.down) Object.assign(supply, { down: down[k], since: 0 });
      supply.since += dt;
      // The camera is still on its way in when a page opens on a system that is down.
      if (supply.since > (supply.down ? ALWAYS : 2)) supply.angle = behind(shapes[k]!, eye);
    });

    this.dark += dt;
    this.light.forEach((light, i) => {
      let left = 1;
      let busy = 0;
      let heat = 0;
      let weight = 0;
      // A plain loop: this runs for every lamp and service in every frame.
      for (let k = 0; k < this.supplies.length; k++) {
        const supply = this.supplies[k]!;
        const away = Math.abs(angleOf(i) - supply.angle);
        left *= 1 - this.outage(supply, away) * (1 - smooth((away - DARK) / (LIT - DARK)));
        const near = 1 / (1 + (away / NEAR) ** 4);
        const node = nodes[k]!;
        busy += node.x * near;
        // Hot once a service is over three quarters busy, hottest when it cannot keep up.
        heat += Math.min(1, Math.max(0, node.z, (node.x - 0.75) * 4)) * near;
        weight += near;
      }
      const power = this.supplyOf(i);
      const goal = OFF + (IDLE + (WORK * busy) / weight - OFF) * left * power;
      light.x += (goal - light.x) * (1 - Math.exp(-dt * 18));
      const since = this.dark - BLACKOUT - i * NEXT;
      const warmth = since > 0 && since < WARMUP ? 1 - since / WARMUP : 0;
      const hot = Math.max(heat / weight, warmth) * left;
      light.y += (hot - light.y) * (1 - Math.exp(-dt * (warmth ? 18 : 2.5)));
    });
  }

  /** What the mains or the emergency supply give this lamp. 1 is normal. */
  private supplyOf(lamp: number): number {
    if (this.dark < SURGE) return 1.8;
    const since = this.dark - BLACKOUT - lamp * NEXT;
    return since < 0 || (since > DIP[0] && since < DIP[1]) ? 0 : 1;
  }

  /** 1 when the failure of a service has reached a lamp this many degrees away, or 0. */
  private outage({ down, since }: Supply, away: number): number {
    const past = since - away * SPREAD;
    let out = past > 0 ? down : !down;
    if (!this.calm && past > 0 && past < STUTTER && Math.sin(past * 29) < -0.2) out = !out;
    return +out;
  }
}
