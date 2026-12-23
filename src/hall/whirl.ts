import type { SystemDef } from "../content/types";
import type { World } from "../sim/engine";
import type { Incident } from "../sim/tape";
import { newFire } from "./blaze";
import type { Uniforms } from "./uniforms";
import { BASIN } from "./water";

/** It takes this many fallen services and stores, or half of them if that is more. */
const FEWEST = 3;
/** Seconds until the embers begin to move, until they are all on their way, and to come apart again. */
const WAITS = 0.5;
const GATHERS = 2.8;
const PARTS = 1.5;
/** Metres from the middle to the ends of the arms. */
const WIDE = BASIN - 0.55;
/** Radians a second, and how tightly the arms are wound. */
const SPIN = 0.24;
const TWIST = 1.35;
/** Seconds in which an ember drifts from the end of an arm to the middle. */
const DRIFTS = 26;

/**
 * Three arms that trail behind their own turning. An ember that drifts along one of them comes around
 * faster and faster, as on water that runs out. Needs `uT`.
 */
export const WHIRL_GLSL = /* glsl */ `
uniform float uWhirl;
// The place of an ember. What comes back in z is how near it is to the middle, 0 to 1.
vec3 whirl(vec4 seed, out float core) {
  float u = fract(seed.x * 53. + uT * ${(1 / DRIFTS).toFixed(4)} * mix(.75, 1.25, seed.y));
  float r = mix(${WIDE.toFixed(2)}, .10, pow(u, .85));
  float off = fract(seed.z * 71.) + fract(seed.w * 97.) - 1.;
  core = 1. - abs(off);
  // One in six belongs to no arm.
  off *= fract(seed.y * 13.) < .17 ? 2.1 : mix(.62, .85, u);
  float a = floor(fract(seed.y * 29.) * 3.) * 2.0944 + off - ${TWIST.toFixed(2)} * log(r / ${WIDE.toFixed(2)}) + uT * ${SPIN.toFixed(2)};
  return vec3(cos(a) * r, sin(a) * r, u);
}
// How steep the water is around it, as x and z: a ridge under every arm, and a hollow in the middle.
vec2 whirlSlope(vec2 p) {
  float r = max(length(p), .02), a = atan(p.y, p.x);
  vec2 out1 = p / r, around = vec2(-out1.y, out1.x);
  float ridge = -sin(3. * (a + ${TWIST.toFixed(2)} * log(r / ${WIDE.toFixed(2)}) - uT * ${SPIN.toFixed(2)}));
  float hollow = r * exp(-r * r * 1.1);
  return uWhirl * smoothstep(${BASIN.toFixed(2)}, ${(BASIN - 0.9).toFixed(2)}, r)
    * ((around + out1 * ${TWIST.toFixed(2)}) * ridge * .085 / max(r, .7) + out1 * hollow * .55);
}`;

/** What can fall, and how much of it has to lie there. */
const parts = (def: SystemDef) =>
  def.nodes.filter((n) => n.kind === "service" || n.kind === "store");
export const enough = (def: SystemDef) => Math.max(FEWEST, Math.ceil(parts(def).length / 2));

const smooth = (t: number) => t * t * (3 - 2 * t);
/** One step further, `there` or back again. Below 0 it only waits. */
const onward = (now: number, there: boolean, seconds: number) =>
  there ? Math.min(1, now + seconds / GATHERS) : Math.max(-WAITS / GATHERS, now - seconds / PARTS);

/** How far it had come at this moment of an outage that is over. */
export function whirlAt(def: SystemDef, incident: Incident, at: number): number {
  const ids = new Set(parts(def).map((n) => n.id));
  const changes = [
    ...incident.falls.map((f) => ({ ...f, by: 1 })),
    ...incident.returns.map((r) => ({ ...r, by: -1 })),
  ]
    .filter((c) => ids.has(c.id) && c.at < at)
    .sort((a, b) => a.at - b.at);
  let [now, down, since] = [-WAITS / GATHERS, 0, 0];
  for (const { at: then, by } of [...changes, { at, by: 0 }]) {
    now = onward(now, down >= enough(def), then - since);
    down += by;
    since = then;
  }
  return now;
}

/** Once most of a system lies on the water, its embers drift together into one slow spiral. */
export class Whirl {
  private way = -1;
  private there = false;
  /** The light of the embers, from the middle of the basin. */
  readonly fire = newFire();

  constructor(private readonly uniforms: Pick<Uniforms, "uWhirl">) {
    this.fire.at.set(0, 0.55, 0);
    this.fire.tint.set(1, 0.4, 0.13);
  }

  /** 0 to 1. */
  get level(): number {
    return this.uniforms.uWhirl.value;
  }

  /** Another system hangs in the hall. */
  clear(): void {
    this.way = -1;
    this.there = false;
    this.uniforms.uWhirl.value = this.fire.power = 0;
  }

  /** `past` is set while an outage is shown again. Returns true as the first service leaves it. */
  step(dt: number, { def, nodes }: World, past?: { incident: Incident; at: number }): boolean {
    const down = parts(def).filter(({ id }) => nodes[id]!.down > 0 && nodes[id]!.standby <= 0);
    const there = down.length >= enough(def);
    this.way = past ? whirlAt(def, past.incident, past.at) : onward(this.way, there, dt);
    const broken = this.there && !there && this.way > 0.5;
    this.there = there;
    const level = smooth(Math.max(0, this.way));
    this.uniforms.uWhirl.value = level;
    this.fire.power = level * 0.85;
    return broken;
  }
}
