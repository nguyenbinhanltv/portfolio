/**
 * Poses for the walking person, set by hand. Heights are those of a person of 1.8 m, angles are radians,
 * and all joints turn in one plane: from the back of the figure to the front. `z` leads forward.
 */
export type Side = readonly [y: number, z: number];
/** One angle for each bone, in the order of walker.ts: trunk, thighs, shins, arms, forearms. */
export type Pose = readonly number[];

/** What a visitor can take hold of, and how far it is from the middle of the figure. */
export const GRIPS = [
  { name: "Head", x: 0 },
  { name: "Left hand", x: 0.23 },
  { name: "Right hand", x: -0.23 },
  { name: "Left foot", x: 0.1 },
  { name: "Right foot", x: -0.1 },
] as const;

const [HIP, KNEE, ANKLE] = [0.92, 0.5, 0.08];
const [SHOULDER, ELBOW, WRIST, CROWN] = [1.41, 1.13, 0.8, 1.7];
/** Lowest place of somebody who sits. */
const SEAT = 0.81;
const SOLES: Side[] = [
  [0.001, 0.17],
  [0.003, -0.05],
];
/** The same as in motion.ts. This file does not ask for it, or a page would load shaders for one number. */
export const TALL = 2.7;
/** The figure is turned to the side, so that a hand on the screen moves in the plane of its joints. */
export const ASIDE = -1.3;
/** The soles stand this high over the water. Metres in the hall. */
export const FLOOR = 0.04;

/** How far each bone turns: a knee bends back, an elbow forward. */
const limits: [least: number, most: number][] = [
  [-1.2, 0.5],
  [-0.9, 2.3],
  [-0.9, 2.3],
  [-2.5, 0],
  [-2.5, 0],
  [-1.1, 3.5],
  [-1.1, 3.5],
  [0, 2.6],
  [0, 2.6],
];
const within = (bone: number, angle: number) =>
  Math.min(limits[bone]![1], Math.max(limits[bone]![0], angle));

/** Two poses that wave. The hand stays below the menu of a phone. */
export const HELLO: readonly [Pose, Pose] = [
  [-0.04, 0.16, -0.14, -0.06, -0.1, 1.85, -0.2, 1.15, 0.2],
  [0.02, 0.3, 0.02, -0.4, -0.4, 1.95, 0.15, 0.3, 0.45],
];

/** Turns a place around a joint. The same sum as in the shader. */
const swing = ([y, z]: Side, joint: number, angle: number): Side => [
  (y - joint) * Math.cos(angle) + z * Math.sin(angle) + joint,
  z * Math.cos(angle) - (y - joint) * Math.sin(angle),
];

/** Where the end of a limb is, over feet that stand at 0 when the legs are straight. */
export function gripAt(pose: Pose, grip: number): Side {
  if (grip === 0) return swing([CROWN, 0], HIP, pose[0]!);
  const i = (grip - 1) % 2;
  if (grip > 2) return swing(swing([ANKLE, 0], KNEE, pose[3 + i]!), HIP, pose[1 + i]!);
  const arm = swing(swing([WRIST, 0], ELBOW, pose[7 + i]!), SHOULDER, pose[5 + i]!);
  return swing(arm, HIP, pose[0]!);
}

/** How much higher or lower the figure has to stand, so that its lowest place is on the ground. */
export function liftOf(pose: Pose): number {
  const soles = [0, 1].flatMap((i) =>
    SOLES.map((sole) => swing(swing(sole, KNEE, pose[3 + i]!), HIP, pose[1 + i]!)[0]),
  );
  return -Math.min(SEAT, ...soles);
}

/** Bends the figure so that this grip comes as near to a place as its joints allow. */
export function reach(pose: Pose, grip: number, to: Side): Pose {
  const next = [...pose];
  if (grip === 0) {
    next[0] = within(0, Math.atan2(-to[1], to[0] - HIP));
    return next;
  }
  const arm = grip < 3;
  const i = (grip - 1) % 2;
  const [upper, lower] = arm ? [5 + i, 7 + i] : [1 + i, 3 + i];
  const [root, middle, end] = arm ? [SHOULDER, ELBOW, WRIST] : [HIP, KNEE, ANKLE];
  // Arms lean with the trunk.
  const [y, z] = arm ? swing(to, HIP, -pose[0]!) : to;
  const [a, b] = [root! - middle!, middle! - end!];
  const far = Math.min(a + b - 1e-6, Math.max(Math.abs(a - b) + 0.01, Math.hypot(y - root!, z)));
  const bend = Math.PI - Math.acos((a * a + b * b - far * far) / (2 * a * b));
  const bent = within(lower, arm ? bend : -bend);
  const straight = Math.atan2(z, root! - y);
  const angle = straight - Math.atan2(b * Math.sin(bent), a + b * Math.cos(bent));
  const [least, most] = limits[upper]!;
  const round = 2 * Math.PI;
  next[lower] = bent;
  next[upper] = within(upper, angle - round * Math.round((angle - (least + most) / 2) / round));
  return next;
}

/** A place on the figure, in the hall. The same way as in the shader. */
export function inHall(x: number, [y, z]: Side, lift: number): [number, number, number] {
  const [across, ahead] = [x * TALL, z * TALL + 1];
  const [s, c] = [Math.sin(ASIDE), Math.cos(ASIDE)];
  return [across * c + ahead * s, (y + lift) * TALL + FLOOR, ahead * c - across * s];
}

/** For the shader: the angles of both poses, how high each stands, and how much of the walk is left. */
export function numbersOf([first, second]: readonly [Pose, Pose], held: number): number[] {
  const high = (pose: Pose) => liftOf(pose) * TALL + FLOOR;
  return [...first, ...second, high(first), high(second), held];
}

const MARKS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";

/** Both poses as eighteen characters, for an address. */
export const fold = (poses: readonly [Pose, Pose]): string =>
  poses
    .flatMap((pose) =>
      pose.map((angle, bone) => {
        const [least, most] = limits[bone]!;
        return MARKS[Math.round(((within(bone, angle) - least) / (most - least)) * 63)];
      }),
    )
    .join("");

export function unfold(text: string): [Pose, Pose] | undefined {
  if (!/^[\w-]{18}$/.test(text)) return undefined;
  const angles = [...text].map((mark, i) => {
    const [least, most] = limits[i % 9]!;
    return least + (MARKS.indexOf(mark) / 63) * (most - least);
  });
  return [angles.slice(0, 9), angles.slice(9)];
}
