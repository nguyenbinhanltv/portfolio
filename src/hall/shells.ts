import * as THREE from "three";
import type { NodeKind, SystemDef } from "../content/types";
import { awaited } from "./awaited";
import { FROST, ICE } from "./frost";
import { INSIDE, OWN } from "./inside";
import { IRIS } from "./iris";
import { HALL, MAX_NODES, RISING, WORKING } from "./shaders";
import { SHADE_GLSL } from "./shade";
import { type Layout, nodeScale, NODE_TURN, placeNode } from "./shapes";
import { STACK } from "./stack";
import type { Uniforms } from "./uniforms";

/** A flat patch knows how far each point is from its border, so the shader can draw a crisp edge. */
interface Part {
  geometry: THREE.BufferGeometry;
  /** Edge distance needs these: place on the patch, then half its size. */
  patch(p: THREE.Vector3, n: THREE.Vector3): [number, number, number, number];
  /** How full the shape is at this point when the level reaches it, 0 to 1. */
  level(p: THREE.Vector3): number;
  offset?: number;
  /** Half its size in metres, for shapes that can be looked into. */
  half: [x: number, y: number, z: number];
}

/** What stands inside, see INSIDE. */
const CONTENT: Partial<Record<NodeKind, number>> = { service: 0, store: 1, queue: 2 };
const NO_EDGE = 9;

function box(w: number, h: number, d: number, offset = 0): Part {
  return {
    geometry: new THREE.BoxGeometry(w, h, d),
    patch: (p, n) =>
      Math.abs(n.x) > 0.5
        ? [p.z, p.y, d / 2, h / 2]
        : Math.abs(n.y) > 0.5
          ? [p.x, p.z, w / 2, d / 2]
          : [p.x, p.y, w / 2, h / 2],
    level: (p) => p.y / h + 0.5,
    offset,
    half: [w / 2, h / 2, d / 2],
  };
}

function cylinder(radius: number, length: number, lying = false): Part {
  return {
    geometry: new THREE.CylinderGeometry(radius, radius, length, 48),
    patch: (p, n) =>
      Math.abs(n.y) > 0.5
        ? [Math.hypot(p.x, p.z), 0, radius, NO_EDGE]
        : [0, p.y, NO_EDGE, length / 2],
    // Lying down turns -x into up.
    level: (p) => (lying ? -p.x / (2 * radius) : p.y / length) + 0.5,
    half: lying ? [length / 2, radius, radius] : [radius, length / 2, radius],
  };
}

/** Slightly smaller than the dots around them. External services have no shell: we cannot see in. */
const PARTS: Record<NodeKind, () => Part[]> = {
  service: () => [box(0.9, 0.9, 0.9)],
  store: () => [cylinder(0.485, 0.9)],
  queue: () => [cylinder(0.255, 1.5, true)],
  client: () => [box(0.79, 1.04, 0.03)],
  device: () => [-0.36, 0, 0.36].map((x) => box(0.25, 0.98, 0.26, x)),
  external: () => [],
};

const vertex = /* glsl */ `
${HALL}
${RISING}
${STACK}
${FROST}
uniform vec2 uCold[${MAX_NODES}];
attribute float aOwner, aLevel, aInstance;
attribute vec4 aPatch, aBody;
uniform vec3 uC[${MAX_NODES}];
uniform vec4 uAside[${MAX_NODES}], uCopy[${MAX_NODES}], uGone[${MAX_NODES}];
uniform float uMix, uForm, uAway, uLit[${MAX_NODES}], uTall[${MAX_NODES}], uCable[${MAX_NODES}], uOpen[${MAX_NODES}], uCharge[${MAX_NODES}];
varying vec3 vP, vN, vAt, vEye;
varying vec4 vPatch, vState, vBody;
varying float vLevel, vShow, vOpen, vId, vKept, vCharge, vCold;
${OWN}
void main() {
  int k = int(aOwner + .5);
  vec4 s = uN[k];
  // One body for every instance. A new one gets its glass when its dots have settled.
  vec2 place = storey(aInstance, s.w);
  float later = aInstance - floor(s.w);
  float there = later < 0. ? 1. : later < 1. ? smoothstep(.8, 1., fract(s.w)) : 0.;
  there *= smoothstep(.25, 0., uCable[k]);
  if (aInstance == uGone[k].x) there *= smoothstep(.3, 0., uGone[k].y);
  vP = uC[k] + vec3(position.x, place.x * uTall[k] + position.y * place.y, position.z);
  vP.y -= sunk(k, uC[k].y, uTall[k]);
  vN = normal;
  // The same place and the eye, seen from the middle of this instance.
  vAt = own(vec3(position.x, position.y * place.y, position.z));
  vEye = own(cameraPosition - uC[k] - vec3(0., place.x * uTall[k] - sunk(k, uC[k].y, uTall[k]), 0.));
  vBody = aBody * vec4(1., place.y, 1., 1.);
  vOpen = aBody.w < 0. ? 0. : uOpen[k];
  vId = aOwner * 9. + aInstance;
  vPatch = aPatch * vec4(1., abs(normal.y) < .5 ? place.y : 1., 1., abs(normal.y) < .5 ? place.y : 1.);
  // The number of instances is only needed above, so the light travels in its place.
  vState = vec4(s.xyz, max(uLit[k], max(s.y, s.z)));
  vLevel = aLevel;
  vCharge = uCharge[k];
  vCold = uCold[k].x + uCold[k].y > 0. ? coldOf(uCold[k], aInstance) : 0.;
  // A standby that took over too early lacks what was written last.
  vKept = 1. - uAside[k].w * uCopy[k].w;
  // Only around a finished shape: not while dots fly in, change system or fall.
  vShow = there * smoothstep(.8, 1., uForm) * smoothstep(.8, 1., uMix) * (1. - smoothstep(0., .3, s.y)) * smoothstep(.2, 0., uAway);
  gl_Position = there > 0. ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(2., 2., 2., 1.);
}`;

const fragment = /* glsl */ `
${HALL}
${IRIS}
${WORKING}
${INSIDE}
${SHADE_GLSL}
${ICE}
uniform float uPx, uSoaked;
uniform vec3 uC[${MAX_NODES}];
uniform vec2 uSear, uGuest;
varying vec3 vP, vN, vAt, vEye;
varying vec4 vPatch, vState, vBody;
varying float vLevel, vShow, vOpen, vId, vKept, vCharge, vCold;

// Cracks in the glass: x how close the next one is, y the number of the piece.
vec2 cracks(vec2 p) {
  vec2 cell = floor(p), f = p - cell;
  float first = 9., second = 9., piece = 0.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = vec2(float(i), float(j)), c = cell + o;
    float n = h1(c), d = length(o + vec2(n, h1(c + 17.3)) - f);
    if (d < first) { second = first; first = d; piece = n; } else second = min(second, d);
  }
  return vec2(second - first, piece);
}

// Rain on the glass: x how much light a drop or a trail throws back here, y how much it hides behind it.
// u runs around the shape and y up, both in metres. It runs on from one instance to the next.
vec2 runs(float u, float y, float seed) {
  float fine = max(fwidth(u), .0005);
  vec2 all = vec2(0.);
  // Two sets of trails, one wide and slow, one narrow and quick.
  for (float j = 0.; j < 2.; j++) {
    float wide = mix(.125, .078, j), lane = u / wide + j * .37 + seed * 3.1, id = floor(lane);
    vec2 r = vec2(h1(vec2(id, seed + j * 5.)), h1(vec2(id + 9.7, seed + j)));
    if (r.x > uSoaked * .75) continue;
    // It sticks, and runs on when more water has come.
    float t = uT * mix(.16, .30, r.y) + r.x * 13.;
    t += .11 * sin(t * 9.) + .05 * sin(t * 23.);
    float head = 1.3 - fract(t) * 3.2, off = y - head;
    float x = (fract(lane) - .5) * wide + .012 * sin(y * 13. + r.x * 40.) + .006 * sin(y * 31. + r.y * 9.);
    float body = mix(.011, .008, j), soft = fine * .9;
    // Behind it the water breaks up into beads.
    float beads = ns(vec2(y * 34., id * 7. + j)), late = smoothstep(.1, 1.2, off);
    float trail = step(0., off) * exp(-off * 1.5) * mix(.7, smoothstep(.35, .8, beads) * 1.1, late);
    body *= 1. - .35 * late * (1. - beads);
    float bead = smoothstep(mix(.0165, .012, j) + soft, mix(.0055, .004, j), length(vec2(x, off * (off > 0. ? .45 : 1.))));
    float strand = smoothstep(body * .8 + soft, body * .1, abs(x)) * trail;
    // Bright on the side toward the oculus, dark on the other.
    float turn = clamp(.55 + x / body * .6, 0., 1.) * body / (body + soft);
    all += vec2(bead * (.5 + turn) * 1.5 + strand * turn, max(bead, strand));
  }
  // Drops that stay where they are, few large ones and many small ones. A trail takes them along.
  for (float j = 0.; j < 2.; j++) {
    float grid = mix(.082, .037, j);
    vec2 g = vec2(u, y + j * .017) / grid + seed * 5.3, cell = floor(g);
    float n = h1(cell + j * 31.), size = h1(cell * 1.7 + 7.7);
    if (n > .42 * uSoaked) continue;
    float wide = mix(.07, .24, size * size);
    vec2 q = (fract(g) - .5 - (vec2(h1(cell + 3.1), h1(cell + 41.3)) - .5) * (1. - 2. * wide)) / wide;
    // Heavier below than above.
    q.y *= q.y > 0. ? .78 : 1.;
    float r = length(q), soft = fine / (grid * wide), seen = (1. - all.y) * smoothstep(1.6, .5, soft);
    float inside = smoothstep(1. + soft, 1. - soft, r);
    all += seen * inside * vec2(.16 * r * r * step(q.y, .1) + .9 * smoothstep(.5, .1, length(q - vec2(-.3, .38))), .5);
  }
  return all;
}

// What a mirror at p sees overhead: the oculus and the two rings of the lamp rig.
vec3 overhead(vec3 p, vec3 r) {
  if (r.y < .02) return vec3(0.);
  float sky = smoothstep(OCULUS_R, OCULUS_R - 1.5, length(p.xz + r.xz * (OCULUS.y - p.y) / r.y - OCULUS.xz));
  float ring = length(p.xz + r.xz * (7.6 - p.y) / r.y);
  float lit = smoothstep(.12, 0., abs(ring - 3.6) - .22) + smoothstep(.1, 0., abs(ring - 1.87) - .1);
  return uCool * sky * .30 + uGlow * uHolo * lit * 1.5;
}
void main() {
  // The mirror in the floor would show what is still under water.
  if (vShow < .01 || vP.y < 0.) discard;
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP);
  float side = dot(n, v), front = step(0., side);
  n *= sign(side);
  float fresnel = .05 + .95 * pow(1. - abs(side), 4.);

  vec3 skin = mix(vec3(.62, .78, 1.), vec3(1., .55, .16), vState.z);
  vec3 fill = mix(working(vState.x), skin, vState.z);
  vec3 r = reflect(-v, n);
  // Lamps stand along the wall, so level reflections run warm.
  vec3 c = (overhead(vP, r) + uWarm * pow(1. - abs(r.y), 12.) * .12 + uCool * .03) * fresnel;

  float inside = min(vPatch.z - abs(vPatch.x), vPatch.w - abs(vPatch.y));
  // Out of focus, its lines get wider and fainter.
  float disc = spread(gl_FragCoord.w > 0. ? 1. / gl_FragCoord.w : 1.), line0 = max(fwidth(inside) * 1.5, .010);
  float faint = line0 / (line0 + disc);
  float edge = (1. - smoothstep(0., line0 + disc, inside)) * faint;
  c += skin * edge * mix(.12, .75, front);

  // Before lightning a cold fire runs along its edges.
  if (vCharge > .004) c += vec3(.36, .50, 1.) * edge * vCharge * (.35 + 3. * pow(ns(vAt.xz * 4. + vec2(vAt.y * 5., uT * 5.)), 3.)) * mix(.3, 1., front);

  // The glass fills up with the share of capacity in use.
  float full = clamp(vState.x, 0., 1.);
  float depth = clamp(full - vLevel, 0., 1.);
  float body = step(vLevel, full) * mix(.20, .05, smoothstep(0., .8, depth));
  // Opened, the level gives way to the jobs themselves.
  body *= 1. - .8 * vOpen;
  // A store keeps its level, the jobs of a service are spread over all of it.
  float line = .45 * (vBody.w > .5 && vBody.w < 1.5 ? 1. : 1. - vOpen);
  c += fill * (body + smoothstep(.018 + disc, 0., abs(vLevel - full)) * line * step(.01, full) * faint) * mix(.4, 1., front);

  // A new instance is still under ice. It hides the level behind it, and catches the light of the hall.
  float iced = 0.;
  if (vCold > .004) {
    vec2 rime = ice(vPatch.xy + vec2(n.x * 3.1 + n.z * 7.7, vId * 1.7), max(inside, 0.), vCold);
    iced = rime.x * mix(.35, 1., front);
    c = mix(c, (uCool * .8 + uGlow * uHolo * .30 + vec3(.03, .04, .06)) * (.09 + 1.1 * rime.y), iced * .9);
  }

  // The followed request is in one of the instances. That one lights up, and the others step back.
  if (uGuest.y > .004 && floor(vId / 9.) == floor(uGuest.x / 9.)) {
    float mine = step(abs(vId - uGuest.x), .5) * uGuest.y;
    c = c * mix(1., .45, uGuest.y - mine) + (skin * edge * .9 + fill * mix(.10, .02, smoothstep(0., .22, inside))) * mine * mix(.4, 1., front) * (1. - .6 * iced);
  }

  // It cannot bear what it has to do. The glass cracks piece by piece, and the heat shines through.
  if (uSear.y > .01 && abs(floor(vId / 9.) - uSear.x) < .5) {
    float sear = uSear.y;
    vec2 at = abs(n.y) > .7 ? vAt.xz * 6. : vec2(atan(vAt.z, vAt.x) * 2.6, vAt.y * 5.5);
    vec2 crack = cracks(at + 3.);
    float broken = smoothstep(0., .25, sear * 1.25 - crack.y);
    float wide = mix(.02, .10, sear * sear), soft = fwidth(at.y) * 1.2 + .01;
    float slit = smoothstep(wide + soft, wide, crack.x) * broken, glow = exp(-crack.x * 7.) * broken;
    vec3 heat = mix(vec3(1., .20, .03), vec3(1., .47, .17), sear);
    // Between them it chars, so that they stand out.
    c *= 1. - .75 * sear;
    c += heat * (slit * (1.2 + 4.5 * sear) + glow * .45 * sear + .05 * sear * sear) * mix(.45, 1., front);
  }

  int k = int((vId + .1) / 9.);
  float film = 0.;
  if (uSoaked > .01) {
    if (abs(n.y) > .9 && vBody.w < 1.5) {
      // The top is a puddle.
      c += overhead(vP, r) * uSoaked * .35 * front;
    } else {
      // The ends of a lying tank are flat, and as wide as it is deep.
      float u = vBody.w > 1.5 ? (vPatch.w > 5. ? vAt.z : vAt.x) : vBody.w > .5 ? atan(vAt.z, vAt.x) * vBody.x : vPatch.x + n.x * 3.1 + n.z * 7.7;
      vec2 water = runs(u, vP.y - uC[k].y, floor(vId / 9.));
      film = water.y * uSoaked * front;
      c += (uCool * 1.1 + uGlow * uHolo * .55 + skin * .10) * water.x * uSoaked * mix(.25, 1., front);
    }
  }
  c *= 1. - .85 * shaded(k, uC[k], vP);
  // Above what it has there is only empty glass.
  float empty = vKept < .98 ? smoothstep(-.03, .03, vLevel - vKept) : 0.;
  c *= mix(.14, 1., vState.w) * (1. - .82 * empty);
  // Smoked glass: it darkens what stands behind, so the shape reads as one body.
  float solid = mix(.25, .5, front) * (1. - .7 * empty);
  solid = mix(solid, .8, film * .6);
  solid = mix(solid, .9, iced * .7);
  if (vOpen > .01 && front > .5) {
    vec3 sight = vAt - vEye;
    float away = length(sight);
    // At 40 degrees a pixel is this wide, in metres.
    vec4 jobs = insides(vAt, sight / away, vBody.xyz, vBody.w, vState, vId, fill, away * .73 / uPx);
    c += jobs.rgb * vOpen;
    solid = mix(solid, max(.9, jobs.a), vOpen);
  }
  gl_FragColor = vec4(c, solid) * vShow;
}`;

/** A smoked glass body inside every cloud of dots, with a level that shows how busy it is. */
export class Shells {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;

  constructor(uniforms: Uniforms) {
    this.mesh = new THREE.Mesh(
      awaited("position", "normal"),
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        // Alpha adds up instead, which tells the lens to keep the glass sharp.
        blendSrcAlpha: THREE.OneFactor,
        blendDstAlpha: THREE.OneFactor,
      }),
    );
    this.mesh.frustumCulled = false;
    // After the solid dots, before the traffic.
    this.mesh.renderOrder = 1;
  }
}

/**
 * Every triangle inside out, and then every one as it is. Of each pair only one faces the eye, so the
 * far sides are drawn first and the near sides over them. Two materials would need two shaders for it.
 */
export function farThenNear(corners: number): number[] {
  const near = Array.from({ length: corners }, (_, i) => i);
  return [...near.map((i) => i - (i % 3) + 2 - (i % 3)), ...near];
}

/** The glass bodies of a system, one for every instance it may ever have. */
export function glassFor(def: SystemDef, layout: Layout): THREE.BufferGeometry {
  const position: number[] = [];
  const normal: number[] = [];
  const patch: number[] = [];
  const level: number[] = [];
  const owner: number[] = [];
  const instance: number[] = [];
  const body: number[] = [];
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const lying = new THREE.Vector3(0, 0, 1);

  // Nodes far from the visitor first, so near glass is drawn over them.
  const order = def.nodes
    .map((node, k) => ({ node, k, z: placeNode(node, layout).z }))
    .sort((a, b) => a.z - b.z);
  for (const { node, k } of order) {
    for (const part of PARTS[node.kind]()) {
      const flat = part.geometry.toNonIndexed();
      const at = flat.getAttribute("position");
      const facing = flat.getAttribute("normal");
      for (let j = 0; j < at.count * node.max; j++) {
        const i = j % at.count;
        instance.push(Math.floor(j / at.count));
        p.fromBufferAttribute(at, i);
        n.fromBufferAttribute(facing, i);
        patch.push(...part.patch(p, n));
        level.push(part.level(p));
        owner.push(k);
        p.x += part.offset ?? 0;
        if (node.kind === "queue") {
          // Queues lie down, and fill like a tank.
          p.applyAxisAngle(lying, -Math.PI / 2);
          n.applyAxisAngle(lying, -Math.PI / 2);
        }
        p.applyAxisAngle(up, NODE_TURN).multiplyScalar(nodeScale(layout));
        n.applyAxisAngle(up, NODE_TURN);
        body.push(...part.half.map((h) => h * nodeScale(layout)), CONTENT[node.kind] ?? -1);
        position.push(p.x, p.y, p.z);
        normal.push(n.x, n.y, n.z);
      }
      part.geometry.dispose();
      flat.dispose();
    }
  }

  const geometry = new THREE.BufferGeometry();
  const set = (name: string, values: number[], size: number) =>
    geometry.setAttribute(name, new THREE.Float32BufferAttribute(values, size));
  set("position", position, 3);
  set("normal", normal, 3);
  set("aPatch", patch, 4);
  set("aBody", body, 4);
  set("aLevel", level, 1);
  set("aOwner", owner, 1);
  set("aInstance", instance, 1);
  geometry.setIndex(farThenNear(position.length / 3));
  return geometry;
}
