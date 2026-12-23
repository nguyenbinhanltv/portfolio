import * as THREE from "three";
import type { NodeKind } from "../content/types";
import type { World } from "../sim/engine";
import { BULK, newFire } from "./blaze";
import { HALL } from "./shaders";
import { nodeScale, NODE_TURN, type Layout } from "./shapes";
import { stackHeight } from "./stack";
import { JAG, THUNDER } from "./storm";
import { ADDITIVE, list, type Uniforms } from "./uniforms";

/** So many shapes can throw sparks at a time, each with so many arcs in so many pieces. */
const SLOTS = 3;
const ARCS = 11;
const PIECES = 14;
/** The last of them rise from the top toward the oculus, as they do from anything tall below a cloud. */
const RISERS = 4;
/** These leave the glass for the hand of the visitor. */
const HANDED = 4;

/** Below this share of its capacity a service is at ease, and the rain only wets it. */
const EASE = 0.62;
/** What work alone can bring about. Only one that falls behind takes the whole charge. */
const BUSY = 0.5;
/** It builds up over seconds, so there is time to do something, and is gone at once. */
const BUILDS = 0.9;
const LEAVES = 4;
const STRUCK = 30;
/** Seconds after lightning before the air can charge anything again. */
const SPENT = 1.6;
/** Metres from the glass at which the sparks find a hand. */
const REACH = 2.1;

/** What we run stands in the rain. Screens, devices and the systems of others do not. */
const TAKES: ReadonlySet<NodeKind> = new Set<NodeKind>(["service", "store", "queue"]);
const [COS, SIN] = [Math.cos(NODE_TURN), Math.sin(NODE_TURN)];

const smooth = (x: number, from: number, to: number) => {
  const t = THREE.MathUtils.clamp((x - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
};

/** How much charge a shape draws, 0 to 1: `busy` is its load, `behind` how far it has fallen behind. */
export const drawn = (rain: number, busy: number, behind: number): number =>
  smooth(rain, THUNDER * 0.8, 0.85) *
  Math.min(1, BUSY * smooth(busy, EASE, 1) + (1 - BUSY) * smooth(behind, 0, 0.55));

const vertex = /* glsl */ `
${HALL}
${JAG}
uniform vec4 uBody[${SLOTS}], uHalf[${SLOTS}], uHand;
uniform float uPx, uHeld;
varying float vAcross, vLight;
vec3 r3(vec2 key) { return vec3(h1(key), h1(key + 3.7), h1(key + 8.1)) * 2. - 1.; }
// The place on the glass in this direction. A store is a drum, all others are boxes.
vec3 skin(vec3 q, vec4 body) {
  float out_ = body.w > .5 ? max(length(q.xz), abs(q.y)) : max(abs(q.x), max(abs(q.y), abs(q.z)));
  return q / max(out_, 1e-3) * body.xyz;
}
vec3 bent(float t, vec2 key) {
  vec2 a = jag(t * 5., key.x + key.y * 1.3), b = jag(t * 11., key.x + key.y * 2.1 + 4.);
  return vec3(a.x + b.x * .5, a.y + b.y * .5, b.x * .7 - a.y * .6);
}
vec3 way(float t, float kind, vec2 key, vec4 body, vec3 hand) {
  float bow = sin(t * 3.1416);
  if (kind > 1.5) {
    // Toward the hand, from the glass that is nearest to it.
    vec3 from = skin(hand / body.xyz + r3(key) * .8, body), to = hand + r3(key + 5.) * .05;
    return mix(from, to, t) + bent(t, key) * .55 * bow * min(1., length(to - from));
  }
  if (kind > .5) {
    vec3 r = r3(key);
    return skin(vec3(r.x * .92, 1., r.z * .92), body) + vec3(r.z * .5, 1.1, r.x * .5) * t * (.25 + .85 * h1(key + 2.)) + bent(t, key) * .30 * t;
  }
  // Along the glass, never through it.
  vec3 r = r3(key), q = mix(r, r + r3(key + 5.) * .9, t);
  return skin(q, body) * 1.03 + normalize(q) * (.02 + .11 * h1(key + 2.) * bow) + bent(t, key) * .13 * bow;
}
void main() {
  float t = position.x, arc = mod(position.z, ${ARCS}.);
  int k = int(position.z / ${ARCS}.);
  vec4 body = uBody[k];
  bool handed = uHand.w > .02 && abs(float(k) - uHeld) < .5 && arc < ${HANDED}.;
  float kind = handed ? 2. : step(${ARCS - RISERS}. - .5, arc);
  // Each has a clock of its own, so that together they never flash.
  float clock = uT * mix(3.2, 6.5, h1(vec2(arc, float(k) + .5))) + arc * .37, n = floor(clock), life = clock - n;
  vec2 key = vec2(n * .173, arc + float(k) * 13.);
  float on = handed ? step(h1(key + .7), .9) * (.4 + .9 * uHand.w) : step(h1(key + .7), body.w * .85) * (.35 + .65 * body.w);
  // It crawls on in jumps while it fades.
  key.x += floor(life * 3.) * .031;
  vec3 hand = facing(uHand.xyz - body.xyz);
  vec3 p = way(t, kind, key, uHalf[k], hand), ahead = back(way(t + .02, kind, key, uHalf[k], hand) - p);
  p = body.xyz + back(p);
  vec3 eye = cameraPosition - p;
  float pixel = length(eye) / uPx, thin = kind > 1.5 ? 1.2 - .45 * t : kind > .5 ? 1. - t : .85 * sin(min(t, 1. - t) * 3.1416) + .15;
  p += normalize(cross(ahead, eye) + 1e-5) * position.y * max(.042 * thin, pixel * 1.7);
  vAcross = position.y;
  vLight = on * thin * smoothstep(1., .35, life) * smoothstep(0., .04, life);
  gl_Position = on > 0. && p.y > .02 ? projectionMatrix * viewMatrix * vec4(p, 1.) : vec4(2., 2., 2., 1.);
}
`;

const fragment = /* glsl */ `
varying float vAcross, vLight;
void main() {
  float r = abs(vAcross), core = smoothstep(.45, .1, r) * 2.6 + pow(1. - r, 2.) * .55;
  // Alpha above 1 tells the lens to keep it sharp.
  gl_FragColor = vec4(mix(vec3(.34, .44, 1.), vec3(.80, .87, 1.), smoothstep(.6, .1, r)) * core * vLight, core * vLight);
}`;

/** Into the view in which the shapes stand straight, and back. */
const TURNS = /* glsl */ `
vec3 facing(vec3 v) { return vec3(v.x * ${COS.toFixed(4)} - v.z * ${SIN.toFixed(4)}, v.y, v.x * ${SIN.toFixed(4)} + v.z * ${COS.toFixed(4)}); }
vec3 back(vec3 v) { return vec3(v.x * ${COS.toFixed(4)} + v.z * ${SIN.toFixed(4)}, v.y, v.z * ${COS.toFixed(4)} - v.x * ${SIN.toFixed(4)}); }
`;

/**
 * In a downpour, what works at its limit draws a charge: sparks crawl over its glass, the dots on its
 * top stand on end, and arcs reach for the sky, or for the hand of the visitor. So everybody sees where
 * lightning would strike, while the load can still be turned down.
 */
export class Charge {
  readonly mesh: THREE.Mesh;
  readonly fire = newFire();
  /** Which shape each slot stands for, or -1. A shape keeps its slot until it is empty. */
  private readonly slots = list(SLOTS, () => -1);
  private readonly bodies = list(SLOTS, () => new THREE.Vector4());
  private readonly halves = list(SLOTS, () => new THREE.Vector4(1, 1, 1, 0));
  private readonly hand = new THREE.Vector4();
  private readonly held = { value: 0 };
  private readonly plane = new THREE.Plane();
  private readonly middle = new THREE.Vector3();
  private readonly spot = new THREE.Vector3();

  constructor(private readonly uniforms: Uniforms) {
    const position: number[] = [];
    const index: number[] = [];
    for (let arc = 0; arc < SLOTS * ARCS; arc++)
      for (let i = 0; i <= PIECES; i++) {
        const n = position.length / 3;
        position.push(i / PIECES, -1, arc, i / PIECES, 1, arc);
        if (i < PIECES) index.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
      }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
    geometry.setIndex(index);
    this.mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: {
          ...uniforms,
          uBody: { value: this.bodies },
          uHalf: { value: this.halves },
          uHand: { value: this.hand },
          uHeld: this.held,
        },
        vertexShader: TURNS + vertex,
        fragmentShader: fragment,
        side: THREE.DoubleSide,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.mesh.visible = false;
    this.fire.tint.set(0.46, 0.6, 1);
  }

  /** Another system hangs in the hall. */
  clear(): void {
    this.slots.fill(-1);
    this.uniforms.uCharge.value.fill(0);
    this.fire.power = 0;
    this.mesh.visible = false;
  }

  /** `since`: seconds since the last lightning. `ray`: where the visitor points, if anywhere. */
  step(dt: number, { def }: World, layout: Layout, since: number, ray?: THREE.Ray): void {
    const { uCharge, uN, uRain, uForm, uAway, uRise, uCable } = this.uniforms;
    const level = uCharge.value;
    const air = uForm.value * (1 - uAway.value);
    let any = false;
    def.nodes.forEach((n, i) => {
      const { x: busy, y: down, z: behind } = uN.value[i]!;
      const there = TAKES.has(n.kind) && since > SPENT && uRise.value[i] === 1;
      const goal = there
        ? drawn(uRain.value, busy, behind) *
          air *
          Math.max(0, 1 - 4 * down) *
          (1 - uCable.value[i]!)
        : 0;
      const rate = since <= SPENT ? STRUCK : goal > level[i]! ? BUILDS : LEAVES;
      level[i]! += (goal - level[i]!) * (1 - Math.exp(-dt * rate));
      if (goal === 0 && level[i]! < 0.004) level[i] = 0;
      any ||= level[i]! > 0;
    });
    this.mesh.visible = any;
    this.fire.power = 0;
    this.hand.w = 0;
    if (any) this.arrange(def.nodes, layout, ray);
  }

  private arrange(nodes: World["def"]["nodes"], layout: Layout, ray?: THREE.Ray): void {
    const { slots, bodies, halves, hand, middle, fire } = this;
    const { uCharge, uC, uN } = this.uniforms;
    const level = uCharge.value;
    slots.forEach((i, slot) => {
      if (i < 0 || !level[i]) slots[slot] = -1;
    });
    // The strongest that has no slot takes a free one.
    for (let slot = slots.indexOf(-1); slot >= 0; slot = slots.indexOf(-1)) {
      let most = -1;
      level.forEach((v, i) => {
        if (v > (level[most] ?? 0) && !slots.includes(i)) most = i;
      });
      if (most < 0) break;
      slots[slot] = most;
    }
    const scale = nodeScale(layout);
    slots.forEach((i, slot) => {
      const body = bodies[slot]!;
      body.w = 0;
      if (i < 0) return;
      const { kind } = nodes[i]!;
      const [along, tall, through] = BULK[kind];
      const stack = stackHeight(uN.value[i]!.w);
      const { x, y, z } = uC.value[i]!;
      // A stack grows upward from its foot.
      middle.set(x, y + tall * scale * (stack - 1), z);
      body.set(middle.x, middle.y, middle.z, level[i]!);
      const half = halves[slot]!;
      half.set(along * scale, tall * scale * stack, through * scale, Number(kind === "store"));
      if (body.w * body.w * 0.4 > fire.power) {
        fire.power = body.w * body.w * 0.4;
        fire.at.copy(middle);
      }
      if (!ray) return;
      // A little in front of the shape, or its own glass would hide them.
      const ahead = half.x * 1.15;
      this.plane.setFromNormalAndCoplanarPoint(ray.direction, middle);
      this.plane.constant += ahead;
      if (!ray.intersectPlane(this.plane, this.spot)) return;
      const off = Math.sqrt(this.spot.distanceToSquared(middle) - ahead * ahead) - half.x;
      const pull = Math.sqrt(body.w) * (1 - smooth(off, REACH * 0.55, REACH));
      if (pull <= hand.w) return;
      hand.set(this.spot.x, this.spot.y, this.spot.z, pull);
      this.held.value = slot;
    });
  }
}
