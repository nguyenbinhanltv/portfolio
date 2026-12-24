import * as THREE from "three";
import type { NodeKind, SystemDef } from "../content/types";
import {
  canMend,
  canSqueeze,
  fallbackOf,
  hasStandby,
  JOBS_PER_UNIT,
  RETRY,
  type NodeState,
  type World,
} from "../sim/engine";
import type { Incident } from "../sim/tape";
import type { Twin } from "../sim/twin";
import { Air } from "./air";
import {
  arriveAt,
  arrived,
  focusOf,
  follow,
  type Next,
  settled,
  SPACE,
  SPACE_NEXT,
  subjectOf,
  swingTo,
  troubled,
} from "./arrival";
import { Architecture } from "./architecture";
import type { HallAssets, Shared } from "./assets";
import { Blaze } from "./blaze";
import { Charge } from "./charge";
import { Crowd } from "./crowd";
import { doorInView, DOORS, lightAt, lightDoors } from "./doors";
import { Floor } from "./floor";
import { Gates } from "./gates";
import type { FormName } from "./forms/registry";
import { Relay } from "./forms/relay";
import { Cutter } from "./forms/cutter";
import { gapOf } from "./gap";
import { Orbit, walkAround } from "./orbit";
import { Attention, Pace } from "./pace";
import { Post } from "./post";
import {
  Governor,
  LOWEST_RUNG,
  pickTier,
  qualityFor,
  ratioFor,
  recallRung,
  rememberRung,
  samplesFor,
  type Quality,
} from "./quality";
import { Knot, ringOf } from "./knot";
import { Lamps, LAMPS } from "./lamps";
import { lookInto, OPENS } from "./inside";
import { Iris } from "./iris";
import { berth, lotOf, stepsIn } from "./balance";
import { settle, type Name } from "./names";
import { Mend } from "./mend";
import { Other, RISE } from "./other";
import { mendedOf, seenOf, storeysOf } from "./outline";
import { busyOf, glowOf, overloadOf } from "./signs";
import { Heart } from "./heart";
import { Whirl } from "./whirl";
import { Workshop } from "./workshop";
import { neighbours, pick, type Target } from "./pick";
import { along, Carried, Ride, rideAlong } from "./ride";
import { Passage } from "./passage";
import { roomOf, type PlaceName } from "./buildings";
import { busyShops } from "./city";
import type { Heard } from "../sound/heard";
import { type Exhibit, MINI, Plinths } from "./plinths";
import { DOORS_PER_JOB } from "./station";
import { Projectors } from "./projectors";
import { Pulse } from "./pulse";
import { Rain, rainAt, SET_IN, soak } from "./rain";
import { SKETCH, SYSTEM } from "./room";
import { TOP } from "./shaft";
import { createDrop, Fall } from "./fall";
import { ROOF } from "./outside";
import { count, instanceOf, stackHeight, storey } from "./stack";
import { Shade } from "./shade";
import { type Layout, layoutFor, nodeScale, placeNode } from "./shapes";
import { Shines, type Shining } from "./shine";
import { LANDS, reaches, Shock } from "./shock";
import { skyAt } from "./sky";
import {
  dissolved,
  gathered,
  leanTo,
  lookBack,
  OPENING,
  overlook,
  type Pose,
  poseFor,
  poseOnPaper,
  Rig,
  atTheWater,
  standStill,
  travel,
  type View,
} from "./shots";
import { Spark } from "./spark";
import { FLIGHT, missingAt, NEARER, returning, standing, STEP_ASIDE } from "./standby";
import { Scar } from "./scar";
import { Sear } from "./sear";
import { Storm, STORMLIGHT } from "./storm";
import { Torch } from "./torch";
import { Climb, Dive, mouthFor, setOut, Stand, Trip, wayFrom } from "./trip";
import { Blueprint } from "./blueprint";
import { MAX_NODES } from "./shaders";
import { Surroundings } from "./surroundings";
import { createUniforms, list } from "./uniforms";

export interface Label {
  x: number;
  y: number;
  /** How far out of its usual place it is right now. */
  dx: number;
  dy: number;
}

export interface HallOptions {
  canvas: HTMLCanvasElement;
  coarsePointer: boolean;
  reducedMotion: boolean;
  /** The building where the visit begins, and what it is made of. */
  place: PlaceName;
  assets: HallAssets;
  /** What lies on the roof, for a visit that begins there and falls in. */
  roof?: HallAssets | undefined;
  world: World;
  /** The projects of the Lab, newest first. */
  exhibits: readonly Exhibit[];
  /** Other systems the reader can scroll to on this page. */
  ahead: readonly SystemDef[];
  view: View;
  /** Hours since midnight where the visitor is. Decides whether moon or sun comes in. */
  hour(): number;
  /** Decides how hard it rains. */
  load(): number;
  /** Called once a frame before drawing. Advance the simulation here. */
  onFrame(seconds: number): void;
  onLabels(labels: Label[], visible: boolean): void;
  /** Pixels that each name takes with its note, and those above it inside its button. */
  nameSizes(): readonly { wide: number; tall: number; above: number }[];
}

/** Metres in front of the middle of the basin, where the water carries a line of words. */
const SHORE = 3.4;
/** Room around the service at whose door a hand holds the calls. The rest of the system stays in view. */
const SPACE_SQUEEZE = 2.5;
/** Tails of a request and of its answer. */
const COOL = new THREE.Vector3(0.45, 0.75, 1);
const GOLD = new THREE.Vector3(1, 0.62, 0.22);
const LAMPLIGHT = new THREE.Vector3(1.6, 0.98, 0.5).multiplyScalar(2.2);
/** On the roof a hand moves the eyes between these heights over it, in metres. */
const OVER_ROOF = [1.8, 8] as const;
/** What the lines of the hall send up through the oculus, before there is more. */
const LINELIGHT = new THREE.Vector3(0.1, 0.19, 0.42);
/** Seconds that the opening waits for the light on the roof. */
const ROOF_WAITS = 1.2;
/** From the roof, the mirror picture of the water is hardly seen. One in this many pictures is enough. */
const SELDOM = 6;
/** Metres a second. A camera this slow moves the picture by less than a pixel in a second. */
const STEADY = 0.01;
/** The sun does not move faster than this. About ten seconds. */
const SKY_FRAMES = 600;
/** Seconds a queue needs to become a cable, and back. */
const UNROLL = 1.1;
/** Seconds after which the answers of a store look their oldest. */
const STALE = 20;
/** These answers are drawn denser than other traffic, since they are the news. */
const DETOUR = 2.4;
/** Seconds of spark before and after a breaker tries a call. */
const SPARK_SECONDS = 0.22;
/** How far a label hangs below the middle of its shape. */
const LABEL_DROP: Record<Layout, number> = { wide: 1.14, tall: 0.86, side: 0.9 };
/** How often names look for a better place. */
const SETTLE_FRAMES = 6;
const NAMELESS: Name = { x: 0, y: 0, wide: 0, tall: 0, dx: 0, dy: 0 };
/** How firmly the camera follows the scroll. At 3.6 it settles about 1.3 s after the reader stops. */
const CAMERA_STIFFNESS = 3.6;
/** Beside a request it keeps up more closely, or the request would leave the picture. */
const RIDE_STIFFNESS = 5;
/** How quickly a hand stops time, and how quickly it runs again, per second. */
const HALTS = 18;
const GOES_ON = 4;
/** Lean, in radians for each degree a second of turn. A fast scroll leans about one degree. */
const LEAN = 0.0007;

const smooth = (t: number, from: number, to: number) => {
  const x = THREE.MathUtils.clamp((t - from) / (to - from), 0, 1);
  return x * x * (3 - 2 * x);
};
/** Where drops land under a shape that climbs out of the water, and when: metres, share of the way. */
const DRIPPING = [
  [0.3, 0.25, 0.68],
  [-0.35, 0.1, 0.8],
  [0.1, -0.3, 0.95],
  [-0.15, 0.35, 1.2],
] as const;
/** Light on the node under the pointer, and on those it has nothing to do with. 1 is normal. */
const TRACED = 2;
const STRANGER = 0.3;
/** The same for everything beside a service that somebody looks into. */
const BYSTANDER = 0.08;
/** What is back after an outage, until the pulse wakes it. */
const ASLEEP = 0.12;
/** Shapes with something to see inside. */
const CONTENTS: ReadonlySet<NodeKind> = new Set(["service", "store", "queue"]);
/** At this much work a second, every dot of a connection is in use. */
const FULL_FLOW = 4.5;

/** Frame-rate independent easing: how far to move toward a target this frame. */
const toward = (seconds: number, rate: number) => 1 - Math.exp(-seconds * rate);

/** Lets the page answer before the next piece of work. */
const breathe = () => new Promise((done) => setTimeout(done));

function gpuName(gl: WebGLRenderingContext | WebGL2RenderingContext): string {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  return String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "");
}

const HALL_ONLY = ["hall", "hall"] as const;
/** Metres to the wall across the shaft, for the lens, and how far a hand moves the eyes up and down there. */
const ACROSS = 8.4;
const HEADROOM = 1.4;
/** Seconds between two drops that fall into the water at the bottom. */
const DRIP = 1.7;
/** Seconds in which the lamps of the shaft come back, from the water to the glass. */
const POWER_UP = 1.5;
/** Seconds after a page change in which the camera still sets out for another building. */
const PATIENCE = 0.6;
/** Seconds until the picture is dark, when the building changes without a way. */
const DIMS = 0.3;
/** Metres a second at which the picture is drawn out the most. */
const RUSH = 45;
/** Seconds of the opening that show nothing but lines. */
const LINES_ONLY = 0.8;
/** Metres. Nothing comes this close to the camera, and depth is stored in few steps. See post.ts. */
const NEAREST = 0.4;

/**
 * What is drawn there, the right way up. The page goes on meanwhile: to take it from the canvas instead
 * would mean to give that another size twice, and each time the browser waits for the GPU.
 */
async function readBack(
  renderer: THREE.WebGLRenderer,
  target: THREE.WebGLRenderTarget,
): Promise<ImageBitmap> {
  const { width, height } = target;
  const pixels = new Uint8ClampedArray(width * height * 4);
  try {
    await renderer.readRenderTargetPixelsAsync(target, 0, 0, width, height, pixels);
  } finally {
    target.dispose();
  }
  return createImageBitmap(new ImageData(pixels, width, height), { imageOrientation: "flipY" });
}

export class Hall {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(46, 1, NEAREST, 90);
  private readonly uniforms = createUniforms();
  private readonly air = new Air();
  private readonly floor: Floor;
  private readonly surroundings: Surroundings;
  private readonly architecture: Architecture;
  private readonly post: Post;
  private readonly governor: Governor;
  private readonly lamps: Lamps;
  private readonly shock: Shock;
  private readonly projectors: Projectors;
  private readonly shade: Shade;
  private readonly rain: Rain;
  private readonly storm: Storm;
  private readonly scar: Scar;
  private readonly sear: Sear;
  private readonly charge: Charge;
  private readonly knot: Knot;
  private readonly other: Other;
  private readonly whirl: Whirl;
  private readonly heart: Heart;
  private readonly pulse: Pulse;
  /** How the light of the system swells with its pulse. */
  private swell = 1;
  private readonly crowd: Crowd;
  private readonly gates: Gates;
  private readonly blaze: Blaze;
  private readonly torch: Torch;
  private readonly shines: Shines;
  /** How much of the light of the hall is missing, 0 to 1. */
  private night = 0;
  /** Whether the page has given the canvas another size since the last picture. */
  private outgrown = false;
  private readonly blueprint: Blueprint;
  private readonly spark: Spark;
  private readonly answer: Spark;
  private quality: Quality;

  private world: World;
  private view: View;
  private focus: ReadonlySet<string> = new Set();
  private traced: string | undefined;
  private near: ReadonlySet<string> = new Set();
  /** The request the camera follows, if any. */
  riding: Ride | undefined;
  /** Work that the page speaks of. It waits where the sentence is, and the camera stays. */
  private carried: Carried | undefined;
  /** How many requests have been followed so far. */
  private rides = 0;
  /** The service that the visitor looks into, if any. */
  inside: string | undefined;
  /** The screen that the visitor holds to send more and more requests, if any. */
  pouring: string | undefined;
  /** The fallen service that the visitor helps up, if any. */
  mending: string | undefined;
  /** The queue whose waiting calls a hand squeezes, so that fewer of them try again. */
  squeezing: string | undefined;
  /** Whether the camera is down at the water, to compare the system with its other self. */
  comparing = false;
  private readonly mends = list(MAX_NODES, () => new Mend());
  private sinceRipple = 0;
  /** The service whose outage is shown once more, if any. */
  recalled: string | undefined;
  /** That outage, the moment of it, and whether a hand holds it there. */
  private story: { incident: Incident; at: number; held: boolean } | undefined;
  /** The service that the address of the visit is about, and the seconds since it fell. */
  private arrival: { id: string; seconds: number; next?: Next } | undefined;
  /** How fast time runs in the hall. In slow motion less than 1, and below 0 it runs back. */
  tempo = 1;
  /** Somebody paused the tour. */
  halted = false;
  /** The service that hangs in the air, while a hand on the hall makes time stand still. */
  private still: string | undefined;
  private readonly moment = new THREE.Vector3();
  /** Seconds since a replay began, and the side the camera takes. */
  private returning = { seconds: 0, side: 1 };
  /** How big that crowd is, 0 to 1. */
  private press = 0;
  private sinceDrop = 0;
  private sinceDrip = 0;
  /** How far the power has come up in the shaft, 0 to 1. */
  private supply = 1;
  private sinceLeft = 0;
  width = 1;
  height = 1;
  layout: Layout = "wide";
  hidden = 0;

  private readonly rig: Rig;
  /** The way between two buildings, while the camera is on it. */
  private trip: Trip | Dive | Climb | undefined;
  /** The way in from the roof, at the start of a visit. */
  private fall: Fall | undefined;
  private readonly falling: THREE.Mesh | undefined;
  private readonly passage: Passage;
  /** Those that could be entered without a pause. */
  private readonly prepared = new Set<PlaceName>();
  /** Where the links that are in view lead. */
  nearby: readonly PlaceName[] = [];
  /** Where the page wants the visitor to be, and for how many seconds already. */
  private wish: { place: PlaceName; seconds: number };
  /** A change of the building in the dark, for when there is no time or no wish for a way. */
  private blink: { to: PlaceName; seconds: number } | undefined;
  /** Where the camera left from, if the page has changed. */
  private leftFrom: Stand | undefined;
  private readonly stands = { start: new Stand(), end: new Stand(), now: new Stand() };
  /** What the visitor adds to the shot by dragging. */
  readonly orbit: Orbit;
  private readonly target = new THREE.Vector3();
  /** Where the camera was one picture ago, and how that was moved on the screen. */
  private readonly before = new THREE.Vector3();
  private readonly cut = { shift: 0, lift: 0 };
  private readonly mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  private readonly pointer = new THREE.Vector2();
  /** Whether somebody points somewhere. */
  private pointing = false;
  private readonly raycaster = new THREE.Raycaster();
  private readonly plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  private readonly ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private readonly scratch = new THREE.Vector3();
  private readonly labels: Label[] = [];
  private readonly names: Name[] = [];
  /** Where the request is that the camera follows. */
  private readonly packet = new THREE.Vector3();
  private readonly reply = new THREE.Vector3();
  /** What the camera looks at on a ride. */
  private readonly gaze = new THREE.Vector3();
  private readonly iris: Iris;

  /** Forms are cut on another thread, then handed over here. */
  private readonly cutter = new Cutter((cut) =>
    (cut.facing.length === MINI * 4 ? this.plinths : this.relay).deliver(cut),
  );
  /** The project whose form stands in the middle. */
  private project: string | undefined;
  private readonly plinths: Plinths;
  private readonly workshop: Workshop;
  private lit: readonly string[] = [];
  private held: number | undefined;
  private readonly relay = new Relay(
    (name, art) => this.cutter.order({ name, art, count: this.quality.particles }),
    (slot, cut) => {
      this.architecture.place(slot, cut);
      this.statue = cut.info.size;
      this.workshop.make(true);
    },
  );
  /** Size of the form in the hall, for the camera. */
  statue: { tall: number; wide: number } | undefined;
  words = 0;

  private last = 0;
  private frames = 0;
  private readonly pace = new Pace();
  private readonly attention = new Attention();
  private sky = skyAt(0);
  /** Metres a second of the camera. */
  private travel = 0;
  private intro = 0;
  /** Seconds that the lines have had, and whether the pictures and shaders for the rest are there. */
  private drawn = 0;
  private dressed = false;
  private readonly roofLit: Promise<void>;
  private warm = false;
  /** Whether there is something in the mirror under the water. */
  private mirrored = false;
  /** How often the hall has seen each service being run over. */
  private readonly overruns = new Map<string, number>();
  /** Share of its capacity the system uses, 0 to 1, eased. */
  private effort = 0.35;
  private request = 0;
  private lost = false;
  /** The page may ask to draw or to stop before the shaders are built. */
  private ready = false;
  private wanted = true;

  constructor(private readonly options: HallOptions) {
    const { canvas, coarsePointer, reducedMotion } = options;
    this.world = options.world;
    this.view = options.view;
    this.orbit = new Orbit(reducedMotion);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: "high-performance",
    });
    this.renderer.setClearColor(0x020304, 1);
    const gpu = gpuName(this.renderer.getContext());
    const tier = pickTier(gpu, coarsePointer);
    const rung = recallRung(gpu);
    this.quality = qualityFor(tier, rung);
    this.governor = new Governor(rung, (now) => {
      this.quality = qualityFor(tier, now);
      rememberRung(gpu, now);
      this.resize();
    });

    this.lamps = new Lamps(this.uniforms.uLamps.value, reducedMotion);
    this.floor = new Floor(this.uniforms, options.assets);
    this.surroundings = new Surroundings(this.uniforms, this.floor);
    this.surroundings.add(options.place, options.assets);
    this.settle(options.place);
    this.prepared.add(options.place);
    this.workshop = new Workshop(this.uniforms, reducedMotion);
    this.plinths = new Plinths(this.uniforms, options.exhibits, (o) => this.cutter.order(o));
    this.surroundings.group.add(this.plinths.group);
    this.wish = { place: options.place, seconds: 0 };
    this.passage = new Passage(this.uniforms, options.assets.textures.tConcrete);
    this.architecture = new Architecture(
      this.uniforms,
      this.air,
      this.quality,
      coarsePointer ? 0.03 : 0.0215,
      this.floor.water.surface,
    );
    this.shock = new Shock(this.uniforms);
    this.projectors = new Projectors(this.uniforms);
    this.shade = new Shade(this.uniforms);
    this.rain = new Rain(this.uniforms, this.quality.rain);
    this.storm = new Storm(this.uniforms);
    const wisps = coarsePointer ? 9 : 18;
    this.sear = new Sear(this.uniforms, reducedMotion);
    this.charge = new Charge(this.uniforms);
    this.iris = new Iris(this.uniforms);
    this.scar = new Scar(this.uniforms, this.floor.water.surface, wisps);
    this.whirl = new Whirl(this.uniforms);
    this.heart = new Heart(this.uniforms);
    this.pulse = new Pulse(this.uniforms, this.heart);
    this.knot = new Knot(this.uniforms, Math.round(this.quality.packets * 0.6), reducedMotion);
    this.other = new Other(this.uniforms, Math.round(this.quality.packets * 0.4), reducedMotion);
    this.crowd = new Crowd(this.uniforms, Math.round(this.quality.dust * 0.24));
    this.gates = new Gates(this.uniforms, Math.round(this.quality.dust * 0.3), reducedMotion);
    this.blaze = new Blaze(this.uniforms, reducedMotion);
    this.torch = new Torch(this.uniforms, reducedMotion);
    this.shines = new Shines(this.uniforms);
    this.blueprint = new Blueprint(this.uniforms, reducedMotion);
    this.spark = new Spark(this.uniforms, COOL);
    this.answer = new Spark(this.uniforms, GOLD);
    this.post = new Post(
      this.uniforms,
      this.quality,
      this.renderer.extensions.has("EXT_color_buffer_float"),
    );
    this.scene.add(
      this.surroundings.group,
      this.passage.group,
      this.floor.mesh,
      this.architecture.group,
      this.projectors.mesh,
      this.rain.mesh,
      this.storm.mesh,
      this.charge.mesh,
      this.scar.current,
      this.scar.steam,
      this.knot.mesh,
      this.knot.ring,
      this.other.knot.mesh,
      this.crowd.mesh,
      this.gates.iris,
      this.gates.sparks,
      this.spark.mesh,
      this.answer.mesh,
    );
    if (options.roof) {
      this.surroundings.raise(options.roof, options.assets.textures.tConcrete);
      this.prepared.add("surface");
      // A fall in a few pictures a second is none. There the visit begins in the hall.
      if (tier !== "low" && rung < LOWEST_RUNG) {
        this.surroundings.enter("surface");
        this.fall = new Fall();
        this.falling = createDrop(this.uniforms);
        this.falling.visible = true;
        this.scene.add(this.falling);
      }
    }
    const places: THREE.Object3D[] = [this.surroundings.group, this.passage.group, this.floor.mesh];
    for (const part of this.scene.children)
      if (!places.includes(part)) part.traverse((o) => o.layers.set(SYSTEM));
    this.uniforms.uWell.value = Number(this.below);

    this.resize();
    this.rig = new Rig(poseFor(this.view, this));
    // Browsers report a new size after the picture of that moment is drawn. To fit the canvas then
    // would empty it, and the hall would be gone for as long as somebody drags the window.
    new ResizeObserver(() => {
      if (this.request) this.outgrown = true;
      else this.resize();
    }).observe(canvas);
    addEventListener("pointermove", (e) => this.point(e), { passive: true });
    for (const sign of ["pointermove", "pointerdown", "keydown", "scroll", "focus"])
      addEventListener(sign, () => this.attention.notice(performance.now()), { passive: true });
    addEventListener("pointerup", (e) => e.pointerType === "touch" && this.rest());
    // Whoever does something while the camera is on its way to another page wants to be there.
    for (const sign of ["pointerdown", "keydown", "wheel"])
      addEventListener(
        sign,
        () => {
          this.fall?.hurry();
          if (this.leftFrom) this.trip?.hurry();
        },
        { passive: true },
      );
    addEventListener("pointercancel", () => this.rest());
    document.documentElement.addEventListener("pointerleave", () => this.rest());
    // three.js rebuilds its GPU state by itself. Until then the canvas shows its CSS gradient.
    canvas.addEventListener("webglcontextlost", () => {
      this.lost = true;
      // Only the loop ends. The page still wants the hall, and gets it back below.
      this.halt();
      options.onLabels(this.labels, false);
    });
    canvas.addEventListener("webglcontextrestored", async () => {
      await this.surroundings.revive();
      this.lost = false;
      this.resize();
      if (this.wanted) this.resume();
    });
    const lit = options.roof && this.lightRoof(options.roof);
    // The opening only waits for that light if it begins in it.
    this.roofLit = (this.fall && lit) ?? Promise.resolve();
    void this.build();
    void this.dress();
  }

  /** Whether the opening stands still as lines, because the rest of the hall is not ready. */
  get waiting(): boolean {
    if (this.warm && this.dressed) return false;
    return this.options.reducedMotion || this.intro >= LINES_ONLY;
  }

  private async dress(): Promise<void> {
    const upload = (texture: THREE.Texture) => {
      this.renderer.initTexture(texture);
      return breathe();
    };
    await this.roofLit;
    await this.options.assets.dress(upload);
    this.dressed = true;
    this.open();
    if (this.options.place === "workshop") this.plinths.prepare();
  }

  /** Resolves once there is light on the roof, if the visit begins there. */
  private async lightRoof(roof: HallAssets): Promise<void> {
    const late = new Promise((done) => setTimeout(done, ROOF_WAITS * 1000, true));
    const dressed = roof.dress((texture) => {
      this.renderer.initTexture(texture);
      return breathe();
    });
    // Nobody waits for that in front of a dark page. Then the visit begins in the hall.
    if ((await Promise.race([dressed, late])) && this.fall) this.land();
  }

  /** The way in from the roof is over. */
  private land(): void {
    this.fall = undefined;
    this.uniforms.uDrop.value = this.uniforms.uVeil.value = 0;
    if (this.falling) this.falling.visible = false;
    this.moveTo(this.surroundings.building as PlaceName);
  }

  /** What stands in the rooms follows the system: files on shelves, cars in streets. */
  private furnish(dt: number): void {
    const { uFiled, uCrowd, uRan, uAlive } = this.uniforms;
    const { nodes, waiting } = this.world;
    // Also while somebody stands on its roof.
    const room = this.surroundings.building!;
    // From the usual load up to where the drills go.
    const crowd = THREE.MathUtils.clamp((this.options.load() - 1) / 7, 0, 1);
    uCrowd.value += (crowd - uCrowd.value) * toward(dt, 0.9);
    const jobs = waiting * JOBS_PER_UNIT * (room === "station" ? DOORS_PER_JOB : 1);
    const filed = room === "dispatch" ? busyShops(uCrowd.value) : jobs;
    uFiled.value += (filed - uFiled.value) * toward(dt, 3.5);
    const { runsOn, hurry = 0 } = roomOf(room);
    const stops = runsOn.some((id) => (nodes[id]?.down ?? 0) > 0);
    uAlive.value += (Number(!stops) - uAlive.value) * toward(dt, 2.2);
    if (!this.options.reducedMotion) uRan.value += dt * uAlive.value * (1 + hurry * uCrowd.value);
  }

  /** What every building has in common. */
  get shared(): Shared {
    return this.options.assets.shared;
  }

  has(place: PlaceName): boolean {
    return this.surroundings.has(place);
  }

  /** Takes in another building, so that the camera can go there without a pause. */
  async prepare(place: PlaceName, assets: HallAssets): Promise<void> {
    if (this.has(place)) return assets.dispose();
    const room =
      place === "surface"
        ? this.surroundings.raise(assets, this.options.assets.textures.tConcrete)
        : this.surroundings.add(place, assets);
    if (place === "workshop") this.plinths.prepare();
    this.tidy(place);
    // It can be forgotten again before it is ready. What the GPU gets after that would stay there.
    const gone = () => !room.parent;
    await assets.whole;
    await assets.dress((texture) => {
      if (!gone()) this.renderer.initTexture(texture);
      return breathe();
    });
    if (gone()) return;
    const everything = this.camera.clone();
    everything.layers.enableAll();
    // Most of its shaders exist, but the GPU has not seen its shapes yet.
    this.renderer.setRenderTarget(this.post.main);
    const own = place === "workshop" ? this.plinths.group.children : [];
    const parts = [...room.children, ...own, ...this.passage.group.children];
    await Promise.all(parts.map((o) => this.renderer.compileAsync(o, everything, this.scene)));
    for (const part of parts) if (!gone()) await this.prime(part, everything);
    if (!gone()) this.prepared.add(place);
  }

  /** Forgets buildings that nobody needs now: not the page, and not the camera on its way. */
  private tidy(arriving?: PlaceName): void {
    const { view, trip, blink } = this;
    const wanted = new Set<PlaceName>(["hall", ...this.nearby, ...(view.places ?? [])]);
    for (const place of [trip?.from, trip?.to, blink?.to, arriving]) if (place) wanted.add(place);
    this.surroundings.tidy(wanted);
    for (const known of this.prepared)
      if (!this.surroundings.has(known)) this.prepared.delete(known);
  }

  /** Whether the visitor is in the shaft, where no system stands. */
  private get below(): boolean {
    return this.here === "shaft";
  }

  /** Whether the visitor is on the roof, and the system far below. */
  private get aloft(): boolean {
    return this.here === "surface";
  }

  /** Whether the last section is seen from up there. Its place may be missing. */
  get roof(): boolean {
    return this.aloft || this.trip instanceof Climb;
  }

  /** Puts another building around the system. */
  private moveTo(place: PlaceName): void {
    if (this.here === place) return;
    this.mirrored = false;
    if (place === "shaft" || place === "surface") this.leave();
    // On its way up from the shaft the camera comes through the hall.
    if (place === "surface" && this.below) this.surroundings.under("hall");
    this.settle(place);
    this.uniforms.uWell.value = Number(this.below);
    if (this.warm) this.showSystem();
    this.tidy();
  }

  private settle(place: PlaceName): void {
    this.surroundings.enter(place);
    // For the visit, which waits for a room before anything happens there.
    this.options.canvas.dataset.in = place;
  }

  private showSystem(): void {
    this.camera.layers.enableAll();
    if (this.below) this.camera.layers.disable(SYSTEM);
  }

  private get here(): PlaceName {
    return this.surroundings.place as PlaceName;
  }

  /** Without motion there is no opening: first the lines, then the hall. */
  private open(): void {
    if (this.options.reducedMotion && !this.waiting) this.intro = this.drawn = 9;
  }

  /**
   * Builds the shaders. The browser does this on other threads, so the page scrolls and answers
   * meanwhile. Built on first use, they would block it for seconds. On the first visit of a computer
   * this takes about two seconds, so the hall begins with its lines as soon as those are ready, and
   * they stand until the rest is.
   */
  private async build(): Promise<void> {
    const { renderer, scene, camera, post, floor } = this;
    this.warm = false;
    camera.layers.set(SKETCH);
    await breathe();
    const parts: THREE.Object3D[] = [];
    scene.traverse((o) => "material" in o && parts.push(o));
    const lines = parts.filter((o) => o.layers.test(camera.layers));
    renderer.setRenderTarget(post.main);
    const sketch: Promise<unknown>[] = lines.map((o) => renderer.compileAsync(o, camera, scene));
    sketch.push(post.compile(renderer), this.roofLit);
    // The browser is busy with these. In between, one thing at a time, so the page never stands still.
    await breathe();
    renderer.setRenderTarget(post.main);
    // What nobody sees yet, like lightning or a knot of calls, comes later: some visits never need it.
    const [seen, unseen] = [true, false].map((v) => parts.filter((o) => o.visible === v)) as [
      THREE.Object3D[],
      THREE.Object3D[],
    ];
    const rest: Promise<unknown>[] = seen.map((o) => renderer.compileAsync(o, camera, scene));
    rest.push(floor.water.compile(renderer));
    const spare = unseen.map((o) => renderer.compileAsync(o, camera, scene));
    await breathe();
    if (this.architecture.empty) this.architecture.show(this.world.def, this.layout, false);
    await Promise.all(sketch);
    for (const pass of post.passes(renderer)) {
      pass();
      await breathe();
    }
    this.ready = true;
    if (this.wanted) this.resume();

    // This thread has nothing to do until the other shaders are ready.
    for (const def of this.options.ahead) {
      await breathe();
      this.architecture.prepare(def, this.layout);
    }
    await Promise.all(rest);
    // The first use of each shader costs time as well, so they do not all share one frame.
    const everything = camera.clone();
    everything.layers.enableAll();
    // The last shapes may still be on their way, so they come last here as well.
    const { late, whole } = this.options.assets;
    const isLate = (o: THREE.Object3D) => Number(late.has((o as THREE.Mesh).geometry));
    seen.sort((a, b) => isLate(a) - isLate(b));
    for (const part of seen) {
      if (isLate(part)) await whole;
      await this.prime(part, everything);
    }
    this.showSystem();
    this.warm = true;
    this.open();

    // The hall stands. This goes on between its pictures.
    await Promise.all(spare);
    for (const part of unseen) await this.prime(part, everything);
  }

  /** Draws a thing for the first time, where nobody looks: once for the hall, and once for the mirror. */
  private async prime(part: THREE.Object3D, everything: THREE.PerspectiveCamera): Promise<void> {
    const { renderer, post, floor } = this;
    const once = (draw: () => void) => {
      const { visible } = part;
      part.visible = true;
      draw();
      part.visible = visible;
      // The picture in the mirror is gone. Some computers would only draw the next one in a while.
      this.mirrored = false;
      return breathe();
    };
    await once(() => {
      renderer.setRenderTarget(post.main);
      renderer.render(part, everything);
    });
    await once(() => floor.prime(renderer, part, everything));
  }

  /** Swaps in another world. A different system morphs, a reset of the same one does not. */
  show(world: World): void {
    const morph = world.def !== this.world.def && !this.options.reducedMotion;
    this.world = world;
    // Some readers are past the first system before there was any to see. `build` puts up this one.
    if (this.architecture.empty) return;
    for (const mend of this.mends) mend.level = 0;
    this.trace(undefined);
    this.leave();
    this.knot.clear();
    this.other.clear();
    this.whirl.clear();
    this.heart.clear();
    this.pulse.clear();
    this.sear.clear();
    this.charge.clear();
    if (morph) {
      this.gates.clear();
      this.names.length = this.labels.length = 0;
    }
    this.overruns.clear();
    this.architecture.show(world.def, this.layout, morph);
    if (morph) this.uniforms.uMix.value = this.uniforms.uPulse.value = 0;
  }

  /** Lights only these nodes. None means all of them. */
  focusOn(ids: readonly string[]): void {
    this.focus = new Set(ids);
  }

  /** Follows one node's connections: it and its links light up, strangers step back. */
  trace(id: string | undefined): void {
    if (id === this.traced) return;
    this.traced = id;
    this.near = id ? neighbours(this.world.def, id) : new Set();
  }

  /** Sends one request from this node, and follows it with the camera. */
  ride(from: string): void {
    this.comparing = false;
    this.riding = new Ride(this.world, from);
    this.rides++;
  }

  /** Lets a light go over these parts, one after the other, and stay in the last one. */
  carry(way: string[] | undefined): void {
    this.carried = way && new Carried(way);
  }

  /** Goes close to a service and opens its glass, until `leave`. There is nothing in what is down. */
  enter(id: string): boolean {
    const node = this.world.def.nodes.find((n) => n.id === id);
    if (!node || !CONTENTS.has(node.kind) || this.empty(id)) return false;
    this.riding = undefined;
    this.comparing = false;
    this.inside = id;
    return true;
  }

  private empty(id: string): boolean {
    const { down, bypassed } = this.world.nodes[id]!;
    return down > 0 || bypassed;
  }

  /** Helps a fallen service up, until `leave`. */
  mend(id: string): boolean {
    if (!canMend(this.world.nodes[id]!)) return false;
    this.leave();
    this.mending = id;
    return true;
  }

  /** Takes hold of the calls that wait at the door in place of this queue, until `leave`. */
  squeeze(id: string): boolean {
    if (!canSqueeze(this.world.nodes[id]!)) return false;
    this.leave();
    this.squeezing = this.knot.held = id;
    return true;
  }

  leave(): void {
    this.riding = this.inside = this.pouring = this.recalled = this.story = undefined;
    this.mending = this.squeezing = this.knot.held = undefined;
    this.arrival = this.still = undefined;
    this.comparing = false;
    this.tempo = 1;
  }

  /** Lets the basin show this system in place of a mirror image. None makes it a mirror again. */
  mirror(twin: Twin | undefined): void {
    this.other.show(twin);
    if (!twin) this.comparing = false;
  }

  /** Goes down to the water, where both systems are seen at once, until `leave`. */
  compare(): void {
    this.leave();
    this.trace(undefined);
    this.comparing = true;
  }

  /** Where the water says what it shows, in pixels: under the system, or on the line between the two. */
  get shore(): { x: number; y: number } {
    const p = this.scratch.set(0, 0, this.comparing ? 0 : SHORE).project(this.camera);
    return { x: (p.x * 0.5 + 0.5) * this.width, y: (0.5 - p.y * 0.5) * this.height };
  }

  /**
   * Makes time stand still while something falls or rises, so that the visitor can walk around it. In a
   * replay that is possible at any moment. Says whether there is anything to see.
   */
  stopTime(): boolean {
    if (this.below || this.aloft) return false;
    const { story, riding, inside, pouring, mending, squeezing, comparing } = this;
    if (story) this.still = (story.incident.lastFall(story.at) ?? story.incident.falls[0])!.id;
    else if (riding || inside || pouring || mending || squeezing || comparing) return false;
    else this.still = this.midair;
    return this.still !== undefined;
  }

  goOn(): void {
    this.still = undefined;
  }

  /** What has fallen in the last two seconds, or else is on its way up. */
  private get midair(): string | undefined {
    if (this.options.reducedMotion) return undefined;
    const { def, nodes } = this.world;
    const { uN, uRise } = this.uniforms;
    const falls = def.nodes.find(({ id }, i) => {
      const { y } = uN.value[i]!;
      return nodes[id]!.down > 0 && Number.isFinite(nodes[id]!.down) && y > 0.01 && y < 0.998;
    });
    return (falls ?? def.nodes.find((_, i) => uRise.value[i]! < 1))?.id;
  }

  /** Whether everything is there: the opening is over, and there is something to draw with. */
  get standing(): boolean {
    return !this.waiting && !this.lost && this.intro >= 4.6;
  }

  /** Turns the whole hall into its drawing for a moment, and resolves once it is one. */
  develop(): Promise<void> {
    return this.blueprint.print();
  }

  /**
   * Draws the hall and the system as they stand now as a blueprint of any size: pixels of a page, and
   * how many real ones each has. Nobody sees that, because it happens between two frames, beside the
   * canvas. Names keep out of each other's way there as well.
   */
  print(
    width: number,
    height: number,
    ratio: number,
  ): { picture: Promise<ImageBitmap>; names: { x: number; y: number }[] } | undefined {
    if (!this.standing) return undefined;
    const { renderer, camera, uniforms, post } = this;
    const { width: across, height: down } = this;
    const screen = [across, down, this.ratioFor(across, down)] as const;
    const { hidden } = this;
    const { uPlan, uOther } = uniforms;
    const plan = uPlan.value.clone();
    // The rim of the basin belongs on the drawing.
    const risen = uOther.value.y;
    uOther.value.y = 0;
    this.fit(width, height, ratio);
    this.hidden = 0;
    // Everything on a drawing is sharp and lit. The next frame sets the lens again.
    uniforms.uIris.value.y = uniforms.uVeil.value = uniforms.uRush.value.z = 0;
    post.drops.uniforms.uWet.value = 0;
    // Everything lies inside, and the centre lines cross in the middle of the system.
    uPlan.value.set(0, 3.2, 0, 60);
    const pose = poseOnPaper(this.world.def.slug, this);
    const { turn, height: climb } = this.orbit;
    this.stand(
      pose,
      THREE.MathUtils.degToRad(pose.turn + turn),
      Math.max(0.6, pose.height + climb),
    );
    renderer.setRenderTarget(post.main);
    renderer.render(this.scene, camera);
    const { width: w, height: h } = post.main;
    const paper = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false });
    const focus = camera.position.distanceTo(this.target);
    post.render(renderer, camera, focus, false, undefined, paper);
    const picture = readBack(renderer, paper);
    const names = this.world.def.nodes.map((_, i) => ({ ...this.nameUnder(i), dx: 0, dy: 0 }));
    settle(names, this.outlines(), width);

    uPlan.value.copy(plan);
    uOther.value.y = risen;
    this.fit(...screen);
    this.hidden = hidden;
    this.moveCamera(1e-4);
    return { picture, names: names.map(({ x, y, dx, dy }) => ({ x: x + dx, y: y + dy })) };
  }

  /** Shows the drawing of the hall under this pointer, until `finish`. */
  draft(e: PointerEvent): boolean {
    if (!this.standing) return false;
    this.point(e);
    return (this.blueprint.held = true);
  }

  get drafting(): boolean {
    return this.blueprint.held;
  }

  finish(): void {
    this.blueprint.held = false;
  }

  /** Begins the visit close to this service, and backs off when it falls. */
  arrive(id: string): void {
    if (this.options.reducedMotion || !this.world.nodes[id]) return;
    this.arrival = { id, seconds: 0 };
    this.rig.jump(this.goal());
  }

  /** The service that fills the picture at the start of a visit, until the camera backs off. */
  get subject(): string | undefined {
    const { arrival } = this;
    return arrival && subjectOf(arrival.id, arrival.seconds, arrival.next);
  }

  /** Looks at the system from the other side, while this outage plays again. */
  recall(incident: Incident): void {
    this.leave();
    this.trace(undefined);
    this.recalled = incident.falls[0]!.id;
    this.story = { incident, at: incident.seconds, held: false };
    this.returning = { seconds: 0, side: this.rig.pose.turn + this.orbit.turn > 2 ? -1 : 1 };
    // Every edge of the room lights up once as time turns around.
    this.uniforms.uPulse.value = 0;
  }

  /** Where the replay is, and how fast time runs there. A hand may hold it. */
  follows({ at, tempo, held }: { at: number; tempo: number; held: boolean }): void {
    if (!this.story) return;
    Object.assign(this.story, { at, held });
    if (!this.options.reducedMotion) this.tempo = tempo;
  }

  /** Lets a crowd of requests come in through this screen, until `leave`. */
  pour(id: string): void {
    this.leave();
    this.pouring = id;
  }

  /** The node at this place on screen, once the shapes stand. */
  nodeAt(x: number, y: number): string | undefined {
    const { uForm, uMix, uAway } = this.uniforms;
    if (
      this.trip ||
      this.below ||
      this.aloft ||
      uForm.value < 0.85 ||
      uMix.value < 0.85 ||
      uAway.value > 0.1
    )
      return undefined;
    // A little room for an unsteady hand.
    const targets = this.outlines().map((t) => ({
      ...t,
      halfWidth: t.halfWidth * 1.3,
      halfHeight: t.halfHeight * 1.3,
    }));
    return pick(targets, x, y);
  }

  /** What goes on in the workshop, while somebody is there. */
  private tend(dt: number): void {
    const { plinths, surroundings, options, uniforms } = this;
    plinths.group.visible = surroundings.building === "workshop";
    if (!plinths.group.visible) return;
    const stands = this.relay.shown && uniforms.uShown.value > 0.4;
    plinths.step(dt, stands ? this.project : undefined, options.reducedMotion);
    this.workshop.step(dt);
  }

  /** What can be heard right now. Filled in place, because it is asked for in every picture. */
  listen(out: Heard): Heard {
    const { uniforms, world, trip } = this;
    out.place = this.here;
    // The lamps come on with the opening, and those of the shaft have a supply of their own.
    const supply = this.below ? this.supply : this.lamps.powered / LAMPS;
    out.power = supply * smooth(this.intro, 3, 4.6);
    out.rain = uniforms.uRain.value;
    out.under = trip instanceof Dive ? uniforms.uVeil.value : 0;
    out.pace = Math.abs(this.tempo);
    out.speed = this.travel;
    out.above = Math.max(0, this.camera.position.y);
    out.kiln = uniforms.uKiln.value;
    out.since = this.storm.since;
    const form = this.relay.shown && uniforms.uShown.value > 0.5;
    out.system = form || this.below ? undefined : world.def.slug;
    out.services = world.def.nodes.length;
    world.def.nodes.forEach(({ id }, i) => {
      const node = world.nodes[id]!;
      out.up[i] = Number(node.down <= 0 && !this.heart.asleep(id));
      out.strain[i] = 0.7 * busyOf(world.def.nodes[i]!, node) + 0.6 * overloadOf(world, id);
      out.side[i] = THREE.MathUtils.clamp(uniforms.uC.value[i]!.x / 7, -0.8, 0.8);
    });
    return out;
  }

  /** The project whose plinth is at this place on screen. */
  plinthAt(x: number, y: number): string | undefined {
    if (this.here !== "workshop" || this.trip) return undefined;
    const perMetre = this.height / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
    const targets: Target[] = [];
    for (const { slug, at, tall, wide } of this.plinths.places()) {
      const scale = perMetre / at.distanceTo(this.camera.position);
      at.project(this.camera);
      if (at.z > 1) continue;
      targets.push({
        id: slug,
        x: (at.x * 0.5 + 0.5) * this.width,
        y: (0.5 - at.y * 0.5) * this.height,
        halfWidth: (wide / 2) * scale,
        halfHeight: (tall / 2) * scale,
      });
    }
    return pick(targets, x, y);
  }

  /** The queue whose callers wait at this place on screen in one big knot. */
  knotAt(x: number, y: number): string | undefined {
    const i = this.knot.reachable;
    if (i === undefined || this.trip || this.below || this.aloft) return undefined;
    if (this.uniforms.uAway.value > 0.1) return undefined;
    const { place } = this.knot;
    const p = this.scratch.set(place.x, place.y, place.z);
    const perMetre = this.height / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
    // Big enough for a finger.
    const reach = Math.max(26, (place.w * perMetre) / p.distanceTo(this.camera.position));
    p.project(this.camera);
    const knot = {
      id: "",
      x: (p.x * 0.5 + 0.5) * this.width,
      y: (0.5 - p.y * 0.5) * this.height,
      halfWidth: reach,
      halfHeight: reach,
    };
    // The outline of the service that is down hangs right behind it.
    return pick([knot, ...this.outlines()], x, y) === "" ? this.world.def.nodes[i]!.id : undefined;
  }

  /** Pixels from the top of the screen to the top of this shape. */
  topOf(id: string): number {
    const { y, halfHeight } = this.outlines().find((t) => t.id === id)!;
    return y - halfHeight;
  }

  /** Where each shape stands on screen. */
  private outlines(): Target[] {
    const perMetre = this.height / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
    const scale = nodeScale(this.layout);
    return this.world.def.nodes.map((n, i) => {
      const p = this.scratch.copy(this.uniforms.uC.value[i]!);
      const reach = (perMetre * scale) / p.distanceTo(this.camera.position);
      p.project(this.camera);
      const lying = n.kind === "queue";
      const half = (lying ? 0.32 : 0.52) * reach;
      // A stack grows upward from its foot.
      const tall = half * stackHeight(this.uniforms.uN.value[i]!.w);
      return {
        id: n.id,
        x: (p.x * 0.5 + 0.5) * this.width,
        y: (0.5 - p.y * 0.5) * this.height - (tall - half),
        halfWidth: (lying ? 0.65 : 0.52) * reach,
        halfHeight: tall,
      };
    });
  }

  /** Gathers the dust into the form that a section names, wherever a Lab shot is on. */
  stage({ form, project, art, words }: DOMStringMap): void {
    this.project = project;
    this.words = Number(words ?? 0);
    this.relay.want(form as FormName, art);
  }

  /** Lights some parts of the form and leaves the rest in the dark. None means all of it. */
  light(parts: readonly string[]): void {
    if (parts.join() !== this.lit.join()) this.workshop.make(false);
    this.lit = parts;
  }

  /**
   * Turns the knob of the form in view to a stop. Without one, the form goes its own way. `gait` is how
   * the walking person moves from now on, and `pose` the poses that take the place of the walk.
   */
  turn(stop: number | undefined, gait?: ArrayLike<number>, pose?: ArrayLike<number>): void {
    if (gait) this.uniforms.uGait.value.set(gait);
    if (pose) this.uniforms.uPose.value.set(pose);
    if (stop !== undefined && this.held !== undefined && stop !== this.held)
      this.workshop.make(false);
    this.held = stop;
  }

  /** Lays the whip where a visitor swung it, see forms/lash.ts. Drawers open when it cracks. */
  swing(lash: ArrayLike<number>, cracked: boolean): void {
    this.uniforms.uLash.value.set(lash);
    if (cracked) this.workshop.make(false);
  }

  /** Sends a version of a game along the belt, see forms/gates.ts. Drawers open when it gets somewhere. */
  ship(numbers: ArrayLike<number>, arrived: boolean): void {
    this.uniforms.uShip.value.set(numbers);
    if (arrived) this.workshop.make(false);
  }

  /** Takes away what a visitor burned, see forms/memories.ts. Fire starts at `x`, `y` on the screen. */
  forget(burnt: readonly number[], { x, y }: { x: number; y: number }): void {
    this.uniforms.uBurnt.value.fromArray(burnt);
    this.uniforms.uBurntAt.value.set(x / this.width, 1 - y / this.height);
  }

  /** Where that knob stands, 0 to 1. */
  get knob(): number {
    return this.uniforms.uKnob.value.getComponent(Math.round(this.relay.swap));
  }

  /** Where a place in the hall is on the screen. */
  see(...place: [x: number, y: number, z: number]): { x: number; y: number } {
    const p = this.scratch.set(...place).project(this.camera);
    return { x: (p.x * 0.5 + 0.5) * this.width, y: (0.5 - p.y * 0.5) * this.height };
  }

  aim(view: View): void {
    this.view = view;
  }

  /** Which instance of a stack is at this height on screen. */
  instanceAt(id: string, y: number): number {
    const i = this.world.def.nodes.findIndex((n) => n.id === id);
    const [{ w }, tall] = [this.uniforms.uN.value[i]!, this.uniforms.uTall.value[i]!];
    const far = Array.from({ length: Math.max(1, Math.floor(w + 1e-3)) }, (_, k) => {
      const p = this.scratch.copy(this.uniforms.uC.value[i]!);
      p.y += storey(k, w)[0] * tall;
      return Math.abs((0.5 - p.project(this.camera).y * 0.5) * this.height - y);
    });
    return far.indexOf(Math.min(...far));
  }

  /** One instance of a stack is about to land, with a smaller splash. In a downpour lightning takes it. */
  lose(id: string): void {
    const place = this.place(id);
    this.storm.strike(place);
    this.floor.water.drop(place.x, place.z, this.uniforms.uT.value + LANDS, 0.8);
  }

  /** Ripples in the wet floor where a node is about to land. In a downpour lightning brings it down. */
  drop(id: string): void {
    const node = this.world.def.nodes.find((n) => n.id === id);
    if (!node) return;
    const place = placeNode(node, this.layout);
    const struck = this.world.nodes[id]!.down > 1 && this.storm.strike(place);
    // What holds the data hangs on the main supply. The system itself runs on a battery.
    if (struck && node.kind === "store") this.lamps.cut();
    const { x, z } = place;
    const now = this.uniforms.uT.value;
    const { water } = this.floor;
    water.drop(x, z, now + LANDS, 1.6);
    water.drop(x + 0.4, z + 0.3, now + LANDS * 2, 0.8);
    if (this.options.reducedMotion) return;
    const { uN, uC } = this.uniforms;
    const lying = this.world.def.nodes.flatMap((n, i) =>
      n.id !== id && uN.value[i]!.y > 0.8 ? i : [],
    );
    this.shock.fall(x, z, lying, struck ? 1.2 : 1);
    // What the ring throws up from the shapes that already lie there falls back into the water.
    lying.forEach((i) => {
      const lies = uC.value[i]!;
      const back = now + reaches(Math.hypot(lies.x - x, lies.z - z));
      for (const [dx, dz, at] of DRIPPING)
        water.drop(lies.x + dx * 1.6, lies.z + dz * 1.6, back + at * 0.9, 0.22);
    });
  }

  /** In a replay, the rings of the falls are where they were at that moment. */
  private recallShock(): void {
    if (!this.story || this.options.reducedMotion) return;
    const { incident, at } = this.story;
    this.shock.recall(
      incident.falls
        .filter((fall) => fall.at <= at)
        .map((fall) => {
          const { nodes } = this.world.def;
          const { x, z } = placeNode(
            nodes.find((n) => n.id === fall.id)!,
            this.layout,
          );
          const lying = nodes.flatMap(({ id }, i) => {
            const fate = id === fall.id ? undefined : incident.fateOf(id, fall.at);
            return fate && fate.back < 0 && fate.lay > 0.5 ? i : [];
          });
          return { x, z, since: at - fall.at, lying };
        }),
    );
  }

  /** While a hand holds the time, the lightning hangs in the air with everything else. */
  private holdStorm(): void {
    if (!this.story?.held) return;
    const { incident, at } = this.story;
    const fall = incident.lastFall(at);
    const node = fall && this.world.def.nodes.find((n) => n.id === fall.id);
    const since = fall ? at - fall.at : Infinity;
    const struck = this.storm.hold(node && placeNode(node, this.layout), since);
    this.lamps.cut(struck && node?.kind === "store" ? since : Infinity);
  }

  /** Starts the way up of a node, with the rings it leaves in the water. */
  private surface(i: number): void {
    this.uniforms.uRise.value[i] = 0;
    const { x, z } = this.uniforms.uC.value[i]!;
    const now = this.uniforms.uT.value;
    const { water } = this.floor;
    water.drop(x, z, now + RISE * 0.3, 1.1);
    // Then what runs off it, here and there under the shape.
    for (const [dx, dz, at] of DRIPPING) water.drop(x + dx, z + dz, now + RISE * at, 0.4);
  }

  pause(): void {
    this.wanted = false;
    this.halt();
  }

  private halt(): void {
    cancelAnimationFrame(this.request);
    this.request = 0;
  }

  resume(): void {
    this.wanted = true;
    if (this.request || this.lost || !this.ready) return;
    this.last = performance.now();
    this.attention.notice(this.last);
    const loop = (now: number) => {
      this.request = requestAnimationFrame(loop);
      const watched = this.attention.on(now, document.hasFocus());
      if (!this.pace.due(now, this.moving, watched)) return;
      // Slow on purpose is no reason to draw less.
      if (watched && this.warm) this.governor.frame(now - this.last);
      if (this.outgrown) this.resize();
      this.frame((now - this.last) / 1000);
      this.last = now;
    };
    this.request = requestAnimationFrame(loop);
  }

  frame(elapsed: number): void {
    const real = THREE.MathUtils.clamp(elapsed, 0.001, 0.05);
    const { uniforms, renderer, camera } = this;
    this.frames++;
    // The power-on follows real time, so a slow first second does not stretch it.
    const passed = Math.min(elapsed, 0.6);
    this.drawn += passed;
    if (this.fall) this.fallOn(passed, this.fall);
    else if (!this.waiting) this.intro += passed;

    this.options.onFrame(real);
    if (!this.story) {
      const stops = this.still || this.halted;
      const goal = stops ? 0 : 1;
      this.tempo += (goal - this.tempo) * toward(real, stops ? HALTS : GOES_ON);
      if (Math.abs(goal - this.tempo) < 0.004) this.tempo = goal;
    }
    uniforms.uStill.value = 1 - Math.min(1, Math.abs(this.tempo));
    // Rain, sparks and dust follow this clock wherever it goes, so they also fall upward. What has a
    // memory, like the water, only knows forward: slower or faster.
    const dt = THREE.MathUtils.clamp(real * Math.abs(this.tempo), 1e-4, 0.05);
    const way = this.options.reducedMotion ? real * 0.15 : real * this.tempo;
    uniforms.uT.value = Math.max(0, uniforms.uT.value + way);
    this.holdStorm();
    if (this.story) this.recallShock();
    else this.shock.step(dt);
    // Seconds since the strike, as the picture of this frame shows it.
    const { since, faint } = this.storm;
    this.storm.step(dt);
    this.scar.step(dt, since, faint, (x, z) =>
      this.floor.water.drop(x, z, uniforms.uT.value, 0.22),
    );
    this.powerOn(real);
    this.lookUp();
    this.follow(dt);
    if (!this.options.reducedMotion) this.beat(dt);
    this.readWorld(dt);
    this.knot.step(dt, this.world);
    this.other.step(dt, this.world, this.layout);
    const { uOther } = uniforms;
    uOther.value.x = this.other.level;
    uOther.value.z = this.other.alarm;
    uOther.value.y +=
      (Number(this.comparing) - uOther.value.y) *
      (this.options.reducedMotion ? 1 : toward(dt, 2.2));
    this.sear.step(dt, this.world, this.story !== undefined);
    this.charge.step(dt, this.world, this.layout, this.storm.since, this.finger());
    // It keeps turning for as long as nobody comes up, so it is not for visitors who want it calm.
    if (!this.options.reducedMotion && this.whirl.step(dt, this.world, this.story))
      this.floor.water.drop(0, 0, uniforms.uT.value, 1.6);
    this.gather(dt);
    this.gates.step(dt, this.world, this.layout, (x, z) =>
      this.floor.water.drop(x, z, uniforms.uT.value, 0.4),
    );
    this.blaze.step(
      dt,
      [
        this.gates.fire,
        this.knot.fire,
        this.sear.fire,
        this.scar.fire,
        this.whirl.fire,
        this.heart.fire,
        this.charge.fire,
      ],
      this.world,
      this.layout,
    );
    if (this.below) this.calm(real);
    if (!this.options.reducedMotion) this.air.step(dt);
    const away = dissolved(this.view);
    const { uAway, uShown, uTower } = uniforms;
    const ease = this.options.reducedMotion ? 1 : toward(dt, 2.6);
    uAway.value += (away - uAway.value) * ease;
    // Nothing gathers before there is a form to gather into.
    const shown = this.relay.shown ? gathered(this.view, "lab") : 0;
    uShown.value += (shown - uShown.value) * ease;
    this.relay.step(dt, this.options.reducedMotion || uShown.value * uAway.value < 0.02);
    uniforms.uSwap.value = this.relay.swap;
    this.architecture.turn(this.options.reducedMotion ? dt * 0.15 : dt, this.held);
    const names = this.relay.shown?.info.parts ?? [];
    uniforms.uParts.value.forEach((now, i, all) => {
      const goal = !this.lit.length ? 1 : this.lit.includes(names[i]!) ? 1.3 : 0;
      all[i] = now + (goal - now) * (1 - Math.exp(-dt * 5));
    });
    uTower.value += (gathered(this.view, "about") - uTower.value) * ease;
    this.tend(dt);
    const door = this.trip instanceof Trip ? lightAt(this.trip.door) : doorInView(this.view);
    lightDoors(uniforms.uDoors.value, door, this.options.reducedMotion ? 9 : dt);
    this.furnish(dt);
    uniforms.uNear.value = Number(this.layout === "wide" && this.quality.softFocus && !this.trip);
    // The camera is not part of what happened.
    this.moveCamera(real);
    this.goPlaces(real);
    this.focusLens(real);
    this.wetLens(real);
    // Not before the hall stands. On its way there it is dark for other reasons.
    const { def, nodes } = this.world;
    const dead = def.nodes.every((n) => nodes[n.id]!.down > 0);
    const dark = (dead ? 1 : this.lamps.darkness) * smooth(this.intro, 3, 4.6);
    // The embers are light enough. A torch that wanders by itself would only wash out the words.
    const embers = this.below ? 0 : this.whirl.level;
    const needed = this.aloft ? 0 : this.pointing ? 1 : 1 - 0.8 * embers;
    // The spiral of embers is a lamp of its own.
    this.night = dark * (1 - 0.8 * embers);
    this.torch.step(real, dark * needed, this.pointing ? this.pointer : undefined, camera);
    this.projectors.step(dt, def.nodes.length, this.layout);
    // On a shape the pointer means that shape, and does not stand in the light of another one.
    const busy = this.traced ?? this.mending ?? this.squeezing ?? this.still;
    const paper = this.blueprint.held || this.lamps.darkness > 0.5;
    this.shade.step(real, this.projectors.aims, busy || paper ? undefined : this.finger());
    this.blueprint.step(real, this.pointer, camera, this.storm.since);
    if (!this.options.reducedMotion) {
      const { uRain, uSoaked } = uniforms;
      // A link may begin with a high load. Then it already pours when the hall lights up.
      const opening = this.intro < 4.6;
      const goal = this.intro > 2.6 && !this.below ? rainAt(this.options.load()) : 0;
      uRain.value += (goal - uRain.value) * toward(dt, opening ? 2.5 : 1 / SET_IN);
      uSoaked.value = this.quality.rain ? soak(uSoaked.value, uRain.value, dt) : 0;
      this.rain.fall(uRain.value, uSoaked.value);
      this.floor.water.rain = uRain.value;
      if (this.warm) this.floor.water.step(renderer, uniforms.uT.value, dt);
      uniforms.uStir.value = this.floor.water.unrest;
    }

    this.draw();
    this.placeLabels(real);
  }

  private draw(): void {
    const { renderer, camera, quality } = this;
    const { uOther } = this.uniforms;
    // Lines have no mirror image.
    const every = this.aloft && !this.fall ? SELDOM : quality.reflectionEvery;
    if (this.warm && (!this.mirrored || this.frames % every === 0)) {
      this.mirrored = true;
      const { other, knot } = this;
      this.floor.close = uOther.value.y > 0.02;
      const hide: THREE.Object3D[] = [this.architecture.dust, this.rain.mesh];
      if (other.shows) hide.push(knot.mesh, knot.ring);
      // Nor is the water on the glass seen in the small mirror picture.
      const { uSoaked } = this.uniforms;
      const wet = uSoaked.value;
      uSoaked.value = 0;
      this.surroundings.indoors(() =>
        other.draw(() => this.floor.reflect(renderer, this.scene, camera, hide)),
      );
      uSoaked.value = wet;
    }
    renderer.setRenderTarget(this.post.main);
    renderer.render(this.scene, camera);
    const away = this.below && !this.trip ? ACROSS : camera.position.distanceTo(this.target);
    this.post.render(renderer, camera, away, quality.softFocus, this.iris);
  }

  /** Whether a fast screen shows a difference between 60 pictures a second and more. */
  private get moving(): boolean {
    const opening = this.intro < 5 || this.uniforms.uMix.value < 1;
    return (
      opening ||
      this.uniforms.uFlash.value > 0.03 ||
      this.riding !== undefined ||
      this.inside !== undefined ||
      this.mending !== undefined ||
      this.squeezing !== undefined ||
      this.recalled !== undefined ||
      this.arrival !== undefined ||
      this.still !== undefined ||
      this.press > 0 ||
      this.heart.beating ||
      !this.blueprint.shut ||
      this.travel > STEADY
    );
  }

  /** Whatever goes on in the system, down here it is quiet. Only water drips. */
  private calm(dt: number): void {
    const { uFlash, uBlaze, uWhirl, uHolo, uDeep, uRain, uSoaked, uMains, uAt, uT } = this.uniforms;
    uFlash.value = uBlaze.value.w = uWhirl.value = uHolo.value = uDeep.value = 0;
    uRain.value = uSoaked.value = 0;
    // Its lamps hang on the system as a whole. Once that runs again, they light up from below.
    const { def, nodes } = this.world;
    const dead = def.nodes.every((n) => nodes[n.id]!.down > 0);
    this.supply = dead ? 0 : Math.min(1, this.supply + dt / POWER_UP);
    uMains.value = LAMPS * this.supply;
    // The light goes down with the visitor.
    uAt.value += (this.camera.position.y - uAt.value) * (this.trip ? 1 : toward(dt, 4));
    if ((this.sinceDrip += dt) < DRIP) return;
    this.sinceDrip = 0;
    const turn = uT.value * 2.4;
    const far = 1 + 3 * Math.abs(Math.sin(uT.value * 1.3));
    this.floor.water.drop(Math.sin(turn) * far, Math.cos(turn) * far, uT.value, 0.35);
  }

  /** Lines first, then surfaces under the moon, then the lamps, then matter. */
  private powerOn(dt: number): void {
    const { uniforms: u, intro } = this;
    u.uLines.value = smooth(Math.max(intro, this.drawn), 0, 2.4) * 52;
    u.uWave.value = intro > 4.4 ? 60 : smooth(intro, 0.8, 4.4) * 50;
    const dawn = 0.35 + 0.65 * smooth(intro, 1.4, 4);
    if (this.frames % SKY_FRAMES === 1) this.sky = skyAt(this.options.hour());
    u.uCool.value.fromArray(this.sky.shade).multiplyScalar(dawn);
    u.uBeam.value.fromArray(this.sky.beam).multiplyScalar(dawn);
    for (const light of [u.uCool.value, u.uBeam.value])
      light.addScaledVector(STORMLIGHT, u.uFlash.value);
    // The shaft has no daylight, so its lamps never rest.
    const lamps = this.below ? 1 : this.sky.lamps;
    // On its way out the camera passes close to a lamp, and an eye would adapt to that.
    const near = this.trip instanceof Trip ? smooth(this.trip.legs[0], 0.2, 0.55) : 0;
    const adapted = this.here === this.trip?.from ? 1 - 0.87 * near : 1;
    const power = lamps * adapted * smooth(intro, 3, 4.6) * this.flicker(intro);
    // Lamps run at full power only at night, and there are no stars before that.
    u.uNight.value = smooth(this.sky.lamps, 0.92, 1);
    u.uDeep.value = (smooth(intro, 3.4, 4.6) * this.lamps.powered) / LAMPS;
    u.uWarm.value.copy(LAMPLIGHT).multiplyScalar(power);
    u.uForm.value = THREE.MathUtils.clamp((intro - 2) / 2.6, 0, 1);
    // The harder the system works, the more light it throws on the hall.
    u.uHolo.value = u.uForm.value * (0.8 + 0.8 * this.effort) * this.swell;
    if (u.uPulse.value < 60) u.uPulse.value += dt * 17;
    u.uMix.value = Math.min(1, u.uMix.value + dt / 1.7);
  }

  /** What shines out of the oculus into the night, and the light of that night itself. */
  private lookUp(): void {
    const { outside } = this.surroundings;
    if (!outside) return;
    const { uUp, uOver, uGlow, uHolo, uWarm } = this.uniforms;
    const lines = smooth(this.drawn, 0.3, 2.4) * (1 - smooth(this.intro, 1.4, 3.4));
    uUp.value.copy(LINELIGHT).multiplyScalar(lines);
    uUp.value.addScaledVector(uGlow.value, uHolo.value * 0.42).addScaledVector(uWarm.value, 0.07);
    const { y } = this.camera.position;
    uOver.value = this.surroundings.open ? smooth(y, ROOF - 0.6, ROOF + 2.4) : 0;
    outside.light(this.sky, this.lamps.powered / LAMPS);
  }

  /** Old lamps stutter twice before they hold. */
  private flicker(intro: number): number {
    return intro > 4.2 || Math.sin(intro * 41) > -0.35 ? 1 : 0.25;
  }

  private readonly place = (id: string) =>
    this.uniforms.uC.value[this.world.def.nodes.findIndex((n) => n.id === id)]!;

  /** Decides which instance of node `i` takes the followed request. The next ride gets another one. */
  private readonly lot = (i: number) => lotOf(this.rides + i * 3);

  /** How far over the middle of a service that instance is. */
  private readonly above = (id: string) => {
    const i = this.world.def.nodes.findIndex((n) => n.id === id);
    const { y: down, w } = this.uniforms.uN.value[i]!;
    const { x: lost, w: shift } = this.uniforms.uGone.value[i]!;
    return berth(this.lot(i), w, lost, shift) * this.uniforms.uTall.value[i]! * (1 - down);
  };

  /** Lights up the instance that has the request. */
  private host(dt: number): void {
    const guest = this.uniforms.uGuest.value;
    const i = this.world.def.nodes.findIndex((n) => n.id === this.riding?.stays);
    const many = i < 0 ? 1 : Math.floor(this.uniforms.uN.value[i]!.w + 1e-3);
    let now: number | undefined;
    if (many > 1) {
      const mine = instanceOf(this.lot(i), many);
      const { x: lost, w: shift } = this.uniforms.uGone.value[i]!;
      now = i * 9 + (mine === lost && shift > 0.5 ? stepsIn(this.lot(i), lost, many) : mine);
    }
    // The one before goes out first.
    if (now !== undefined && guest.y < 0.05) guest.x = now;
    const goal = Number(now !== undefined && now === guest.x);
    guest.y += (goal - guest.y) * toward(dt, 9);
    if (goal === 0 && guest.y < 0.004) guest.y = 0;
  }

  private follow(dt: number): void {
    if (this.inside && this.empty(this.inside)) this.leave();
    this.riding?.step(dt, this.world);
    if (this.riding?.over) this.leave();
    // Without motion only the light moves on, from one service to the next.
    const riding = this.options.reducedMotion ? undefined : this.riding;
    const now = riding?.at(this.packet, this.place, this.above);
    // Done: its light goes out, and the whole way shines instead.
    const at = riding?.closing ? undefined : now;
    const answer = riding?.answerAt(this.reply, this.place, this.above);
    this.host(dt);
    this.spark.step(dt, at);
    const work = this.riding ? undefined : this.carriedTo(dt);
    this.answer.size = work ? 1.8 : 1;
    this.answer.step(dt, answer ?? work);
    // While the answer leaves, the camera turns toward it, but keeps the request in the picture.
    this.gaze.copy(this.packet);
    if (answer) this.gaze.lerp(answer, 0.5);
  }

  /** Where the work is that the page speaks of. Another system may stand there already. */
  private carriedTo(dt: number): THREE.Vector3 | undefined {
    const { carried, world } = this;
    if (!carried || this.options.reducedMotion) return undefined;
    if (!carried.way.every((id) => world.nodes[id])) return undefined;
    carried.step(dt);
    return carried.at(this.reply, this.place);
  }

  private gather(dt: number): void {
    if (this.options.reducedMotion) return;
    const at = this.pouring ? this.place(this.pouring) : undefined;
    this.press = this.crowd.step(dt, at);
    this.sinceDrop += dt;
    if (!at || this.sinceDrop < 0.3) return;
    // The basin feels them pass.
    this.sinceDrop = 0;
    const now = this.uniforms.uT.value;
    const turn = now * 2.4;
    const { water } = this.floor;
    water.drop(at.x + Math.sin(turn) * 0.7, at.z + Math.cos(turn) * 0.7, now, this.press * 0.6);
  }

  /** Where the visitor points, unless the hand has something else to do. */
  private finger(): THREE.Ray | undefined {
    if (!this.pointing || this.riding || this.inside || this.pouring || this.aloft)
      return undefined;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    return this.raycaster.ray;
  }

  /** The water stirs where dots are lifted out of it. */
  private ripple(dt: number, at: THREE.Vector3): void {
    this.sinceRipple += dt;
    if (this.sinceRipple < 0.24) return;
    this.sinceRipple = 0;
    const now = this.uniforms.uT.value;
    const turn = now * 3.1;
    this.floor.water.drop(at.x + Math.sin(turn) * 0.6, at.z + Math.cos(turn) * 0.6, now, 0.5);
  }

  /** The first pulse of a system that is whole again. Shapes and water answer as it comes by. */
  private beat(dt: number): void {
    const { uniforms } = this;
    const done = this.heart.step(dt, this.world, this.story, (i, power) => {
      if (this.tempo <= 0) return;
      const { x, z } = uniforms.uC.value[i]!;
      this.floor.water.drop(x, z, uniforms.uT.value, 0.9 * power);
    });
    // The last one is awake: the hall answers.
    if (done && this.tempo > 0) uniforms.uPulse.value = 0;
    const seen = this.standing && uniforms.uMix.value === 1 && uniforms.uAway.value < 0.02;
    const load = this.options.load();
    const ring = (strength: number) => (i: number, power: number) => {
      const { x, z } = uniforms.uC.value[i]!;
      this.floor.water.drop(x, z, uniforms.uT.value, strength * power);
    };
    // What dies on the way falls into the water.
    const lost = (i: number) => ring(0.6)(i, 1);
    this.swell = this.pulse.step(dt, this.world, load, seen, ring(0.7), lost);
  }

  private readWorld(dt: number): void {
    const { world, uniforms, focus, riding, pouring } = this;
    const { traced, near, inside } = this;
    if (this.mending && world.nodes[this.mending]!.down <= 0) this.mending = undefined;
    const { mending, squeezing } = this;
    if (squeezing && !canSqueeze(world.nodes[squeezing]!)) this.leave();
    const lit = (id: string) => wanted(id) * (this.heart.asleep(id) ? ASLEEP : 1);
    const wanted = (id: string) => {
      // What lies on the water should shrink, not light up under the hand.
      if (mending || squeezing) return 1;
      if (pouring) return id === pouring ? TRACED : 1;
      if (inside) return id === inside ? 1 : BYSTANDER;
      if (riding?.closing) return riding.shines(id) ? TRACED : STRANGER;
      if (riding) return id === riding.here ? TRACED : riding.passed(id) ? 1 : STRANGER;
      if (id === traced) return TRACED;
      if (traced) return near.has(id) ? 1 : STRANGER;
      return focus.size === 0 || focus.has(id) ? 1 : 0;
    };
    // Quicker under the pointer, so the light keeps up with the hand.
    const dim = toward(dt, this.heart.beating ? 12 : traced ? 9 : 4);
    const quick = toward(dt, 7);
    let effort = 0;
    let keeping = false;
    world.def.nodes.forEach((n, i) => {
      const s = world.nodes[n.id]!;
      const u = uniforms.uN.value[i]!;
      const busy = busyOf(n, s);
      const overload = overloadOf(world, n.id);
      const cable = uniforms.uCable.value;
      const way = this.options.reducedMotion ? 1 : dt / UNROLL;
      cable[i]! += THREE.MathUtils.clamp(Number(s.bypassed) - cable[i]!, -way, way);
      if (n.kind === "queue") {
        this.switchBreaker(uniforms.uBreak.value[i]!, s, dt);
        const rings = uniforms.uPause.value[i]!;
        const there = Number(s.backoff && !s.breaker);
        rings.x += (there - rings.x) * (this.options.reducedMotion ? 1 : toward(dt, 6));
        if (!there && rings.x < 0.01) rings.x = 0;
        rings.y = ringOf(s);
      }
      u.x += (busy - u.x) * quick;
      effort += busy / world.def.nodes.length;
      // Nobody clicked: the calls that had waited for it brought it down once more.
      if (!this.recalled && s.overrun > (this.overruns.get(n.id) ?? 0)) this.drop(n.id);
      this.overruns.set(n.id, s.overrun);
      const rise = uniforms.uRise.value;
      const fate = this.options.reducedMotion
        ? undefined
        : this.story?.incident.fateOf(n.id, this.story.at);
      const mend = this.mends[i]!;
      // It is back, but the last of its dots are still on their way up to it.
      const follows =
        !this.options.reducedMotion && !fate && mend.step(dt, s, mending === n.id, u.y);
      uniforms.uMend.value[i] = fate ? 0 : mend.level;
      if (fate) {
        // Known to the moment, so that shapes fall and rise both ways, and hang in the air when time
        // stands still. The same curves as below.
        const deep = 1 - Math.exp(-3 * fate.lay);
        const up = fate.back >= 0;
        if (up && this.tempo > 0 && u.y > 0.95 && rise[i] === 1) this.surface(i);
        rise[i] = up && deep > 0.95 ? Math.min(1, fate.back / RISE) : 1;
        u.y = up ? deep * Math.exp(-3 * fate.back) : deep;
      } else {
        if (s.down > 0 || mend.level > 0) rise[i] = 1;
        // Back again. One that had hardly begun to fall just returns to its place.
        else if (u.y > 0.95 && rise[i] === 1 && !this.options.reducedMotion) this.surface(i);
        else rise[i] = Math.min(1, rise[i]! + dt / RISE);
        u.y += (Number(s.down > 0 || follows) - u.y) * toward(dt, 3);
      }
      if (!this.options.reducedMotion) this.standBeside(i, s, dt);
      u.z += (overload - u.z) * quick * 0.5;
      // On the floor nobody sees them come and go.
      const lying = s.down > 0 || rise[i] === 0;
      // A hand builds what will be there: as many as a service starts with.
      if (mend.level > 0 && !fate) u.w = n.min;
      else u.w = lying || this.options.reducedMotion ? s.instances : count(u.w, s.instances, dt);
      const kept = uniforms.uKept.value[i]!;
      // The lines behind the calls step back while a hand holds those.
      const behind = 1 - 0.72 * this.knot.grasp;
      kept.x = seenOf(s, u.y, rise[i]!, uniforms.uAside.value[i]!.w) * behind;
      kept.y = mendedOf(s);
      kept.z = s.down > 0 ? storeysOf(s, n.min) : u.w;
      const gap = gapOf(s, this.options.reducedMotion);
      uniforms.uGone.value[i]!.set(s.hurt > 0 ? s.which : -1, gap.fall, gap.climb, gap.shift);
      if (gap.seen > 0 && u.y < 0.02) {
        kept.x = -gap.seen * behind;
        kept.y = gap.drawn;
      }
      keeping ||= kept.x !== 0;
      const light = uniforms.uLit.value;
      light[i]! += (lit(n.id) - light[i]!) * dim;
      const open = uniforms.uOpen.value;
      open[i]! += (Number(n.id === inside) - open[i]!) * toward(dt, 1 / OPENS);
    });
    this.architecture.keeping = keeping || this.other.shows;
    if (mending && !this.options.reducedMotion) this.ripple(dt, this.place(mending));
    this.effort += (effort - this.effort) * toward(dt, 2);
    // Their lamps wait for the pulse as well.
    const down = world.def.nodes.map(
      ({ id }) => world.nodes[id]!.down > 0 || this.heart.asleep(id),
    );
    this.lamps.step(dt, this.camera.position, uniforms.uC.value, uniforms.uN.value, down);
    uniforms.uMains.value = this.lamps.powered;
    world.flow.forEach((rate, i) => {
      const f = this.architecture.flow[i]!;
      const { from, to } = world.def.links[i]!;
      const shining = riding?.closing && riding.takes(from, to);
      f.x += ((shining ? Math.max(rate, FULL_FLOW) : rate) - f.x) * quick;
      const own = riding
        ? riding.closing
          ? riding.takes(from, to)
          : riding.link?.[0] === from && riding.link[1] === to
        : from === (inside ?? traced) || to === (inside ?? traced);
      // Nothing hangs between two nodes that both lie on the floor.
      const [a, b] = [world.nodes[from]!, world.nodes[to]!];
      const gone = (a.down > 0 && b.down > 0) || a.open > 0 || b.open > 0;
      const goal = gone
        ? 0
        : (inside || traced || riding) && !pouring && !squeezing
          ? own
            ? TRACED
            : STRANGER
          : lit(from) * lit(to);
      f.z += (goal - f.z) * dim;
    });
    this.redirect(lit, dt);
    glowOf(world.success, uniforms.uGlow.value);
  }

  /** Draws the way of the answers that a store gives while a breaker is open. */
  private redirect(lit: (id: string) => number, dt: number): void {
    const { world, uniforms } = this;
    const { nodes } = world.def;
    const i = nodes.findIndex((n) => world.nodes[n.id]!.fallback);
    const store = i < 0 ? undefined : fallbackOf(world.def, nodes[i]!.id);
    if (store === undefined) {
      const rest = this.architecture.detour(this.scratch, this.scratch, 0);
      rest.x = rest.z = 0;
      return;
    }
    const { id } = nodes[i]!;
    const s = world.nodes[id]!;
    const [before, middle] = [uniforms.uBefore.value[i]!, uniforms.uC.value[i]!];
    const { x, y } = uniforms.uBreak.value[i]!;
    // As wide apart as the plates in the shader of the dots.
    const gap = (0.045 * x + 0.3 * y) / Math.max(before.distanceTo(middle), 0.5);
    const plate = along(this.scratch, before, middle, 1 - gap);
    const from = uniforms.uC.value[nodes.findIndex((n) => n.id === store)]!;
    const flow = this.architecture.detour(from, plate, Math.min(1, s.age / STALE));
    flow.x += (s.served * DETOUR - flow.x) * toward(dt, 5);
    flow.z += (Number(s.served > 0) * Math.max(lit(id), lit(store)) - flow.z) * toward(dt, 4);
  }

  /** Moves a standby into its place beside the first copy, and back out of the way. */
  private standBeside(i: number, s: NodeState, dt: number): void {
    const aside = this.uniforms.uAside.value[i]!;
    const { beside, lying } = standing(s);
    // It never jumps, not even for a visitor who clicks faster than it moves. A replay is exact.
    const way = this.story ? 1 : dt / STEP_ASIDE;
    aside.w += THREE.MathUtils.clamp(beside - aside.w, -way, way);
    aside.z = lying;
    this.architecture.stand(i);

    const copy = this.uniforms.uCopy.value[i]!;
    const { id, kind } = this.world.def.nodes[i]!;
    if (kind !== "store") return;
    // Somebody asks for it, or needs it. It stays until the shape has come up in its place.
    const asked =
      id === this.traced && !this.inside && !this.riding && s.down <= 0 && s.standby === 0;
    const awaited = s.standby > 0 && aside.w < 1;
    const seen = asked || awaited || hasStandby(this.world, id);
    copy.z += (Number(seen) - copy.z) * toward(dt, seen ? 5 : 3);
    if (copy.z < 0.003 && !seen) copy.z = 0;
    const { gone, way: home, missing } = returning(s);
    this.uniforms.uLost.value[i]!.set(gone, home);
    const short = gone > 0 ? missing : missingAt(s.lag);
    copy.w += (short - copy.w) * (this.story ? 1 : toward(dt, 6));
    if (home <= 0 || home > 1 - FLIGHT || this.story) return;
    // The basin shows where they leave it.
    this.sinceLeft += dt;
    if (this.sinceLeft < 0.3) return;
    this.sinceLeft = 0;
    const { x, z } = this.uniforms.uC.value[i]!;
    const turn = this.uniforms.uT.value * 5;
    const { water } = this.floor;
    const [dx, dz] = [Math.sin(turn) * 0.7, Math.cos(turn * 1.3) * 0.6];
    water.drop(x - aside.x + dx, z - NEARER * aside.w + dz, this.uniforms.uT.value, 0.35);
  }

  /** Moves the plates of a breaker. `b`: how far it is fitted, how far open, and the spark. */
  private switchBreaker(b: THREE.Vector4, s: NodeState, dt: number): void {
    const open = s.open > 0;
    const still = this.options.reducedMotion;
    b.x += (Number(s.breaker) - b.x) * (still ? 1 : toward(dt, 6));
    b.y += (Number(open) - b.y) * (still ? 1 : toward(dt, open ? 16 : 7));
    // It jumps when the plates part, and at every call that tries to get through.
    const last = s.open < SPARK_SECONDS || s.open > RETRY - SPARK_SECONDS;
    b.z += (Number(open && last && !still) - b.z) * toward(dt, 14);
    b.w += (Number(s.served > 0) - b.w) * (still ? 1 : toward(dt, 5));
  }

  private goal(): Pose {
    const pose = this.shot();
    if (!this.still || this.options.reducedMotion) return pose;
    const i = this.world.def.nodes.findIndex((n) => n.id === this.still);
    // Between its place in the air and the water, a little ahead of the dots.
    const { y: deep } = this.uniforms.uN.value[i]!;
    this.moment.copy(this.uniforms.uC.value[i]!).multiply({ x: 1, y: 1 - 0.55 * deep, z: 1 });
    return standStill(pose, this.moment, this.layout);
  }

  /** Phones keep the whole system in frame, so only wide screens lean in. */
  private shot(): Pose {
    if (this.riding && !this.riding.closing && !this.options.reducedMotion)
      return rideAlong(this.gaze, this.layout);
    if (this.inside && !this.options.reducedMotion) return this.closeTo(this.inside);
    if (this.squeezing && !this.options.reducedMotion) {
      // The calls wait at the door of the service behind the queue.
      const { to } = this.world.def.links.find((l) => l.from === this.squeezing)!;
      return this.closeTo(to, SPACE_SQUEEZE);
    }
    // The whirl is in the water of the hall.
    const whirl = this.below || this.aloft ? 0 : this.whirl.level;
    const pose = overlook(poseFor(this.view, this), whirl, this.layout);
    if (this.comparing) return atTheWater(pose, this.layout, this.width / this.height);
    if (this.recalled && !this.options.reducedMotion) {
      const { seconds, side } = this.returning;
      return lookBack(pose, this.place(this.recalled), side, seconds, this.layout);
    }
    if (this.arrival) {
      const { id, seconds, next } = this.arrival;
      const first = arriveAt(this.closeTo(id, SPACE), pose, seconds);
      return next ? swingTo(first, this.closeTo(next.id, SPACE_NEXT), pose, next) : first;
    }
    if (this.focus.size === 0 || this.layout !== "wide") return pose;
    const middle = this.scratch.set(0, 0, 0);
    this.world.def.nodes.forEach((n, i) => {
      if (this.focus.has(n.id)) middle.add(this.uniforms.uC.value[i]!);
    });
    return leanTo(pose, middle.divideScalar(this.focus.size));
  }

  /** Close to one service the camera stands in the rain as well. */
  private wetLens(dt: number): void {
    const { iris, post, uniforms } = this;
    const near =
      this.story || this.still || this.quality.rain === 0 ? 0 : smooth(iris.open, 0.4, 0.8);
    post.drops.step(dt, uniforms.uRain.value * near, this.width / this.height, iris.aim);
  }

  /** Close to one service, or to a request, the lens is on that one alone. */
  private focusLens(dt: number): void {
    const { iris, camera, arrival, world, uniforms } = this;
    if (this.options.reducedMotion) return;
    if (this.riding && !this.riding.closing) return iris.step(dt, camera, this.gaze, 0.6);
    if (this.still) return iris.step(dt, camera, this.moment, 0.9);
    const id = this.inside ?? (arrival && focusOf(arrival.id, arrival.seconds, arrival.next));
    const i = world.def.nodes.findIndex((n) => n.id === id);
    if (i < 0) return iris.step(dt, camera, undefined);
    const tall = uniforms.uTall.value[i]! * stackHeight(uniforms.uN.value[i]!.w);
    iris.step(dt, camera, uniforms.uC.value[i], tall / 2 + 0.3);
  }

  private closeTo(id: string, space?: number): Pose {
    const i = this.world.def.nodes.findIndex((n) => n.id === id);
    const { x, y, z } = this.uniforms.uC.value[i]!;
    const one = this.uniforms.uTall.value[i]!;
    // A stack grows upward from its foot.
    const tall = one * stackHeight(this.uniforms.uN.value[i]!.w);
    const wide = nodeScale(this.layout) * (this.world.def.nodes[i]!.kind === "queue" ? 1.5 : 1);
    const shape = { x, y: y + (tall - one) / 2, z, tall, wide };
    return lookInto(shape, this.layout, this.width / this.height, space);
  }

  private moveCamera(dt: number): void {
    const { rig, mouse, camera, orbit } = this;
    if (!this.still) this.returning.seconds += dt;
    const { arrival } = this;
    if (arrival && !this.still && (arrival.seconds > 0 || this.world.nodes[arrival.id]!.down > 0)) {
      arrival.seconds += dt;
      const id = arrival.next ? undefined : troubled(this.world, arrival.id);
      if (id) arrival.next = { id, seconds: 0, over: 0 };
      if (arrival.next) follow(arrival.next, this.world, dt);
      // It keeps an eye on the rest for as long as the first one is down.
      const down = this.world.nodes[arrival.id]!.down > 0;
      if (arrival.next ? settled(arrival.next) : arrived(arrival.seconds) && !down)
        this.arrival = undefined;
    }
    const goal = this.goal();
    const around = this.layout === "wide";
    const { height } = goal;
    const range = this.below
      ? ([height - HEADROOM, height + HEADROOM] as const)
      : height > ROOF
        ? ([ROOF + OVER_ROOF[0], ROOF + OVER_ROOF[1]] as const)
        : undefined;
    orbit.step(dt, goal, around, range);
    if (this.options.reducedMotion) {
      rig.jump(goal);
    } else {
      rig.follow(goal, dt, this.riding?.closing === false ? RIDE_STIFFNESS : CAMERA_STIFFNESS);
      mouse.sx += (mouse.x - mouse.sx) * toward(dt, 3);
      mouse.sy += (mouse.y - mouse.sy) * toward(dt, 3);
    }

    const before = this.before.copy(camera.position);
    this.look(rig.pose);
    this.travel = before.distanceTo(camera.position) / dt;
  }

  /** Looks from this pose, with what the visitor adds to it. */
  private look(pose: Pose): void {
    const { rig, mouse, orbit } = this;
    const up = pose.height > ROOF;
    // There is room on all sides of the oculus.
    const around = this.layout === "wide" && !up;
    const open = 1 - smooth(this.intro, 0.2, 4.2);
    const angle = THREE.MathUtils.degToRad(pose.turn + orbit.turn) - mouse.sx * 0.075;
    const { pan, look, shift, lift } = pose;
    const high = Math.min(
      Math.max(0.6, pose.height + orbit.height + mouse.sy * 0.55 + open * 2.6),
      // Under the glass.
      this.below ? TOP - 0.7 : Infinity,
    );
    const at = around
      ? walkAround(pose, pose.turn + orbit.turn, high)
      : { back: pose.back, fov: pose.fov, height: high };
    this.stand(
      {
        // In the shaft there is a railing behind the camera.
        back: at.back * (1 + (this.below ? 0 : open * 0.3)),
        // The lens gives way under the crowd.
        fov: at.fov + open * 8 + this.press * 3,
        ...{ pan, look, shift, lift },
      },
      angle,
      at.height,
      -mouse.sx * 0.006 - THREE.MathUtils.clamp(rig.turning * LEAN, -0.02, 0.02),
    );
    Object.assign(this.cut, { shift, lift });
  }

  /** Goes on with the way in, and with the power, which waits for the drop to hit the water. */
  private fallOn(dt: number, fall: Fall): void {
    const { hit } = fall;
    const on = fall.step(dt, this.warm && this.dressed);
    this.uniforms.uDrop.value = fall.since;
    if (fall.hit && !hit) {
      this.intro = LINES_ONLY;
      this.floor.water.drop(0, 0, this.uniforms.uT.value, 2.6);
    }
    this.intro += on;
  }

  /** Follows the drop from the roof to where the page wants the camera. */
  private fallIn(dt: number, fall: Fall): void {
    const { end, now } = this.stands;
    // Whoever reads on already does not want to wait for it.
    if (this.view.blend > 0 || this.view.from !== OPENING) fall.hurry();
    this.captured(end);
    fall.stand(end, this.layout, now);
    if (this.aloft && now.position.y < ROOF) this.moveTo(this.surroundings.building as PlaceName);
    this.uniforms.uVeil.value = 1 - smooth(this.drawn, 0, 0.7);
    this.stepInto(now);
    this.rush(dt);
    if (!fall.over || this.intro < 4.6) return;
    this.uniforms.uRush.value.z = 0;
    this.land();
  }

  /** Goes where the page is. From one building to another the camera takes the way through a door. */
  private goPlaces(dt: number): void {
    if (this.fall) return this.fallIn(dt, this.fall);
    const { view, wish, prepared, uniforms } = this;
    const places = view.places ?? HALL_ONLY;
    const asked = places[view.blend < 0.5 ? 0 : 1];
    if (asked === wish.place) wish.seconds += dt;
    else this.wish = { place: asked, seconds: 0 };
    // Without its files the roof does not exist, and what plays there plays in the hall.
    const real = (p: PlaceName) => (p === "surface" && !prepared.has(p) ? "hall" : p);
    const [from, to] = [real(places[0]), real(places[1])];
    const place = real(asked);
    if (this.intro < 4.6 || this.blink || this.options.reducedMotion) {
      this.blinkTo(place, dt, from !== to);
      return;
    }

    /** Whether the reader is on the way between these two, and how far. */
    const scrolls = from !== to;
    const walked = travel(view.blend);
    if (!this.trip) {
      const start = setOut(this.here, from, to, place, prepared);
      if (start === "follow") {
        const at = this.here === to ? 1 : 0;
        if (at !== walked) this.trip = wayFrom(from, to, at);
        this.leftFrom = undefined;
      } else if (start === "leave") {
        // It was not there when the page changed. By now somebody reads, and nothing should move.
        if (this.wish.seconds > PATIENCE) return this.blinkTo(place, dt, false);
        this.leave();
        this.trip = wayFrom(this.here, place);
        this.leftFrom = this.captured(new Stand());
        this.orbit.forget();
        this.rig.jump(this.goal());
      }
    }
    const { trip } = this;
    if (!trip) return;

    const same = scrolls && trip.from === from && trip.to === to;
    trip.step(dt, same ? walked : trip.to === place ? 1 : 0);
    if (trip.at === 0 || trip.at === 1) {
      const done = same ? walked === trip.at : true;
      if (done) {
        this.moveTo(trip.place);
        this.trip = this.leftFrom = undefined;
        this.tidy();
        this.passage.hide();
        uniforms.uVeil.value = uniforms.uRush.value.z = 0;
        this.rig.jump(this.goal());
        this.look(this.rig.pose);
        return;
      }
    }

    const { start, end, now } = this.stands;
    if (this.leftFrom) start.copy(this.leftFrom);
    else {
      this.look(poseFor({ ...view, to: view.from, blend: 0 }, this));
      this.captured(start);
    }
    this.look(this.leftFrom ? this.rig.pose : poseFor({ ...view, from: view.to, blend: 1 }, this));
    this.captured(end);
    trip.lay(start, end);
    trip.stand(start, end, now);
    if (trip instanceof Climb && trip.place === "surface") this.surroundings.under(trip.building);
    this.moveTo(trip.place);
    if (!(trip instanceof Trip)) this.passage.hide();
    else if (trip.place === trip.from) this.passage.leave(trip.door, trip.floor);
    else this.passage.arrive(mouthFor(end), DOORS[lightAt(trip.door)]!.tint);
    uniforms.uVeil.value = trip.veil;
    this.stepInto(now);
    this.rush(dt);
  }

  /** The camera as it stands now. */
  private captured(stand: Stand): Stand {
    const { position, quaternion, fov } = this.camera;
    stand.position.copy(position);
    stand.turn.copy(quaternion);
    return Object.assign(stand, { fov, ...this.cut });
  }

  private stepInto({ position, turn, fov, shift, lift }: Stand): void {
    const { camera } = this;
    camera.position.copy(position);
    camera.quaternion.copy(turn);
    camera.fov = fov;
    this.offset(shift, lift);
    this.surroundings.seenFrom(position);
    // The lens is on what lies ahead.
    this.target.set(0, 0, -11).applyQuaternion(turn).add(position);
  }

  /** At this speed the picture is drawn out toward the point that the camera flies to. */
  private rush(dt: number): void {
    const { camera, before } = this;
    const { uRush } = this.uniforms;
    const way = this.scratch.copy(camera.position).sub(before);
    const speed = way.length() / dt;
    this.travel = speed;
    if (speed < 1) return void (uRush.value.z = 0);
    way.normalize();
    const ahead = way.dot(camera.getWorldDirection(this.moment));
    const point = way
      .multiplyScalar(Math.sign(ahead) * 30)
      .add(camera.position)
      .project(camera);
    const strength = Math.min(1, speed / RUSH) * smooth(Math.abs(ahead), 0.6, 0.95);
    uRush.value.set(point.x * 0.5 + 0.5, point.y * 0.5 + 0.5, strength * 0.05);
  }

  /** Changes the building while the picture is dark for a moment. */
  private blinkTo(place: PlaceName, dt: number, dark: boolean): void {
    const { uVeil } = this.uniforms;
    if (!this.blink) {
      if (place === this.here || !this.prepared.has(place)) return;
      // During the opening there is not much to see yet, and the page makes its own cuts dark.
      if (dark || this.intro < 2) return this.moveTo(place);
      this.blink = { to: place, seconds: 0 };
    }
    const { blink } = this;
    blink.seconds += dt;
    const t = blink.seconds;
    uVeil.value = t < DIMS ? smooth(t, 0, DIMS) : 1 - smooth(t, DIMS, DIMS * 2.6);
    if (t >= DIMS && this.here !== blink.to) {
      this.moveTo(blink.to);
      this.rig.jump(this.goal());
    }
    if (t >= DIMS * 2.6) this.blink = undefined;
  }

  /** Puts the camera there. The angle is in radians around the system. */
  private stand(
    pose: Pick<Pose, "back" | "fov" | "pan" | "look" | "shift" | "lift">,
    angle: number,
    height: number,
    lean = 0,
  ): void {
    const { target, camera } = this;
    target.set(pose.pan, pose.look, 0);
    camera.position.set(Math.sin(angle) * pose.back, height, Math.cos(angle) * pose.back);
    camera.fov = pose.fov;
    camera.lookAt(target);
    camera.rotateZ(lean);
    this.offset(pose.shift, pose.lift);
    this.surroundings.seenFrom(camera.position);
  }

  /** Moves the picture on the screen, by shares of its size. */
  private offset(shift: number, lift: number): void {
    const { camera, width, height } = this;
    camera.setViewOffset(width, height, -shift * width, lift * height, width, height);
    camera.updateMatrixWorld();
  }

  /** The lights that fall on the words of the page now. */
  get shining(): Shining {
    const { night, camera, width, height } = this;
    // The roof is between them and the words.
    if (this.aloft) return { left: 1, lights: [] };
    return this.shines.read(this.world.def.nodes.length, night, camera, width, height);
  }

  /** The place of a name under its shape. */
  private nameUnder(i: number): Pick<Name, "x" | "y" | "wide" | "tall"> {
    const { wide = 0, tall = 0, above = 0 } = this.options.nameSizes()[i] ?? {};
    const p = this.scratch.copy(this.uniforms.uC.value[i]!);
    p.y -= (this.world.def.nodes[i]!.kind === "queue" ? 0.42 : 0.66) * LABEL_DROP[this.layout];
    p.project(this.camera);
    return {
      x: (p.x * 0.5 + 0.5) * this.width,
      y: (0.5 - p.y * 0.5) * this.height + above,
      wide,
      tall,
    };
  }

  private placeLabels(dt: number): void {
    const { nodes } = this.world.def;
    const { labels, names } = this;
    const sizes = this.options.nameSizes();
    labels.length = names.length = nodes.length;
    nodes.forEach((_, i) => {
      names[i] = Object.assign((names[i] ??= { ...NAMELESS }), this.nameUnder(i));
    });
    if (this.frames % SETTLE_FRAMES === 0) settle(names, this.outlines(), this.width);
    names.forEach(({ x, y, dx, dy }, i) => {
      const label = (labels[i] ??= { x, y, dx, dy });
      const ease = this.options.reducedMotion ? 1 : toward(dt, 7);
      label.dx += (dx - label.dx) * ease;
      label.dy += (dy - label.dy) * ease;
      label.x = x + label.dx;
      label.y = y - (sizes[i]?.above ?? 0) + label.dy;
    });
    // Names wait until the dots have landed, on arrival and when one system turns into another.
    const { uForm, uMix } = this.uniforms;
    const there = !this.trip || this.trip.at === 0 || this.trip.legs[1] > 0.94;
    this.options.onLabels(
      this.labels,
      there && !this.aloft && uForm.value > 0.85 && uMix.value > 0.85,
    );
  }

  private resize(): void {
    this.outgrown = false;
    const { canvas } = this.options;
    const [width, height] = [Math.max(1, canvas.clientWidth), Math.max(1, canvas.clientHeight)];
    this.measure(width, height, this.ratioFor(width, height));
    // The canvas is as tall as the screen without the address bar, the page starts out shorter.
    this.hidden = Math.max(0, this.height - document.documentElement.clientHeight);
    const layout = layoutFor(this.width, this.height);
    if (layout !== this.layout) {
      this.layout = layout;
      // The first one follows once the page can spare the time. See `build`.
      if (!this.architecture.empty) this.architecture.show(this.world.def, layout, false);
    }
  }

  /** Makes every picture this large: pixels of the page, and how many real ones each has. */
  private ratioFor(width: number, height: number): number {
    return ratioFor(this.quality, width, height, devicePixelRatio || 1);
  }

  private measure(width: number, height: number, ratio: number): void {
    const real = (length: number) => Math.max(2, Math.floor(length * ratio));
    this.renderer.setSize(real(width), real(height), false);
    this.fit(width, height, ratio);
  }

  /** Makes everything ready for a picture of this size, except the canvas. */
  private fit(width: number, height: number, ratio: number): void {
    // The new mirror is empty.
    this.mirrored = false;
    this.width = width;
    this.height = height;
    const w = Math.max(2, Math.floor(this.width * ratio));
    const h = Math.max(2, Math.floor(this.height * ratio));
    this.post.resize(w, h, samplesFor(this.quality, ratio));
    this.floor.resize(w, h, this.quality.reflectionScale);
    this.uniforms.uPx.value = h;
    this.uniforms.uBeamSteps.value = this.quality.beamSteps;
    this.camera.aspect = this.width / this.height;
  }

  private point(e: PointerEvent): void {
    // A hand that holds a part of the figure does not blow the rest away.
    if ((e.target as Element).closest?.("#grips")) return this.air.release();
    this.mouse.x = (e.clientX / this.width) * 2 - 1;
    this.mouse.y = 1 - (e.clientY / this.height) * 2;
    this.pointer.set(this.mouse.x, this.mouse.y);
    this.pointing = true;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hit = this.raycaster.ray.intersectPlane(this.plane, this.scratch);
    if (hit) this.air.point(hit.x, hit.y);
    const wet = this.raycaster.ray.intersectPlane(this.ground, this.scratch);
    this.floor.water.touch(wet?.x, wet?.z);
  }

  private rest(): void {
    this.pointing = false;
    this.air.release();
    this.floor.water.touch();
    this.mouse.x = this.mouse.y = 0;
  }
}
