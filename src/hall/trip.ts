import * as THREE from "three";
import type { PlaceName } from "./buildings";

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
/** The lens in the corridor. */
const WIDE = 60;
/** Metres around the change in which the picture is dark, from all of it to none. */
const DARK = [0.5, 5.5] as const;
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
 * The way from one place to another: low over the water under the system, out through a door, and down
 * the corridor behind it. At its dark end the building changes, and the camera comes in through the
 * front of the next one. It works in both directions, because a reader can scroll back.
 */
export class Trip {
  /** 0 at the start, 1 at the end. */
  at: number;
  private speed = 0;
  private hurried = false;
  private readonly out = new Way();
  private readonly way = new Way();
  private readonly outward = new THREE.Quaternion();
  private readonly inward = new THREE.Quaternion();

  constructor(
    readonly from: PlaceName,
    readonly to: PlaceName,
    /** Direction of the door on the way out, in degrees. 0 is the back. */
    readonly door: number,
    at = 0,
  ) {
    this.at = at;
    this.outward.setFromAxisAngle(UP, -THREE.MathUtils.degToRad(door));
  }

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

  /** Lays the way between these two. The far end of the first half is the start of the second. */
  lay(start: Stand, end: Stand): void {
    const a = THREE.MathUtils.degToRad(this.door);
    const [x, z] = [Math.sin(a), -Math.cos(a)];
    const { v0, v1, v2, v3 } = this.out.curve;
    v0.copy(start.position);
    v3.set(x * FAR_END, EYE, z * FAR_END);
    v2.set(x * 9.5, 1.35, z * 9.5);
    // Down to the water first, so that the system passes overhead.
    v1.lerpVectors(v0, v2, 0.42).setY(Math.min(v0.y, 0.85));
    this.out.measure();

    const mouth = mouthFor(end);
    const { v0: w0, v1: w1, v2: w2, v3: w3 } = this.way.curve;
    w0.set(0, EYE, mouth + PASSAGE);
    w1.set(0, EYE, mouth - 0.5);
    w3.copy(end.position);
    w2.set(w3.x * 1.12, w3.y, w3.z * 1.12);
    this.way.measure();
  }

  private get metres(): number {
    return this.at * (this.out.length + this.way.length);
  }

  /** Which of the two buildings stands now. */
  get place(): PlaceName {
    return this.metres < this.out.length ? this.from : this.to;
  }

  /** How dark the picture is, 0 to 1, around the moment in which the building changes. */
  get veil(): number {
    return 1 - smooth(Math.abs(this.metres - this.out.length), ...DARK);
  }

  /** How far into the first half, and into the second: 0 to 1 each. */
  get legs(): readonly [out: number, way: number] {
    const { length } = this.out;
    return [
      Math.min(1, this.metres / length),
      Math.max(0, (this.metres - length) / this.way.length),
    ];
  }

  /** Where the camera is on the way. */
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
