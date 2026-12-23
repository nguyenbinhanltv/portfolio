import * as THREE from "three";
import type { HallAssets } from "./assets";
import { CHAIN_BOXES, CHAIN_RACKS } from "./chain";
import { CITY_BOXES, CITY_RACKS } from "./city";
import { STATION_BOXES, STATION_RACKS } from "./station";
import { createDrips } from "./drips";
import { edgesOf } from "./edges";
import {
  BEFORE_FRONT,
  FRONT_BAYS,
  HALL_FRAGMENT,
  LEFT_OUT,
  SURFACE,
  surfaceVertex,
} from "./shaders";
import { TOP, WALL } from "./shaft";
import { ADDITIVE, type Uniforms } from "./uniforms";

/** The wall with the entrance. The camera often stands right before it, or even behind it. */
const FRONT = "front";
const concreteFragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
uniform vec3 uOther;
void main() {
  // To compare two systems the water rises over the rim of the basin, so nothing stands between them.
  if (vP.y < uOther.y * .24 && length(vP.xz) < 7.) discard;
  float d = reached(vP);
  if (d > uWave) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
  vec3 n = normalize(vN), u, v;
  vec2 q = across(vP, n, u, v);
  vec3 concrete = texture2D(tConcrete, q * .25).rgb - .5;
  float tone = concrete.g, wide = texture2D(tConcrete, q.yx * .061 + .37).g - .5;
  vec2 bump = concrete.rb;
  vec3 bumped = normalize(n + (u * bump.x + v * bump.y) * 1.9);
  // Damp climbs from the floor and hangs below the ceiling.
  float damp = smoothstep(1.6, 0., vP.y + wide * 3.) * .35 + smoothstep(8.5, 12., vP.y + wide * 5.) * .3 * (1. - uWell);
  // Water runs down the wall of the shaft, and leaves its marks.
  if (uWell > .5 && abs(n.y) < .5) damp = .42 * smoothstep(.45, .85, ns(vec2(atan(vP.x, vP.z) * 9., vP.y * .13)) * .6 + ns(vec2(atan(vP.x, vP.z) * 31., vP.y * .21)) * .4) + smoothstep(1.4, .1, vP.y) * .35;
  vec3 albedo = vec3(.36, .35, .335) * clamp(1. + tone * 2.1 + wide * 1.3, .15, 1.8) * (1. - damp);
  vec3 c = albedo * (relit(bakedAt(vL), n, bumped) + caustics(vP, bumped) * CAUSTICS + blaze(vP, bumped) + torch(vP, bumped));
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

/** The ring that hangs over the basin. Its underside carries the projectors. */
const rigFragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
  vec3 n = normalize(vN), u, v;
  vec2 q = across(vP, n, u, v);
  vec3 c = vec3(.11, .115, .12) * (.7 + texture2D(tConcrete, q * .4).g * .6) * lightFrom(bakedAt(vL), vP);
  c += vec3(.11, .115, .12) * (caustics(vP, n) * CAUSTICS + blaze(vP, n) + torch(vP, n));
  if (n.y < -.7) {
    float r = length(vP.xz), a = atan(vP.x, vP.z);
    vec2 cell = vec2(r / .115, a * floor(r / .115 + .5) * 1.2);
    float dot_ = smoothstep(.30, .12, length(fract(cell + .5) - .5));
    float run = .55 + .45 * sin(uT * 1.6 - a * 3. + r * 2.);
    c += uGlow * uHolo * dot_ * run * 2.4 * mains(vP);
  }
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

const SURFACE_VERTEX = surfaceVertex();
const rackVertex = surfaceVertex(
  /* glsl */ `attribute vec2 aPanel;
varying vec2 vF;
${LEFT_OUT}`,
  /* glsl */ `vF = aPanel / 512.;`,
  /* glsl */ `if (leftOut(position, ${FRONT_BAYS})) gl_Position = NOWHERE;`,
);

/** Status lights: which node a rack belongs to decides how it blinks, and whether it goes dark. */
const rackFragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
uniform float uCount;
varying vec2 vF;
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
  vec3 n = normalize(vN);
  vec3 stored = bakedAt(vL);
  vec3 c = vec3(.10, .105, .11) * (lightFrom(stored, vP) + blaze(vP, n) + torch(vP, n) * 1.6);
  if (vF.x > -.5) {
    float unit = .135, slot = min(floor(vF.x), 3.), across_ = (fract(vF.x) - .5) * .9;
    float bay = floor(atan(vP.x, -vP.z) / .314159 + .5);
    float id = bay * 4. + slot + 40.;
    float row = floor(vF.y / unit), fy = fract(vF.y / unit);
    float frame = max(step(.375, abs(across_)), step(3.5, vF.y));
    float groove = smoothstep(0., .2, fy) * smoothstep(1., .8, fy);
    c *= mix(.35 + .9 * groove * (.6 + .8 * h1(vec2(row, id))), 1.5, frame);

    // A soft gleam of the lamps and the system on the steel.
    vec3 r = reflect(normalize(vP - cameraPosition), n);
    c += lightFrom(stored * vec3(.2, .8, 1.), vP) * pow(max(1. - abs(r.y), 0.), 6.) * .05 * groove;

    vec4 s = uN[int(mod(id, uCount))];
    if (frame < .5) {
      vec2 grid = vec2((across_ + .375) / .075, vF.y / unit);
      vec2 cell = floor(grid), cu = fract(grid) - .5;
      float h = h1(cell + id * 17.);
      float blink = step(.42, h1(vec2(floor(uT * (1. + s.x * 7.) + h * 31.), h * 97.)));
      float lamp = smoothstep(.24, .10, length(cu * vec2(1., unit / .075)));
      // Far away a lamp is smaller than a pixel, so it fades to an average instead of flickering.
      float near = smoothstep(40., 12., length(cameraPosition - vP));
      vec3 lc = mix(mix(vec3(.45, .75, 1.), vec3(1., .72, .38), step(.7, fract(h * 13.))), vec3(1., .55, .16), s.z);
      // Lamps sit in short rows at one end of each unit.
      float place = step(cell.x, 2. + floor(h1(vec2(cell.y, id)) * 3.)) * step(.35, h1(vec2(cell.y * 3.1, id)));
      c += mains(vP) * lc * step(.45, h) * place * (lamp * near * 3. + (1. - near) * .10) * (.12 + .88 * blink) * (.35 + s.x * .8) * (1. - s.y);
      float alarm = step(.975, h1(cell * 1.7 + id)) * s.y * (.55 + .45 * sin(uT * 5.));
      c += vec3(1., .16, .06) * alarm * (lamp * near * 5. + (1. - near) * .4);
    }
  }
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

const litVertex = /* glsl */ `
attribute vec3 aLit;
varying vec3 vP, vA;
void main() {
  vP = position;
  vA = aLit;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}`;
const metalFragment = /* glsl */ `
${HALL_FRAGMENT}
varying vec3 vP, vA;
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = vec4(.11, .22, .48, 1.2); return; }
  vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
  vec3 c = lightFrom(amounts(vA), vP) * (.10 + .22 * pow(abs(n.y), 2.)) + (blaze(vP, n) + torch(vP, n)) * .12;
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

const plantVertex = /* glsl */ `
attribute vec3 aLit;
attribute vec2 aSprite, aLeaf;
uniform float uT;
uniform float uNear;
varying vec3 vP, vA;
varying vec2 vS;
varying float vTone, vThere, vShade;
void main() {
  vP = position;
  vP += vec3(sin(uT * .9 + position.z * 1.7 + position.y), 0., cos(uT * .7 + position.x * 1.9)) * .035 * aLeaf.y;
  vA = aLit;
  vS = aSprite;
  vTone = aLeaf.x;
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
  // Those that hang close to the lens frame the picture. They dissolve before they reach the middle of
  // it, or the lens itself.
  vThere = vShade = 1.;
  if (vP.z > 4. && vP.y < 8. && length(vP.xz) < 10.6 && length(vP.xz) > 7.5) {
    vec2 at = abs(gl_Position.xy) / max(gl_Position.w, .01);
    vThere = uNear * smoothstep(.64, .84, at.x) * smoothstep(2.2, 3., gl_Position.w) * smoothstep(8., 6.5, gl_Position.w);
    // Beside words the system stands on the right, and none may hang before it.
    vec4 middle = projectionMatrix * viewMatrix * vec4(0., 3.2, 0., 1.);
    vThere *= smoothstep(.6, .76, abs(gl_Position.x / gl_Position.w - middle.x / middle.w));
    // Only the upper corners are theirs.
    vThere *= smoothstep(-.15, .4, gl_Position.y / gl_Position.w + (at.x - .64) * 1.5);
    vShade = .16;
    // All corners of a leaf go or none, or it would be drawn out across the picture.
    if (uNear < .5) gl_Position = vec4(0., 0., -2., 1.);
  }
}`;
const plantFragment = /* glsl */ `
${HALL_FRAGMENT}
uniform sampler2D tLeaves;
varying vec3 vP, vA;
varying vec2 vS;
varying float vTone, vThere, vShade;
void main() {
  // Nothing grows on paper.
  if (reached(vP) > uWave || drawing(vP) > 0.) discard;
  // Tone on the left half of the sheet, cut-out on the right.
  vec2 uv = vec2(vS.x * .5, vS.y);
  float cut = texture2D(tLeaves, uv + vec2(.5, 0.), -.7).r;
  float a = (cut - 1.2 + .78 * vThere) / max(fwidth(cut), .06) + .5;
  if (a < .35 || vThere < .02) discard;
  float tone = texture2D(tLeaves, uv).r * vTone;
  vec3 albedo = mix(vec3(.018, .040, .012), vec3(.30, .40, .075), tone * tone);
  // Leaves let lamplight through, so they glow close to it.
  vec3 a3 = amounts(vA) * vec3(1.3, 3.2, 1.2);
  // They face every way, so all of them catch some of a light nearby.
  vec3 c = albedo * (lightFrom(a3, vP) + blaze(vP, normalize(uBlaze.xyz - vP)) * .8 + torch(vP, normalize(uTorchAt - vP)) * .9);
  gl_FragColor = vec4(fog(c * vShade, vP, cameraPosition), clamp(a, 0., 1.));
}`;

const propVertex = /* glsl */ `
${LEFT_OUT}
attribute vec3 aLit;
attribute vec4 aPaint;
varying vec3 vP, vA;
varying vec4 vC;
void main() {
  vP = position;
  vA = aLit;
  vC = aPaint;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
  // The gate goes with its wall.
  if (leftOut(position, 13.3)) gl_Position = NOWHERE;
}`;
/** Small painted things. Some parts of them shine: screens, bulbs, and the frames of light at the doors. */
const propFragment = /* glsl */ `
${HALL_FRAGMENT}
varying vec3 vP, vA;
varying vec4 vC;
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = vec4(.11, .22, .48, 1.2); return; }
  vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
  vec3 c = vC.rgb * (lightFrom(amounts(vA), vP) * (.62 + .5 * max(n.y, 0.)) + blaze(vP, n) + torch(vP, n));
  if (vC.a > 0.) {
    // What belongs to a door has its light, and is as bright as what burns behind it.
    vec3 shine = uWell > .5 ? vec3(wellPower(vP.y) * (length(vP.xz) > 5.1 ? awake(vP.y) : 1.))
      : length(vP.xz) > 13.3 && vP.z < 0. ? behindDoor(vP) * 1.5 : vec3(mains(vP));
    c = vC.rgb * vC.a * shine * 1.7;
  }
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

/** Boxes, ledgers and folders. A waiting job pulls one of them out of its shelf and lights its label. */
const fileVertex = /* glsl */ `
${LEFT_OUT}
attribute vec3 aPlace;
attribute vec4 aShape; // width, height, direction, colour
attribute float aRank;
attribute vec4 aLow, aHigh;
uniform float uFiled;
varying vec3 vP, vN, vA, vQ;
varying vec2 vL;
varying vec4 vC; // width, height, colour, how far it is out
void main() {
  float out_ = smoothstep(0., 1., clamp((uFiled - aRank) / 14., 0., 1.));
  vec2 way = vec2(sin(aShape.z), -cos(aShape.z)), side = -vec2(way.y, -way.x);
  vP = aPlace + vec3(side.x, 0., side.y) * position.x * aShape.x + vec3(0., position.y * aShape.y, 0.);
  vP.xz += way * (position.z * .40 - out_ * .17);
  vN = vec3(side.x, 0., side.y) * normal.x + vec3(0., normal.y, 0.) + vec3(way.x, 0., way.y) * normal.z;
  vA = mix(aLow.rgb, aHigh.rgb, position.y);
  vL = vec2(0.);
  // Metres from the middle of the front and from its foot, and into the shelf.
  vQ = vec3(position.x * aShape.x, position.y * aShape.y, position.z);
  vC = vec4(aShape.xy, aShape.w + fract(aRank * .618) * .9, out_);
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
  if (leftOut(aPlace, ${FRONT_BAYS})) gl_Position = NOWHERE;
}`;
const fileFragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
varying vec3 vA, vQ;
varying vec4 vC;
vec3 cloth(float kind) {
  if (kind < .5) return vec3(.30, .205, .115);
  if (kind < 1.5) return vec3(.135, .14, .14);
  if (kind < 2.5) return vec3(.15, .042, .030);
  if (kind < 3.5) return vec3(.045, .080, .058);
  if (kind < 4.5) return vec3(.040, .060, .100);
  return vec3(.40, .34, .25);
}
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  vec3 n = normalize(vN);
  float kind = floor(vC.z), h = fract(vC.z) / .9;
  vec2 q = vQ.xy, half_ = vC.xy * vec2(.5, 1.);
  float front = step(vQ.z, .001), edge = min(half_.x - abs(q.x), min(q.y, half_.y - q.y));
  float inside = drawing(vP);
  if (inside > 0.) {
    float inked = front * (1. - smoothstep(0., fwidth(edge) * 1.5, edge));
    gl_FragColor = paper(vP, n, inside) + vec4(.30, .48, .80, 0.) * inked;
    return;
  }
  vec3 albedo = cloth(kind) * (.72 + .5 * h);
  // Narrow ones are ledgers with a band of cloth, wide ones are boxes with a label and a hole for a finger.
  float narrow = step(vC.x, .215), soft = fwidth(q.y) * .8 + .001;
  vec2 label = narrow > .5 ? vec2(vC.x * .32, .062) : vec2(min(vC.x * .30, .10), .042);
  vec2 at = q - vec2(0., half_.y * (narrow > .5 ? .72 : .64));
  vec2 in_ = label - abs(at);
  float tag = front * smoothstep(-soft, soft, min(in_.x, in_.y));
  float lines = smoothstep(.35, .5, abs(fract(at.y * 46.) - .5)) * step(abs(at.x) + h * .02, label.x * .76) * smoothstep(.02, .006, fwidth(at.y));
  float hole = front * (1. - narrow) * smoothstep(.020 + soft, .020 - soft, length(q - vec2(0., half_.y * .27)));
  float bands = front * narrow * step(.90, abs(sin(q.y * 21.)));
  albedo *= 1. - .35 * bands;
  albedo = mix(albedo, vec3(.52, .49, .42) * (1. - .55 * lines), tag);
  albedo *= 1. - .92 * hole;
  // Corners are worn, and gaps between two boxes are dark.
  albedo *= .55 + .45 * smoothstep(0., .022, edge + (1. - front) * .05);
  albedo *= mix(1., .55, (1. - front) * smoothstep(0., .5, vQ.z));
  vec3 light = lightFrom(amounts(vA), vP) + struck(vP, n) + caustics(vP, n) * CAUSTICS;
  vec3 c = albedo * (light * (.80 + .20 * front) + blaze(vP, n) + torch(vP, n));
  // One that waits shines on its label, and a little on itself, in the colour of a queue that fills.
  vec3 shine = vec3(1., .62, .20) * vC.w;
  c += shine * (tag * (1. - .6 * lines) * 2.6 + front * exp(-length(at) * 9.) * .22);
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

const wireVertex = /* glsl */ `
${LEFT_OUT}
varying vec3 vP;
void main() {
  vP = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
  gl_Position.z -= .0006 * gl_Position.w;
  if (leftOut(position, ${FRONT_BAYS})) gl_Position = NOWHERE;
}`;

/** Lines run ahead, surfaces follow and swallow them. */
const wireFragment = /* glsl */ `
${HALL_FRAGMENT}
varying vec3 vP;
void main() {
  float d = reached(vP);
  float a = step(d, uLines) * smoothstep(uWave - 2., uWave + .5, d) * step(uWave, 49.);
  a += smoothstep(uPulse - 3., uPulse, d) * step(d, uPulse) * smoothstep(34., 4., uPulse) * .5;
  float tip = smoothstep(uLines - 1.5, uLines, d);
  vec3 c = vec3(.22, .36, .72) * (.5 + tip * 2.) * a * exp(-d * .03);
  // On paper every edge is inked.
  float inked = step(0., drawing(vP));
  gl_FragColor = vec4(c + vec3(.34, .56, .95) * inked * .75, a + inked);
}`;

/** The sky over the oculus. It is far away, so it stays behind while the roof moves past it. */
const skyFragment = /* glsl */ `
${HALL_FRAGMENT}
uniform float uNight;
varying vec3 vP;
void main() {
  if (uWell > .5) {
    // Under the glass of the basin: what light there is above, broken by the water on it.
    if (reached(vP) > uWave) discard;
    vec2 q = vP.xz * .85 + (vec2(ns(vP.xz * .6 + uT * .2), ns(vP.xz * .6 - uT * .23)) - .5) * 1.6;
    float a = abs(ns(q + uT * vec2(.21, .30)) - ns(q * 1.07 + 7.3 - uT * vec2(.25, .16)));
    vec3 light = uCool * .10 + (uCool * .26 + uBeam * .12) * pow(1. - a, 12.) + uCool * .55 * exp(-dot(vP.xz, vP.xz) * .16);
    // The lamp ring hangs over it.
    light += uWarm * .07 * smoothstep(.5, .1, abs(length(vP.xz + (a - .5) * .5) - 3.6));
    // Bright from far below, and dim for whoever swims up to it: there are words before it.
    gl_FragColor = vec4(light * mix(.22, 1., smoothstep(2., 20., vP.y - cameraPosition.y)), 1.);
    return;
  }
  if (uWave < 14. || drawing(vP) > 0.) discard;
  vec3 ray = normalize(vP - cameraPosition);
  // Clouds drift 90 m up, in two layers that slide over each other.
  vec2 at = (cameraPosition + ray * (90. - cameraPosition.y) / max(ray.y, .05)).xz;
  vec2 wind = uT * vec2(.9, .35);
  float cloud = smoothstep(.34, .72, fbm(at * .021 + wind * .021) * .72 + fbm(at * .055 - wind * .03 + 9.) * .36);
  // They are brightest on the side of the moon or the sun.
  float side = .5 + .5 * dot(ray, normalize(MOONWARD));
  vec3 c = uCool * mix(.032, .055 + .30 * side * side, cloud) + uBeam * cloud * pow(side, 6.) * .05;
  // Stars between the clouds.
  vec2 grid = ray.xz / (.35 + ray.y) * 46., cell = floor(grid);
  float h = h1(cell + 3.7);
  vec2 off = fract(grid) - .5 - (vec2(h1(cell + 11.), h1(cell + 23.)) - .5) * .7;
  float size = .035 + .05 * fract(h * 57.);
  float star = step(.62, h) * smoothstep(size, 0., length(off)) * (.75 + .25 * sin(uT * (1. + h * 3.) + h * 90.));
  c += vec3(.80, .88, 1.) * star * (1. - cloud) * uNight * 1.5;
  gl_FragColor = vec4(c * (1. + 5. * uFlash) * smoothstep(14., 30., uWave), 1.);
}`;

/** What the racks of a room are, where they hold no servers, and what it has many of. */
interface Look {
  racks?: string;
  boxes: readonly [vertex: string, fragment: string];
}
const FILES: Look = { boxes: [fileVertex, fileFragment] };
const LOOKS: Record<string, Look> = {
  archive: FILES,
  dispatch: { racks: CITY_RACKS, boxes: CITY_BOXES },
  station: { racks: STATION_RACKS, boxes: STATION_BOXES },
  vault: { racks: CHAIN_RACKS, boxes: CHAIN_BOXES },
};

/** The layer of what the hall begins with, before the rest of it is ready. */
export const SKETCH = 1;

function edges(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const position = new THREE.Float32BufferAttribute(parts.flatMap(edgesOf), 3);
  return new THREE.BufferGeometry().setAttribute("position", position);
}

/** What belongs to the system, and is not there in a place without one. */
export const SYSTEM = 2;

/** Leaves that wall out for as long as it would stand between the camera and the system. */
export function openFront(room: THREE.Group, { x, z }: THREE.Vector3): void {
  const front = room.getObjectByName(FRONT);
  if (front) front.visible = Math.hypot(x, z) < BEFORE_FRONT || z < 0;
}

export function createRoom(uniforms: Uniforms, assets: HallAssets, name: string): THREE.Group {
  const { parts, textures } = assets;
  const shared = { ...uniforms, ...textures };
  const solid = (vertexShader: string, fragmentShader: string, more = {}) =>
    new THREE.ShaderMaterial({
      // The floor reflection is drawn with a mirrored camera, which flips winding.
      side: THREE.DoubleSide,
      uniforms: shared,
      vertexShader,
      fragmentShader,
      ...more,
    });
  const look = LOOKS[name] ?? FILES;
  // Only the shaft has no entrance: it lies under the others.
  const under = !parts.front;
  const sky = under
    ? new THREE.CircleGeometry(WALL, 40).rotateX(Math.PI / 2).translate(0, TOP, 0)
    : new THREE.CircleGeometry(7, 24).rotateX(Math.PI / 2).translate(0, 14.4, -1.5);

  const concrete = solid(SURFACE_VERTEX, concreteFragment);
  const walls = [new THREE.Mesh(parts.room, concrete)];
  if (parts.front) {
    const front = new THREE.Mesh(parts.front, concrete);
    front.name = FRONT;
    walls.push(front);
  }

  const room = new THREE.Group();
  room.add(
    new THREE.Mesh(parts.racks, solid(rackVertex, look.racks ?? rackFragment)),
    ...walls,
    ...(parts.rig ? [new THREE.Mesh(parts.rig, solid(SURFACE_VERTEX, rigFragment))] : []),
    new THREE.Mesh(parts.metal, solid(litVertex, metalFragment)),
    new THREE.Mesh(parts.props, solid(propVertex, propFragment)),
    ...(parts.plants
      ? [new THREE.Mesh(parts.plants, solid(plantVertex, plantFragment, { alphaToCoverage: true }))]
      : []),
    ...(assets.filing ? [new THREE.Mesh(assets.filing.geometry, solid(...look.boxes))] : []),
    new THREE.Mesh(sky, solid(wireVertex, skyFragment)),
    ...(under ? [createDrips(uniforms)] : []),
    new THREE.LineSegments(
      edges([parts.room, ...(parts.rig ? [parts.rig] : []), parts.racks]),
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms,
        vertexShader: wireVertex,
        fragmentShader: wireFragment,
      }),
    ),
  );
  for (const child of room.children) child.frustumCulled = false;
  room.children.at(-1)!.layers.enable(SKETCH);
  return room;
}
