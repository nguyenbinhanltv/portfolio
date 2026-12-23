import * as THREE from "three";
import { doorTo, type PlaceName } from "./buildings";
import { ROOF } from "./outside";
import { TOP } from "./shaft";

/** Where a camera is, which way it looks, and how its picture is cut. */
export class Stand {
  readonly position = new THREE.Vector3();
  readonly turn = new THREE.Quaternion();
  fov = 45;
  /** Moves the picture sideways and up, as a share of its width and height. */
  shift = 0;
  lift = 0;

  copy(other: Stand): this {
    this.position.copy(other.position);
    this.turn.copy(other.turn);
    return Object.assign(this, { fov: other.fov, shift: other.shift, lift: other.lift });
  }
}

/** Metres from the middle: the far end of a corridor, where one place gives way to the next. */
export const FAR_END = 25.6;
/** The way in begins this far before the mouth of its passage. */
export const PASSAGE = 9.5;
/** The passage opens at the wall, or behind a camera that stands farther out than that. */
const [GATE, BEHIND] = [14.6, 1.6];
const EYE = 1.55;
/** On the way up the camera is drawn toward this place, to the side of the stairs. */
const BESIDE = [7.4, 5.5, 3] as const;
/** The lens in the corridor. */
const WIDE = 60;
/** The camera follows the page like a spring. This is how firm that is, and when somebody is in a hurry. */
const FIRM = 3.3;
const HURRY = 12;
/** This close to its end a trip is over. */
const THERE = 0.0015;
const STEPS = 14;

const smooth = (x: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
const UP = new THREE.Vector3(0, 1, 0);

/** Metres from the middle to the end of the passage that leads in, for a camera that stands there. */
export const mouthFor = (end: Stand) =>
  Math.max(GATE, Math.hypot(end.position.x, end.position.z) + BEHIND);

/** A way for the camera that can be walked by the metre. */
class Way {
  readonly curve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
  );
  private readonly marks = new Float32Array(STEPS + 1);
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();
  length = 0;

  measure(): void {
    this.curve.getPoint(0, this.a);
    this.length = 0;
    for (let i = 1; i <= STEPS; i++) {
      this.curve.getPoint(i / STEPS, this.b);
      this.marks[i] = this.length += this.a.distanceTo(this.b);
      this.a.copy(this.b);
    }
  }

  at(metres: number, out: THREE.Vector3): void {
    const { marks } = this;
    let i = 1;
    while (i < STEPS && marks[i]! < metres) i++;
    const share = (metres - marks[i - 1]!) / Math.max(marks[i]! - marks[i - 1]!, 1e-4);
    this.curve.getPoint((i - 1 + Math.min(1, Math.max(0, share))) / STEPS, out);
  }
}

/**
 * The way of the camera from one place to another. Between its two halves the picture is dark, and the
 * building changes. It works in both directions, because a reader can scroll back.
 */
export abstract class Journey {
  private speed = 0;
  private hurried = false;
  protected readonly out = new Way();
  protected readonly way = new Way();
  /** Metres around the change in which the picture is dark, from all of it to none. */
  protected abstract readonly dark: readonly [number, number];

  constructor(
    readonly from: PlaceName,
    readonly to: PlaceName,
    /** 0 at the start, 1 at the end. */
    public at = 0,
  ) {}

  /** Lays the way between these two. The far end of the first half is the start of the second. */
  abstract lay(start: Stand, end: Stand): void;
  /** Where the camera is on the way. */
  abstract stand(start: Stand, end: Stand, now: Stand): void;

  /** Somebody does not want to watch. */
  hurry(): void {
    this.hurried = true;
  }

  /** Moves toward `goal`, which is 0, 1, or somewhere between while the page is scrolled. */
  step(dt: number, goal: number): void {
    const firm = this.hurried ? HURRY : FIRM;
    // A critically damped spring, solved exactly: the same at any frame rate, and it never swings back.
    const off = this.at - goal;
    const push = (this.speed + firm * off) * dt;
    const fade = Math.exp(-firm * dt);
    this.at = Math.min(1, Math.max(0, goal + (off + push) * fade));
    this.speed = (this.speed - firm * push) * fade;
    if (Math.abs(this.at - goal) < THERE && Math.abs(this.speed) < 0.02) this.at = goal;
  }

  protected get metres(): number {
    return this.at * (this.out.length + this.way.length);
  }

  /** Which of the two buildings stands now. */
  get place(): PlaceName {
    return this.metres < this.out.length ? this.from : this.to;
  }

  /** How dark the picture is, 0 to 1, around the moment in which the building changes. */
  get veil(): number {
    const past = this.metres - this.out.length;
    const [all, none] = this.dark;
    // A short half is mostly in the light as well.
    const leg = past < 0 ? this.out.length : this.way.length;
    return 1 - smooth(Math.abs(past), all, Math.min(none, leg * 0.7));
  }

  /** How far into the first half, and into the second: 0 to 1 each. */
  get legs(): readonly [out: number, way: number] {
    const { length } = this.out;
    return [
      Math.min(1, this.metres / length),
      Math.max(0, (this.metres - length) / this.way.length),
    ];
  }
}

/**
 * Through a door: low over the water under the system, out, and down the corridor behind it. The camera
 * comes in through the front of the next building.
 */
export class Trip extends Journey {
  protected readonly dark = [0.5, 5.5] as const;
  private readonly outward = new THREE.Quaternion();
  private readonly inward = new THREE.Quaternion();

  constructor(
    from: PlaceName,
    to: PlaceName,
    /** Direction of the door on the way out, in degrees. 0 is the back. */
    readonly door: number,
    at = 0,
    /** Metres from the floor to its sill. */
    readonly floor = 0,
  ) {
    super(from, to, at);
    this.outward.setFromAxisAngle(UP, -THREE.MathUtils.degToRad(door));
  }

  lay(start: Stand, end: Stand): void {
    const a = THREE.MathUtils.degToRad(this.door);
    const [x, z] = [Math.sin(a), -Math.cos(a)];
    const { v0, v1, v2, v3 } = this.out.curve;
    v0.copy(start.position);
    v3.set(x * FAR_END, this.floor + EYE, z * FAR_END);
    if (this.floor) {
      // Around what stands in the middle, rising outside of the lamp ring, and over the rail before the door.
      v2.set(x * 6, this.floor + 2.8, z * 6);
      v1.set(...BESIDE);
    } else {
      v2.set(x * 9.5, 1.35, z * 9.5);
      // Down to the water first, so that the system passes overhead.
      v1.lerpVectors(v0, v2, 0.42).setY(Math.min(v0.y, 0.85));
    }
    this.out.measure();

    const mouth = mouthFor(end);
    const { v0: w0, v1: w1, v2: w2, v3: w3 } = this.way.curve;
    w0.set(0, EYE, mouth + PASSAGE);
    w1.set(0, EYE, mouth - 0.5);
    w3.copy(end.position);
    w2.set(w3.x * 1.12, w3.y, w3.z * 1.12);
    this.way.measure();
  }

  stand(start: Stand, end: Stand, now: Stand): void {
    const [out, way] = this.legs;
    if (way <= 0) {
      this.out.at(this.metres, now.position);
      now.turn.slerpQuaternions(start.turn, this.outward, smooth(out, 0.02, 0.5));
      const left = 1 - smooth(out, 0, 0.4);
      now.shift = start.shift * left;
      now.lift = start.lift * left;
      now.fov = THREE.MathUtils.lerp(start.fov, WIDE, smooth(out, 0.1, 0.8));
      return;
    }
    this.way.at(this.metres - this.out.length, now.position);
    const near = smooth(way, 0.3, 1);
    now.turn.slerpQuaternions(this.inward, end.turn, near);
    now.shift = end.shift * near;
    now.lift = end.lift * near;
    now.fov = THREE.MathUtils.lerp(WIDE, end.fov, smooth(way, 0.1, 1));
  }
}

/** Metres from the middle to where the camera goes through the water. The landings begin at 3.75. */
const HATCH = 3;
/** Just over the water, and just under the glass that carries it. */
const [OVER, UNDER] = [0.12, TOP - 0.45];
/** The lens on the way down, and how steep it looks, in degrees. */
const DEEP = 66;
const STEEP = 80;

/**
 * Through the water in the basin, down into the shaft or up out of it. The water of every place is the
 * lid of the same shaft.
 */
export class Dive extends Journey {
  protected readonly dark = [0.15, 2.4] as const;
  private readonly steep = new THREE.Quaternion();
  private readonly heading = new THREE.Vector3();

  lay(start: Stand, end: Stand): void {
    const down = this.to === "shaft";
    const above = down ? start : end;
    // On the side where the camera stands up there, so that nothing of the system is in the way.
    const { heading } = this;
    heading.copy(above.position).setY(0).normalize();
    const [x, z] = [heading.x * HATCH, heading.z * HATCH];
    const turn = Math.atan2(heading.x, heading.z);
    this.steep.setFromEuler(
      new THREE.Euler(THREE.MathUtils.degToRad(down ? -STEEP : STEEP), turn, 0, "YXZ"),
    );
    const { v0, v1, v2, v3 } = this.out.curve;
    const { v0: w0, v1: w1, v2: w2, v3: w3 } = this.way.curve;
    v0.copy(start.position);
    w3.copy(end.position);
    if (down) {
      v3.set(x, OVER, z);
      v2.set(x * 1.1, 3.4, z * 1.1);
      v1.lerpVectors(v0, v2, 0.45).setY(Math.max(v0.y, 3.4) + 0.5);
      w0.set(x, UNDER, z);
    } else {
      v3.set(x, UNDER, z);
      v2.set(x, UNDER - 5, z);
      v1.copy(v0).setY(Math.min(v0.y + 3, UNDER));
      w0.set(x, OVER, z);
    }
    const drop = (w3.y - w0.y) * 0.45;
    w1.set(x, w0.y + drop, z);
    w2.copy(w3).setY(w3.y - drop * 0.5);
    if (!down) {
      // Up out of the water first, then back to where the system fits into the picture.
      w1.set(x, 1.6, z);
      w2.lerpVectors(w0, w3, 0.6).setY(Math.max(w3.y, 1.2));
    }
    this.out.measure();
    this.way.measure();
  }

  stand(start: Stand, end: Stand, now: Stand): void {
    const [out, way] = this.legs;
    const { lerp } = THREE.MathUtils;
    if (way <= 0) {
      this.out.at(this.metres, now.position);
      now.turn.slerpQuaternions(start.turn, this.steep, smooth(out, 0.08, 0.85));
      const left = 1 - smooth(out, 0, 0.5);
      now.shift = start.shift * left;
      now.lift = start.lift * left;
      now.fov = lerp(start.fov, DEEP, smooth(out, 0.1, 0.8));
      return;
    }
    this.way.at(this.metres - this.out.length, now.position);
    const near = smooth(way, 0.2, 1);
    now.turn.slerpQuaternions(this.steep, end.turn, near);
    now.shift = end.shift * near;
    now.lift = end.lift * near;
    now.fov = lerp(DEEP, end.fov, smooth(way, 0.1, 1));
  }
}

/** The gap between two bars of the oculus that the camera takes, in front of the lamp ring. */
const HOLE = new THREE.Vector3(0, ROOF - 0.35, 2.9);
/** Outside of that ring, at its height, on the way there. */
const AROUND = new THREE.Vector3(0, 7.8, 5.1);
/** How steep it looks up there, in degrees, and the lens. */
const [UPWARD, OPEN] = [74, 62];

/**
 * Out through the oculus onto the roof, or back in. Whoever comes from the shaft passes through the water
 * and the whole hall on the way. Each part is laid from the lower end to the upper one.
 */
export class Climb extends Journey {
  protected readonly dark = [0.15, 2.4] as const;
  private readonly inside = new Way();
  private readonly steep = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(THREE.MathUtils.degToRad(UPWARD), 0, 0, "YXZ"),
  );

  private get deep(): boolean {
    return this.from === "shaft" || this.to === "shaft";
  }
  private get up(): boolean {
    return this.to === "surface";
  }
  /** Metres above the lower end. `out` is the shaft, `inside` the hall, and `way` the open air. */
  private get climbed(): number {
    return (this.up ? this.at : 1 - this.at) * this.total;
  }
  private get total(): number {
    return (this.deep ? this.out.length : 0) + this.inside.length + this.way.length;
  }
  private get water(): number {
    return this.deep ? this.out.length : 0;
  }

  lay(start: Stand, end: Stand): void {
    const [low, high] = this.up ? [start, end] : [end, start];
    const { v0, v1, v2, v3 } = this.inside.curve;
    if (this.deep) {
      const { v0: w0, v1: w1, v2: w2, v3: w3 } = this.out.curve;
      w0.copy(low.position);
      w3.set(0, UNDER, HATCH);
      w1.copy(w0).setY(Math.min(w0.y + 3, UNDER));
      w2.set(0, UNDER - 5, HATCH);
      this.out.measure();
      v0.set(0, OVER, HATCH);
      v1.set(0, 3, HATCH + 0.6);
    } else {
      v0.copy(low.position);
      v1.copy(v0)
        .lerp(AROUND, 0.35)
        .setY(v0.y + 0.6);
    }
    v3.copy(HOLE);
    // A curve does not touch the points between its ends, so this one lies farther out than the ring.
    v2.set(0, AROUND.y + 1.2, AROUND.z + 1.4);
    this.inside.measure();

    const { v0: w0, v1: w1, v2: w2, v3: w3 } = this.way.curve;
    w0.copy(HOLE);
    w3.copy(high.position);
    w1.set(0, HOLE.y + 3.4, HOLE.z - 0.4);
    w2.lerpVectors(w1, w3, 0.62).setY(w3.y + 0.7);
    this.way.measure();
  }

  stand(start: Stand, end: Stand, now: Stand): void {
    const [low, high] = this.up ? [start, end] : [end, start];
    const { lerp } = THREE.MathUtils;
    const { climbed, water } = this;
    const roof = water + this.inside.length;
    if (climbed >= roof) {
      const near = (climbed - roof) / this.way.length;
      this.way.at(climbed - roof, now.position);
      const there = smooth(near, 0.12, 1);
      now.turn.slerpQuaternions(this.steep, high.turn, there);
      now.shift = high.shift * there;
      now.lift = high.lift * there;
      now.fov = lerp(OPEN, high.fov, there);
      return;
    }
    const share = climbed / roof;
    if (climbed < water) this.out.at(climbed, now.position);
    else this.inside.at(climbed - water, now.position);
    now.turn.slerpQuaternions(low.turn, this.steep, smooth(share, 0.04, this.deep ? 0.4 : 0.8));
    const left = 1 - smooth(share, 0, 0.5);
    now.shift = low.shift * left;
    now.lift = low.lift * left;
    now.fov = lerp(low.fov, OPEN, smooth(share, 0.1, 0.9));
  }

  /** What is under the roof, as long as the visitor is on it. */
  get building(): PlaceName {
    return this.deep ? "hall" : this.up ? this.from : this.to;
  }

  override get place(): PlaceName {
    const { climbed, water } = this;
    if (climbed < water) return "shaft";
    if (climbed > water + this.inside.length) return "surface";
    return this.building;
  }

  /** Nothing changes at the oculus, so it is only dark in the water. */
  override get veil(): number {
    if (!this.deep) return 0;
    return 1 - smooth(Math.abs(this.climbed - this.water), ...this.dark);
  }

  override get legs(): readonly [out: number, way: number] {
    const half = (this.up ? this.total - this.way.length : this.way.length) / this.total;
    return [Math.min(1, this.at / half), Math.max(0, (this.at - half) / (1 - half))];
  }
}

/** The way that leads from one place to the other. */
export function wayFrom(from: PlaceName, to: PlaceName, at = 0): Trip | Dive | Climb {
  if (from === "surface" || to === "surface") return new Climb(from, to, at);
  if (from === "shaft" || to === "shaft") return new Dive(from, to, at);
  const { bay, floor } = doorTo(from, to);
  return new Trip(from, to, bay, at, floor);
}

/**
 * How a journey starts. Between two buildings the camera follows the page. Where the page speaks of neither
 * building any more, as after a click on the menu, it leaves for the one that is asked for.
 */
export function setOut(
  here: PlaceName,
  from: PlaceName,
  to: PlaceName,
  asked: PlaceName,
  ready: ReadonlySet<PlaceName>,
): "follow" | "leave" | undefined {
  if (from !== to && (here === from || here === to) && ready.has(from) && ready.has(to))
    return "follow";
  return asked !== here && ready.has(asked) ? "leave" : undefined;
}
