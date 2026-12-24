import type { PlaceName } from "./buildings";
import { ROOF } from "./outside";
import { landing, STOREYS, TWIST } from "./shaft";
import type { Layout } from "./shapes";

/** Where the camera stands for each system, and how it travels between two of them. */

/** A camera position on a circle around the system, plus its lens. */
export interface Pose {
  /** Degrees around the system. Positive walks to the right. */
  turn: number;
  /** Height of the eye, in metres. */
  height: number;
  /** Distance from the middle of the hall, in metres. */
  back: number;
  /** Height of the point the camera looks at. */
  look: number;
  fov: number;
  /** Moves the picture sideways, as a share of the width. */
  shift: number;
  /** Moves the picture up, as a share of the height. */
  lift: number;
  /** Moves the point the camera looks at sideways, in metres. */
  pan: number;
}

/** What the page asks for: two stops and how far the reader has scrolled from one to the other. */
export interface View {
  from: string;
  to: string;
  blend: number;
  /** Project pages keep text on the left, so the system moves right to make room. */
  textBeside: boolean;
  /** The buildings in which these two stops are. Usually both are in the hall. */
  places?: readonly [from: PlaceName, to: PlaceName];
}

export interface Frame {
  width: number;
  height: number;
  layout: Layout;
  /** Pixels at the bottom that a phone hides behind its address bar. */
  hidden?: number;
  /** Size of the form that stands in the Lab, in metres. */
  statue?: { tall: number; wide: number } | undefined;
  /** Pixels that the words below it take on upright phones, where a section says so. */
  words?: number | undefined;
  /** Whether the last section is seen from the roof. Without that place it is seen from the hall. */
  roof?: boolean;
}

export const OPENING = "opening";

/**
 * How bright the picture is on the way between two shots, for visitors who asked for less motion.
 * It is dark at the halfway point, where the camera cuts, and full within a fifth of the way.
 */
export function dip(blend: number): number {
  const t = Math.min(1, Math.max(0, (Math.abs(blend - 0.5) - 0.03) / 0.17));
  return t * t * (3 - 2 * t);
}

/*
 * The wall was baked for a camera at the front, 12.9 m out. It has fins up to 117 degrees from the
 * back, so turns stay within 35 degrees and never show where the shell ends.
 */
const POSES: Record<string, Omit<Pose, "pan">> = {
  // Straight on and wide: the whole hall first.
  opening: { turn: 0, height: 1.9, back: 12.6, look: 3.5, fov: 49, shift: 0, lift: 0.05 },
  // The sides below were picked by measuring where shapes and labels overlap least.
  // Close to the water, looking up at the queue and its workers.
  warranty: { turn: 18, height: 1.0, back: 11.4, look: 3.5, fov: 45, shift: 0, lift: 0.07 },
  // From above, looking down on the dispatch board and the basin.
  dashcam: { turn: -28, height: 5.6, back: 12.4, look: 3.1, fov: 45, shift: 0, lift: 0.07 },
  // Low and wide, with the lamp ring overhead.
  pinbus: { turn: -5, height: 0.8, back: 11.2, look: 4.1, fov: 52, shift: 0, lift: 0.07 },
  // From the side, so the chains recede in depth.
  vitachain: { turn: 22, height: 4.4, back: 12.2, look: 3.3, fov: 44, shift: 0, lift: 0.05 },
  // Below: words on the left, so the picture leans right.
  // Low over the water, looking up at the figure under the lamp ring.
  lab: { turn: 8, height: 1.1, back: 10.6, look: 3.6, fov: 47, shift: 0.17, lift: 0 },
  // From the gallery, down on the tower and the water under it.
  about: { turn: -24, height: 4.2, back: 11, look: 3.2, fov: 46, shift: 0.17, lift: 0.03 },
  // The list of systems: each stands whole, seen from the gallery.
  work: { turn: 14, height: 3.6, back: 12.6, look: 3.4, fov: 49, shift: 0.17, lift: 0.02 },
  projects: { turn: 14, height: 3.6, back: 12.6, look: 3.4, fov: 49, shift: 0.17, lift: 0.02 },
  // Back where the visit began, with the system whole again.
  contact: { turn: -8, height: 1.7, back: 12.6, look: 3.7, fov: 50, shift: 0.15, lift: 0.02 },
};

/**
 * In the shaft: over the edge of a landing, looking across at its alcove and down past it. The camera goes
 * down in a screw, so each storey has its alcove in the same place of the picture.
 */
const inShaft = (storey: number): Omit<Pose, "pan"> => ({
  turn: storey * TWIST,
  height: landing(storey) + 2.5,
  back: 3.4,
  look: landing(storey) + 0.9,
  fov: 64,
  shift: 0.17,
  lift: 0,
});
for (let i = 0; i < STOREYS; i++) POSES[`storey-${i + 1}`] = inShaft(i);
// The first look goes all the way down.
Object.assign(POSES["storey-1"]!, { height: landing(0) + 3.1, look: landing(0) + 0.35, fov: 78 });
/** For wrong addresses: at the bottom, over the water, looking up to the light. */
POSES.bottom = { turn: 200, height: 1.3, back: 2.9, look: 6.2, fov: 86, shift: 0.12, lift: 0 };
/**
 * On the roof, for the end of a visit: over the glow of the oculus, down on the lights of the valley. The
 * words stand on the left, or below.
 */
const ON_ROOF: Record<Layout, Pose> = {
  wide: {
    ...{ turn: 0, height: ROOF + 3.9, back: 9.3, look: ROOF + 1.55, fov: 54 },
    ...{ shift: 0.13, lift: 0, pan: 0 },
  },
  tall: {
    ...{ turn: 0, height: ROOF + 4.6, back: 9.8, look: ROOF + 1.9, fov: 66 },
    ...{ shift: 0, lift: 0.14, pan: 0 },
  },
  side: {
    ...{ turn: 0, height: ROOF + 3.9, back: 9.3, look: ROOF + 1.55, fov: 50 },
    ...{ shift: 0.19, lift: 0, pan: 0 },
  },
};
/** Pixels for the message to write, with its title and all that stands below it. */
const LETTER = 442;
/** How far down an upright picture the bright edge of the oculus reaches, as a part of its height. */
const EDGE = 0.385;
/** On short phones the title would stand on that edge. Then the picture moves up, as far as the menu lets it. */
const overTheWords = ({ height, hidden = 0 }: Frame) =>
  Math.min(0.13, Math.max(0, EDGE - 1 + (LETTER + hidden) / height));
/** Whether this is a view of the shaft, where no system stands. */
const isDeep = (name: string) => name === "bottom" || name.startsWith("storey-");

/** Here the system is only light in the air, so nothing competes with the words. */
const DISSOLVED = new Set(["lab", "about"]);
/**
 * What the dust stands as, on upright phones: size in metres, and pixels for the words below. The
 * list of About is long, so the foot of the tower may stand behind its heading.
 */
const STATUES: Record<string, { tall: number; wide: number; words: number; fov: number }> = {
  // The hall says how large the form of a project is. This is the walking person.
  lab: { tall: 5.3, wide: 3.2, words: 255, fov: 53 },
  about: { tall: 5.3, wide: 3.4, words: 345, fov: 62 },
};

/** Phones on their side: the menu, and the share of the width that the words keep on the left. */
const SIDE_MENU = 68;
const SIDE_WORDS = 0.41;
/** Pixels to leave below. The controls stand there on the opening. */
const SIDE_BELOW: Record<string, number> = { [OPENING]: 64 };
const SIDE_TALL = 5.2;
const SIDE_WIDE = 7.3;
/** Pixels for the halves of the labels that stick out left and right. */
const SIDE_LABELS = 100;

/** Upright phones, in pixels: the menu on top, and the words with their margin below. */
const MENU = 88;
const WORDS: Record<string, number> = { [OPENING]: 276, contact: 280, work: 270, project: 242 };
/** The least that five lines and a button need, or the first screen of a project, over its bar. */
const STEP = 332;
/** Tall phones also show what a project was built with, see Scenario.astro: from which height, and the words then. */
const TALL = 761;
const TOOLS = 388;
/** A table under the system needs more of them, but never more than half of the screen. */
const TABLE = 398;
/** The list of the work: the title, the tools and four projects. The styles in pages/work/index.astro say the same. */
export const listed = (seen: number) => Math.min(484, seen * 0.6);
/** Size of an upright system with its labels, in metres. */
const SYSTEM_TALL = 7.3;
const SYSTEM_WIDE = 4.5;

const KEYS = ["turn", "height", "back", "look", "fov", "shift", "lift", "pan"] as const;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Holds each shot for the first and last fifth of the way, then travels. */
export function travel(blend: number): number {
  const t = Math.min(1, Math.max(0, (blend - 0.2) / 0.6));
  return t * t * (3 - 2 * t);
}

/** How far the system has come apart, 0 whole to 1 dust. */
export function dissolved(view: View): number {
  const gone = (name: string) => Number(DISSOLVED.has(name) || isDeep(name));
  return mix(gone(view.from), gone(view.to), travel(view.blend));
}

/** How far the dust has gathered into the picture of one section, 0 to 1. */
export function gathered(view: View, section: "lab" | "about"): number {
  return mix(+(view.from === section), +(view.to === section), travel(view.blend));
}

function poseOf(name: string, frame: Frame, textBeside: boolean): Pose {
  if (name === "contact" && frame.roof) {
    const pose = { ...ON_ROOF[frame.layout] };
    if (frame.layout === "tall") pose.lift += overTheWords(frame);
    return pose;
  }
  // A system over its table is called "warranty+table".
  const [system, table] = name.split("+") as [string, string?];
  const pose = { ...(POSES[system] ?? POSES[OPENING]!), pan: 0 };
  if (frame.layout === "tall") {
    // The words stand below, so the picture moves up. Turns are smaller, or the flow would fold.
    if (!isDeep(name)) pose.turn *= 0.6;
    pose.shift = 0;
    const usual = STATUES[name];
    if (usual) {
      const own = { ...usual, ...frame.statue, words: frame.words || usual.words };
      const statue = name === "lab" ? own : usual;
      // Step back until it fits between the menu and the words, like a system.
      const room = frame.height - (frame.hidden ?? 0) - statue.words - MENU;
      const scale = Math.min(room / statue.tall, (frame.width - 24) / statue.wide);
      pose.fov = statue.fov;
      pose.back = frame.height / (2 * scale * Math.tan((pose.fov * Math.PI) / 360));
      const middle = (pose.look - statue.tall / 2) * scale;
      pose.lift = 0.5 + (middle - MENU - room / 2) / frame.height;
      return pose;
    }
    if (isDeep(name)) {
      // Narrow pictures show one storey and its alcove, under the menu and over the words.
      const storey = Number(name.split("-")[1]) - 1;
      if (storey >= 0) Object.assign(pose, inShaft(storey), { fov: 72 });
      return Object.assign(pose, { shift: 0, lift: 0.01 });
    }
    if (DISSOLVED.has(name)) {
      pose.fov += 6;
      pose.lift = 0.16;
      return pose;
    }
    // Step back until the system fits between the menu and the words.
    const seen = frame.height - (frame.hidden ?? 0);
    const least = seen < TALL ? STEP : TOOLS;
    const words = table
      ? Math.min(TABLE, frame.height * 0.5)
      : name === "projects"
        ? listed(seen)
        : (WORDS[name] ?? (textBeside ? Math.max(least, frame.height * 0.4) : WORDS.project!));
    const room = seen - words - MENU;
    const scale = Math.min(room / SYSTEM_TALL, (frame.width - 24) / SYSTEM_WIDE);
    pose.fov = 44;
    pose.look = 3.6;
    pose.back = frame.height / (2 * scale * Math.tan((pose.fov * Math.PI) / 360));
    // Labels hang below their shapes, so the middle of the picture sits a little low.
    pose.lift = 0.5 - (MENU + room / 2 - 0.45 * scale) / frame.height;
    return pose;
  }
  if (frame.layout === "side") {
    // Words on the left, the system on the right. Turns are smaller, or the rows would close up.
    pose.shift = SIDE_WORDS / 2 - 0.02;
    if (DISSOLVED.has(name) || isDeep(name)) return pose;
    pose.turn *= 0.25;
    pose.height = mix(pose.height, 3.35, 0.4);
    pose.look = 3.35;
    pose.fov = 40;
    const room = frame.height - (frame.hidden ?? 0) - SIDE_MENU - (SIDE_BELOW[name] ?? 12);
    const scale = Math.min(
      room / SIDE_TALL,
      (frame.width * (1 - SIDE_WORDS) - SIDE_LABELS) / SIDE_WIDE,
    );
    pose.back = frame.height / (2 * scale * Math.tan((pose.fov * Math.PI) / 360));
    pose.lift = 0.5 - (SIDE_MENU + room / 2 - 0.3 * scale) / frame.height;
    return pose;
  }
  if (isDeep(name)) return pose;
  // Squarer windows cut the sides off, so step back.
  pose.back += Math.max(0, 1.6 - frame.width / frame.height) * 5;
  // The last sections make their own room for words.
  if (textBeside && pose.shift === 0) {
    pose.fov += 4;
    pose.shift = frame.width > 1000 ? 0.15 : 0.13;
    pose.lift = 0.03;
  }
  return pose;
}

/** Pixels around the system on paper. */
const PAPER_EDGE = 34;

/** The pose for a print. There are no words and no menu to leave room for, so the system fills it. */
export function poseOnPaper(name: string, frame: Frame): Pose {
  const pose = poseOf(name, frame, false);
  if (frame.layout === "wide") return { ...pose, back: pose.back * 0.93 };
  const upright = frame.layout === "tall";
  const [tall, wide] = upright ? [SYSTEM_TALL, SYSTEM_WIDE] : [SIDE_TALL, SIDE_WIDE];
  const across = frame.width - 2 * PAPER_EDGE - (upright ? 0 : SIDE_LABELS);
  const scale = Math.min((frame.height - 2 * PAPER_EDGE) / tall, across / wide);
  pose.back = frame.height / (2 * scale * Math.tan((pose.fov * Math.PI) / 360));
  pose.shift = 0;
  // Labels hang below their shapes, as above.
  pose.lift = ((upright ? 0.45 : 0.3) * scale) / frame.height;
  return pose;
}

/** The pose for a view. It blends on the circle, so the camera walks around the system, not through it. */
export function poseFor(view: View, frame: Frame): Pose {
  const a = poseOf(view.from, frame, view.textBeside);
  const b = poseOf(view.to, frame, view.textBeside);
  const t = travel(view.blend);
  for (const k of KEYS) a[k] = mix(a[k], b[k], t);
  return a;
}

/**
 * Leans toward the nodes being explained. Small on purpose: the words keep their place on the left,
 * and two degrees a metre keeps the widest turn inside the baked wall.
 */
export function leanTo(pose: Pose, middle: { x: number; y: number }): Pose {
  return {
    ...pose,
    turn: pose.turn + middle.x * 2,
    pan: middle.x * 0.2,
    look: mix(pose.look, middle.y, 0.3),
    back: pose.back * 0.93,
  };
}

/** Rises to look down on the basin, where everything lies. `level` is 0 to 1. */
export function overlook(pose: Pose, level: number, layout: Layout): Pose {
  if (level <= 0) return pose;
  // Shots from above are there already.
  const climb = Math.max(0, 5.4 - pose.height) * (layout === "side" ? 0.45 : 0.7);
  return {
    ...pose,
    height: pose.height + climb * level,
    look: mix(pose.look, Math.min(pose.look, 2.5), level * (layout === "wide" ? 1 : 0.4)),
  };
}

/** Metres from the water to the top of the tallest stack, with some air above it. */
const HEADROOM: Record<Layout, number> = { wide: 7, tall: 8.6, side: 5.8 };

/**
 * Down at the water, with the line between the hall and its mirror image across the middle of the
 * picture. Everything that hangs above it hangs below it as well.
 */
export function atTheWater(pose: Pose, layout: Layout, aspect: number): Pose {
  const height = 0.8;
  const fov = layout === "tall" ? 66 : 62;
  const half = Math.tan((fov * Math.PI) / 360);
  // Upright, the picture is narrow, and the ends of the system need to fit as well.
  const wide = layout === "tall" ? 2.6 : 5.2;
  const back = Math.max((HEADROOM[layout] - height) / half, wide / (half * aspect));
  return {
    ...pose,
    turn: pose.turn * 0.4,
    height,
    look: height,
    // The nearest shapes hang in front of the middle.
    back: Math.min(back + 0.9, 12.8),
    fov,
    shift: 0,
    lift: 0.01,
  };
}

/** Metres to the middle of the hall, for a look around one shape while time stands still. */
const AROUND = 6.8;

/** Comes closer to where something hangs in the air. The hand of the visitor does the turning. */
export function standStill(pose: Pose, at: { x: number; y: number }, layout: Layout): Pose {
  if (layout !== "wide")
    return { ...pose, look: mix(pose.look, at.y, 0.35), pan: at.x * 0.3, back: pose.back * 0.86 };
  return {
    ...pose,
    back: Math.min(pose.back, AROUND),
    height: mix(pose.height, at.y, 0.4),
    look: at.y,
    pan: at.x * 0.85,
    // Nobody reads now, so it stands in the middle.
    shift: 0,
    lift: 0.02,
  };
}

/** Seconds in which the camera walks from the far side toward the middle, while an outage plays again. */
const WALK = 13;

/**
 * Shows an outage again from the other side: low over the water and close to where the first service
 * falls. On small screens only the side changes, or the system would leave the picture.
 */
export function lookBack(
  pose: Pose,
  middle: { x: number },
  side: number,
  seconds: number,
  layout: Layout,
): Pose {
  const t = Math.min(1, seconds / WALK);
  const way = t * t * (3 - 2 * t);
  if (layout !== "wide") return { ...pose, turn: side * mix(13, 5, way), back: pose.back * 0.97 };
  return {
    ...pose,
    // The wall ends at 35 degrees, and the pointer adds four.
    turn: side * mix(29, 13, way),
    height: mix(0.9, 1.7, way),
    look: 2.9,
    back: pose.back * mix(0.74, 0.84, way),
    pan: middle.x * 0.5,
  };
}

/**
 * Follows a pose like a camera with weight: it starts gently, and settles without swinging past.
 * This is the exact solution of a critically damped spring, so it moves the same at any frame rate.
 */
export class Rig {
  readonly pose: Pose;
  private readonly speed: Pose = {
    turn: 0,
    height: 0,
    back: 0,
    look: 0,
    fov: 0,
    shift: 0,
    lift: 0,
    pan: 0,
  };

  constructor(start: Pose) {
    this.pose = { ...start };
  }

  /** Degrees a second, for a slight lean into the turn. */
  get turning(): number {
    return this.speed.turn;
  }

  follow(goal: Pose, seconds: number, stiffness: number): void {
    const { pose, speed } = this;
    const fade = Math.exp(-stiffness * seconds);
    for (const k of KEYS) {
      const off = pose[k] - goal[k];
      const push = (speed[k] + stiffness * off) * seconds;
      pose[k] = goal[k] + (off + push) * fade;
      speed[k] = (speed[k] - stiffness * push) * fade;
    }
  }

  jump(goal: Pose): void {
    for (const k of KEYS) {
      this.pose[k] = goal[k];
      this.speed[k] = 0;
    }
  }
}
