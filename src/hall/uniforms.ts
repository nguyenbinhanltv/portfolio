import * as THREE from "three";
import { atRest } from "./forms/loop";
import { LIES, START } from "./forms/stops";
import { allParts } from "./forms/motion";
import { DOORS, IDLE } from "./doors";
import { LAMPS } from "./lamps";
import { MAX_LINKS, MAX_NODES } from "./shaders";
import { SHOCKS } from "./shock";

export type Uniforms = ReturnType<typeof createUniforms>;

export const list = <T>(n: number, make: (i: number) => T): T[] =>
  Array.from({ length: n }, (_, i) => make(i));

/** One set of uniform objects, shared by reference between every material in the hall. */
export function createUniforms() {
  return {
    uT: { value: 0 },
    /** Radius reached by the wireframe, then by the solid surfaces, during the power-on. */
    uLines: { value: 0 },
    uWave: { value: 0 },
    uPulse: { value: 99 },
    /** Sky, moon or sun, lamps, and the glow of the system. Colour times strength, changed live. */
    uCool: { value: new THREE.Vector3() },
    uBeam: { value: new THREE.Vector3() },
    uWarm: { value: new THREE.Vector3() },
    uHolo: { value: 0 },
    uGlow: { value: new THREE.Vector3(0.75, 0.88, 1) },
    uLightScale: { value: new THREE.Vector3(1, 1, 1) },
    /** 1 while the visitor is in the shaft under the basin, and the height of the eyes there. */
    uWell: { value: 0 },
    uAt: { value: 2 },
    /** What shines up out of the oculus, and how much of that light in the air counts for the visitor. */
    uUp: { value: new THREE.Vector3() },
    uOver: { value: 0 },
    /** Seconds since the drop of the opening was let go. See fall.ts. */
    uDrop: { value: 0 },
    /** How dark the sky over the oculus is: 1 shows all stars, 0 none. */
    uNight: { value: 1 },
    uBeamSteps: { value: 10 },
    /** How restless the water in the basin is, 0 to 1. The light it throws on the walls follows. */
    uStir: { value: 0 },
    /** How hard it rains through the oculus, 0 to 1. */
    uRain: { value: 0 },
    /** How wet the shapes are from it, 0 to 1. They dry long after the last drop. */
    uSoaked: { value: 0 },
    /** 1 while time stands still, 0 while it runs as usual. */
    uStill: { value: 0 },
    /** Lightning: how bright it is now, where it struck, and a number that shapes its way. */
    uFlash: { value: 0 },
    uStrike: { value: new THREE.Vector4() },
    /** The rings of the last falls: where they began, seconds since the shape hit the water, strength. */
    uShock: { value: list(SHOCKS, () => new THREE.Vector4(0, 0, 0, 0)) },
    /** For each of them, one bit for every shape that lay on the water before. */
    uLying: { value: list(SHOCKS, () => 0) },
    /** A hot light in the middle of trouble: where, how strong, and its colour. */
    uBlaze: { value: new THREE.Vector4(0, 0, 0, 0) },
    uBlazeTint: { value: new THREE.Vector3(1, 0.58, 0.24) },
    /** The torch of the visitor in a dark hall: which way it points, how bright it is, and where it is. */
    uTorch: { value: new THREE.Vector4(0, 0, -1, 0) },
    uTorchAt: { value: new THREE.Vector3() },
    /** Where the hall is only a drawing, because somebody holds it there: a place, and a radius. */
    uPlan: { value: new THREE.Vector4(0, 0, 0, 0) },
    /**
     * What stands in its way, first come first: the middle of each shape, turned so that they stand
     * straight, and 1 / half its size. Then how many there are.
     */
    uMid: { value: list(MAX_NODES, () => new THREE.Vector3()) },
    uStand: { value: 0 },
    uBulk: { value: list(MAX_NODES, () => new THREE.Vector3()) },
    uN: { value: list(MAX_NODES, () => new THREE.Vector4()) },
    uC: { value: list(MAX_NODES, () => new THREE.Vector3()) },
    /** On the way back from an outage: 0 lies on the water, 1 hangs in its place. */
    uRise: { value: list(MAX_NODES, () => 1) },
    /**
     * The outline that keeps the place of a fallen shape: how much is seen, the share mended, storeys.
     * Below 0 it is only for the one instance that is lost.
     */
    uKept: { value: list(MAX_NODES, () => new THREE.Vector3(0, 0, 1)) },
    /** 1: what lies on the water turns as one slow spiral. See whirl.ts. */
    uWhirl: { value: 0 },
    /**
     * The pulse that runs through the system: seconds since it started, its strength, and seconds until
     * the next one. Only one comes after an outage, and then that is 0. See heart.ts and pulse.ts.
     */
    uBeat: { value: new THREE.Vector3() },
    /**
     * For each shape: seconds until it is there, how much of it goes on, seconds that it is held up
     * (below 0 if it comes from the side of the service), and how weak this place is.
     */
    uReach: { value: list(MAX_NODES, () => new THREE.Vector4(0, 1, 0, 0)) },
    /** Seconds until it leaves both ends of each connection, and how strong it is on the way. */
    uEnds: { value: list(MAX_LINKS, () => new THREE.Vector3(99, 99, 0)) },
    /** For each connection: work a second, 1 if nobody waits for it, and how much light it gets. */
    uF: { value: list(MAX_LINKS, () => new THREE.Vector3(0, 0, 1)) },
    /**
     * The water shows the system without its queue: how clearly, how far it has risen over the floor
     * around the basin, and how red that other hall is.
     */
    uOther: { value: new THREE.Vector3() },
    /** The share of a fallen shape that a hand has put back into its outline. */
    uMend: { value: list(MAX_NODES, () => 0) },
    /**
     * A standby beside the first copy: how far it stands from there along x and y, how much of the
     * first still lies on the floor, and how far it has moved into its place.
     */
    uAside: { value: list(MAX_NODES, () => new THREE.Vector4()) },
    /**
     * The copy that a standby has made so far: where it hangs beside the store along x and y, how much
     * of it can be seen, and the share that is still missing.
     */
    uCopy: { value: list(MAX_NODES, () => new THREE.Vector4()) },
    /** For a standby at work: the share it lacked when it took over, and how much of that is back. */
    uLost: { value: list(MAX_NODES, () => new THREE.Vector2()) },
    /** 1 for a queue that is left out: it hangs as a bare cable between these two places. */
    uCable: { value: list(MAX_NODES, () => 0) },
    uBefore: { value: list(MAX_NODES, () => new THREE.Vector3()) },
    uAfter: { value: list(MAX_NODES, () => new THREE.Vector3()) },
    /** The breaker on that cable, 0 to 1 each: it is there, open, a spark jumps over, a store answers. */
    uBreak: { value: list(MAX_NODES, () => new THREE.Vector4()) },
    /** Callers that back off: whether their rings hang on the cable, and which of them is running out. */
    uPause: { value: list(MAX_NODES, () => new THREE.Vector2(0, -1)) },
    /** The lens close to a service, see iris.ts: the distance in focus, and how wide it is open. */
    uIris: { value: new THREE.Vector2(12, 0) },
    /** The store that has too much to do, and how close it is to giving way, 0 to 1. */
    uSear: { value: new THREE.Vector2(-1, 0) },
    /** How strongly each shape is charged before lightning, 0 to 1. See charge.ts. */
    uCharge: { value: list(MAX_NODES, () => 0) },
    /** Height of each shape in metres, for the level inside it. Zero for shapes without one. */
    uTall: { value: list(MAX_NODES, () => 0) },
    /** 1 for nodes in the light, 0 for those the page is not talking about. */
    uLit: { value: list(MAX_NODES, () => 1) },
    /** The instance that has the followed request, as 9 times its node plus its number, and how bright. */
    uGuest: { value: new THREE.Vector2(-9, 0) },
    /**
     * The instance that a stack has lost: its place, how far it has fallen, how far a new one has climbed
     * back, and how many of its calls have turned to the others. See gap.ts.
     */
    uGone: { value: list(MAX_NODES, () => new THREE.Vector4(-1, 0, 0, 0)) },
    /** 1 for a shape that somebody looks into, so its glass is open. */
    uOpen: { value: list(MAX_NODES, () => 0) },
    /** The lamps around the wall: brightness and heat. */
    /** How many lamps have power, from the left. Racks and the ring follow it. */
    uMains: { value: LAMPS },
    uLamps: { value: list(LAMPS, () => new THREE.Vector2(1, 0)) },
    /** How bright the light behind each door is. 1 is normal. See doors.ts. */
    uDoors: { value: DOORS.map((): number => IDLE) },
    /** 1 where the floor is made of boards. */
    uBoards: { value: 0 },
    /** The drawers of the workshop: how far they are out, which ones, and the share of them. */
    uPull: { value: new THREE.Vector3() },
    /** Its plinths: how many there are, the one whose project is in the middle, and how much of it. */
    uStands: { value: new THREE.Vector3(0, -1, 0) },
    /** The fire in its kiln. */
    uKiln: { value: 0.62 },
    /** How bright the lamps in the shaft under the basin are. See shaft.ts. */
    uDeep: { value: 0 },
    /** 1 where leaves hang close to the lens. Phones have no picture to spare for that. */
    uNear: { value: 0 },
    /** How many files on the shelves stand for a waiting job. In the dispatch room: how many shops are busy. */
    uFiled: { value: 0 },
    /** For what moves in the rooms: how busy it is there, 0 to 1, and for how many seconds it has run. */
    uCrowd: { value: 0 },
    uRan: { value: 0 },
    /** 0 while the services that it runs on are down. */
    uAlive: { value: 1 },
    /** The colour of the lamps in this building, as a share of those in the hall. */
    uLampTint: { value: new THREE.Vector3(1, 1, 1) },
    /** See `Room` in buildings.ts. */
    uRippled: { value: 1 },
    uSharp: { value: new THREE.Vector2(3, 13) },
    /** Between two buildings: how dark the picture is, where the camera flies to, and how fast. */
    uVeil: { value: 0 },
    uRush: { value: new THREE.Vector3(0.5, 0.5, 0) },
    /** 0: the system stands. 1: it has come apart into dust. */
    uAway: { value: 0 },
    /** A hand in the light: how much it counts for each shape, and the line of sight. See shade.ts. */
    uShade: { value: list(MAX_NODES, () => 0) },
    uHandAt: { value: new THREE.Vector3() },
    uHandWay: { value: new THREE.Vector3(0, 0, -1) },
    /** 1: the dust stands as the form of a project. Only counts where uAway does. */
    uShown: { value: 0 },
    /** Two places for forms: what each does, its glowing part, and the way from one to the other. */
    uMotion: { value: new THREE.Vector2() },
    uEmber: { value: new THREE.Vector2(-1, -1) },
    /** What the visitor turned, for each of the two places. */
    uKnob: { value: new THREE.Vector2() },
    /** How the walking person moves, as what is added to a walk. The last one is the pace. */
    uGait: { value: new Float32Array(16) },
    /** Two poses that a visitor made for that person, see forms/pose.ts. */
    uPose: { value: new Float32Array(21) },
    /** The whip of another form, and what it does to the robot, see forms/motion.ts. */
    uLash: { value: Float32Array.from([...atRest(), 0, 0, 9, 0, 0, 0, 0, 0]) },
    /** A version of a game on its way through four checks, see SHIP_GLSL in forms/motion.ts. */
    uShip: { value: Float32Array.from([START, LIES, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1]) },
    /** Which memories of another form a visitor has burned: the colour, the reflection, a blade, a friend. */
    uBurnt: { value: new THREE.Vector4(0, 0, 0, 0) },
    /** Where on the screen the first of them hangs. */
    uBurntAt: { value: new THREE.Vector2(0.5, 0.5) },
    uSwap: { value: 0 },
    /** 1 for the parts of a form in the light, 0 for the dark, and a little more for a part being explained. */
    uParts: { value: allParts() },
    /** The same for the tower of About. */
    uTower: { value: 0 },
    uCount: { value: 1 },
    uMix: { value: 1 },
    uForm: { value: 0 },
    /** Drawing buffer height, to size points in metres. */
    uPx: { value: 1 },
  };
}

/** Light adds up, so draw order does not matter. */
export const ADDITIVE = {
  transparent: true,
  depthWrite: false,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendEquation: THREE.AddEquation,
} as const;
