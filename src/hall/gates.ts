import * as THREE from "three";
import type { World } from "../sim/engine";
import { newFire } from "./blaze";
import { seededRandom } from "./random";
import type { Layout } from "./shapes";
import { STREAK, streaks } from "./streak";
import { ADDITIVE, list, type Uniforms } from "./uniforms";

/** No system has more connections with a gate. */
export const MOST = 3;
/** Where a gate stands on its connection, and its radius in metres. On phones it keeps clear of names. */
const PLACES: Record<Layout, readonly [number, number]> = {
  wide: [0.52, 0.37],
  tall: [0.7, 0.27],
  side: [0.64, 0.3],
};
/** With this much work turned away a second, two thirds of the sparks fly. */
const HAIL = 1.6;
/** Metres a second squared. Lighter than on Earth, so that the eye can follow a spark down. */
const GRAVITY = 5.2;
/** Seconds between two rings on the water. */
const PATTER = 0.17;
/** Seconds for a gate to come and go. */
const FIT = 0.45;

/** How much of the hail there is, 0 to 1, for this much work turned away a second. */
export const hailOf = (refused: number) => 1 - Math.exp(-refused / HAIL);

const SHARED = /* glsl */ `
uniform vec3 uFrom[${MOST}], uTo[${MOST}];
uniform vec3 uGate[${MOST}]; // x it is there, y how far open, z hail
uniform vec2 uPlace;
uniform float uT, uPx;
// The same arc that the traffic takes.
vec3 arc(vec3 a, vec3 b, float t) { return mix(a, b, t) + vec3(0., .22, .5) * sin(t * 3.1416); }
`;

const irisVertex = /* glsl */ `
attribute float aDoor;
${SHARED}
varying vec2 vP;
varying vec4 vGate; // x it is there, y how far open, z hail, w metres for one pixel
void main() {
  int k = int(aDoor + .5);
  vec3 c = arc(uFrom[k], uTo[k], uPlace.x), way = normalize(uTo[k] - uFrom[k]);
  // Half across the way, half toward the visitor, who would see it from the side otherwise.
  vec3 n = normalize(way + normalize(cameraPosition - c) * 1.25);
  vec3 u = normalize(cross(vec3(0., 1., 0.), n)), v = cross(n, u);
  float size = uPlace.y * mix(1.5, 1., uGate[k].x);
  vP = position.xy * 1.25;
  vec4 mv = viewMatrix * vec4(c + (u * vP.x + v * vP.y) * size, 1.);
  gl_Position = projectionMatrix * mv;
  vGate = vec4(uGate[k], -mv.z / uPx / size);
}`;

const irisFragment = /* glsl */ `
uniform float uT;
varying vec2 vP;
varying vec4 vGate;
float line(float d, float w) { return smoothstep(w + vGate.w * 1.3, w, abs(d)) * min(1., (w + vGate.w) / (vGate.w * 1.3)); }
void main() {
  float r = length(vP), hole = mix(.1, .9, vGate.y), blade = 0., edge = 0.;
  // The blades of an iris: each one a straight edge, laid over the next.
  float turned = uT * .06 + vGate.y * 1.1;
  for (int i = 0; i < 8; i++) {
    float a = turned + float(i) * .7854;
    vec2 d = vec2(cos(a), sin(a));
    float off = dot(vP, d) - hole * .924, along = dot(vP, vec2(-d.y, d.x));
    blade = max(blade, smoothstep(-.02, .02, off) * (.35 + .65 * smoothstep(.9, 0., off)));
    edge = max(edge, line(off, .008) * smoothstep(-hole * .383 - .02, -hole * .383, along));
  }
  float within = smoothstep(1. + vGate.w, 1. - vGate.w, r);
  float ring = line(r - 1., .022) + .35 * line(r - 1.12, .006);
  float ticks = line(r - 1.12, .035) * step(.86, fract(atan(vP.y, vP.x) * 5.7296));
  // Closed it glows like a hot plate, most where the calls hit it.
  vec3 cool = vec3(.55, .78, 1.), hot = mix(vec3(1., .5, .16), vec3(1., .86, .66), exp(-r * 2.6));
  float busy = vGate.z * (.8 + .2 * sin(uT * 31.) * sin(uT * 13.7));
  vec3 tint = mix(cool, hot, clamp(busy * 1.5, 0., 1.));
  float light = ring * (.8 + .7 * busy) + ticks * .7 + within * (edge * (.5 + .9 * busy) + blade * (.07 + .34 * busy));
  gl_FragColor = vec4(tint * light, min(light, 1.)) * vGate.x;
}`;

const sparkVertex = /* glsl */ `
${STREAK}
${SHARED}
attribute vec2 aOwn; // number of the call, and where in its life it begins
const float COMES = .32, LIFE = 2.9;
vec3 start, speed, a, b;
vec3 way(float t) {
  if (t < COMES) return arc(a, b, uPlace.x * max(t, 0.) / COMES);
  t -= COMES;
  vec3 p = start + speed * t - vec3(0., ${(GRAVITY / 2).toFixed(2)} * t * t, 0.);
  return vec3(p.x, max(p.y, .03), p.z);
}
void main() {
  float i = aOwn.x, rounds = uT / LIFE + aOwn.y, n = i + 61. * floor(rounds), t = fract(rounds) * LIFE;
  int k = int(mod(i, ${MOST}.));
  a = uFrom[k];
  b = uTo[k];
  vec3 c = arc(a, b, uPlace.x), back = normalize(a - b);
  start = c + (vec3(h(n + 1.3), h(n + 2.9), h(n + 4.1)) - .5) * .34;
  // Thrown back the way it came, up, and a little toward the visitor.
  speed = back * mix(.2, 2.1, h(n + 5.3)) + vec3((h(n + 6.1) - .5) * 1.5, mix(.3, 2.9, h(n + 7.7) * h(n + 7.7)), mix(-.7, 1.7, h(n + 8.9)));
  float tail = position.x, at = t - tail * mix(.09, .16, h(n + 3.7));
  vec3 p = way(at), ahead = way(at + .012) - way(at - .012);
  float falls = max(t - COMES, 0.), away;
  float lands = (speed.y + sqrt(speed.y * speed.y + ${(GRAVITY * 2).toFixed(1)} * (start.y - .03))) / ${GRAVITY.toFixed(1)};
  float on = band(p, ahead, .016 * (1. - .7 * tail), uPx, away);
  on *= step(h(i + 9.7), uGate[k].z) * uGate[k].x * smoothstep(0., .1, at) * smoothstep(lands + .12, lands - .02, falls);
  float young = exp(-falls * 1.5), head = pow(1. - tail, 1.8);
  // White as it is thrown back, then it cools down.
  vec3 tint = t < COMES ? vec3(.6, .82, 1.) : mix(vec3(1., .2, .05), vec3(1., .8, .5), young);
  vC = vec4(tint, 1.) * on * head * (t < COMES ? .9 : 1.7 + 2.8 * young);
}`;

/** The gates of a rate limit: an iris for every way in, and what bounces off it. */
export class Gates {
  readonly iris: THREE.Mesh;
  readonly sparks: THREE.Mesh;
  private readonly from = list(MOST, () => new THREE.Vector3());
  private readonly to = list(MOST, () => new THREE.Vector3());
  private readonly state = list(MOST, () => new THREE.Vector3(0, 1, 0));
  private readonly place = new THREE.Vector2();
  private readonly random = seededRandom(29);
  private sincePatter = 0;
  /** The light that the sparks throw. */
  readonly fire = newFire();

  constructor(
    private readonly uniforms: Uniforms,
    count: number,
    private readonly still: boolean,
  ) {
    const shared = {
      uFrom: { value: this.from },
      uTo: { value: this.to },
      uGate: { value: this.state },
      uPlace: { value: this.place },
      uT: uniforms.uT,
      uPx: uniforms.uPx,
    };
    const random = seededRandom(53);
    const own = Float32Array.from({ length: count * 2 }, (_, i) => (i % 2 ? random() : i / 2));
    this.sparks = streaks(count, new THREE.InstancedBufferAttribute(own, 2), sparkVertex, shared);

    const plate = new THREE.InstancedBufferGeometry();
    const corners = [-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0];
    plate.setAttribute("position", new THREE.Float32BufferAttribute(corners, 3));
    plate.setIndex([0, 1, 2, 1, 3, 2]);
    const doors = Float32Array.from({ length: MOST }, (_, i) => i);
    plate.setAttribute("aDoor", new THREE.InstancedBufferAttribute(doors, 1));
    plate.instanceCount = MOST;
    this.iris = new THREE.Mesh(
      plate,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: shared,
        vertexShader: irisVertex,
        fragmentShader: irisFragment,
        side: THREE.DoubleSide,
      }),
    );
    this.iris.frustumCulled = false;
    this.iris.renderOrder = 2;
    this.iris.visible = false;
  }

  /** Another system hangs in the hall. */
  clear(): void {
    for (const s of this.state) s.set(0, 1, 0);
  }

  /** `patter` gets the places where sparks hit the water. */
  step(dt: number, world: World, layout: Layout, patter: (x: number, z: number) => void): void {
    const { state, from, to, uniforms, still } = this;
    const { uMix, uForm, uAway, uLit, uC } = uniforms;
    const { def, doors, refused, share } = world;
    const there = uMix.value > 0.85 && uForm.value > 0.85 ? Math.max(0, 1 - uAway.value * 4) : 0;
    const ease = (rate: number) => (still ? 1 : 1 - Math.exp(-dt * rate));
    this.place.fromArray(PLACES[layout]);
    let k = 0;
    let most = 0;
    let hail = 0;
    let all = 0;
    const { fire } = this;
    const place = PLACES[layout][0];
    fire.at.setScalar(0);
    def.links.forEach((link, i) => {
      if (!doors[i] || k === MOST) return;
      const [a, b] = [link.from, link.to].map((id) => def.nodes.findIndex((n) => n.id === id));
      from[k]!.copy(uC.value[a!]!);
      to[k]!.copy(uC.value[b!]!);
      const s = state[k]!;
      const lit = Math.min(1, uLit.value[a!]!, uLit.value[b!]!);
      const goal = share === undefined ? 0 : there * lit;
      s.x += still ? goal - s.x : THREE.MathUtils.clamp(goal - s.x, -dt / FIT, dt / FIT);
      s.y += ((share ?? 1) - s.y) * ease(5);
      s.z += (hailOf(refused[i]!) - s.z) * ease(6);
      const own = s.z * s.x;
      if (own > hail) [hail, most] = [own, k];
      // Between two gates, closer to the one with more sparks.
      all += own;
      fire.at.addScaledVector(from[k]!, own * (1 - place)).addScaledVector(to[k]!, own * place);
      k++;
    });
    for (; k < MOST; k++) state[k]!.set(0, 1, 0);
    if (all > 0) fire.at.divideScalar(all);
    fire.power = hail;
    this.iris.visible = state.some((s) => s.x > 0.01);
    this.sparks.visible = !still && hail > 0.01;

    this.sincePatter += dt;
    if (!this.sparks.visible || this.sincePatter < PATTER) return;
    this.sincePatter = 0;
    if (this.random() > hail * 1.5) return;
    // Thrown back about as far as the sparks are.
    const [a, b] = [from[most]!, to[most]!];
    const back = (Math.sign(a.x - b.x) || 1) * this.random() * 2.6;
    patter(
      (a.x + b.x) / 2 + back + this.random() - 0.5,
      (a.z + b.z) / 2 + this.random() * 3.2 - 0.6,
    );
  }
}
