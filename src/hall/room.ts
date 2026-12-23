import * as THREE from "three";
import type { HallAssets } from "./assets";
import { edgesOf } from "./edges";
import { HALL_FRAGMENT, SURFACE, surfaceVertex } from "./shaders";
import { ADDITIVE, type Uniforms } from "./uniforms";

const concreteFragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
uniform vec3 uOther;
void main() {
  // To compare two systems the water rises over the rim of the basin, so nothing stands between them.
  if (vP.y < uOther.y * .24 && length(vP.xz) < 7.) discard;
  float d = length(vP - CENTRE);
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
  float damp = smoothstep(1.6, 0., vP.y + wide * 3.) * .35 + smoothstep(8.5, 12., vP.y + wide * 5.) * .3;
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
  float d = length(vP - CENTRE);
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
varying vec2 vF;`,
  /* glsl */ `vF = aPanel / 512.;`,
);

/** Status lights: which node a rack belongs to decides how it blinks, and whether it goes dark. */
const rackFragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
uniform float uCount;
varying vec2 vF;
void main() {
  float d = length(vP - CENTRE);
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
  float d = length(vP - CENTRE);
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
varying vec3 vP, vA;
varying vec2 vS;
varying float vTone;
void main() {
  vP = position;
  vP += vec3(sin(uT * .9 + position.z * 1.7 + position.y), 0., cos(uT * .7 + position.x * 1.9)) * .035 * aLeaf.y;
  vA = aLit;
  vS = aSprite;
  vTone = aLeaf.x;
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}`;
const plantFragment = /* glsl */ `
${HALL_FRAGMENT}
uniform sampler2D tLeaves;
varying vec3 vP, vA;
varying vec2 vS;
varying float vTone;
void main() {
  // Nothing grows on paper.
  if (length(vP - CENTRE) > uWave || drawing(vP) > 0.) discard;
  // Tone on the left half of the sheet, cut-out on the right.
  vec2 uv = vec2(vS.x * .5, vS.y);
  float cut = texture2D(tLeaves, uv + vec2(.5, 0.), -.7).r;
  float a = (cut - .42) / max(fwidth(cut), .06) + .5;
  if (a < .35) discard;
  float tone = texture2D(tLeaves, uv).r * vTone;
  vec3 albedo = mix(vec3(.018, .040, .012), vec3(.30, .40, .075), tone * tone);
  // Leaves let lamplight through, so they glow close to it.
  vec3 a3 = amounts(vA) * vec3(1.3, 3.2, 1.2);
  // They face every way, so all of them catch some of a light nearby.
  vec3 c = albedo * (lightFrom(a3, vP) + blaze(vP, normalize(uBlaze.xyz - vP)) * .8 + torch(vP, normalize(uTorchAt - vP)) * .9);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), clamp(a, 0., 1.));
}`;

const wireVertex = /* glsl */ `
varying vec3 vP;
void main() {
  vP = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
  gl_Position.z -= .0006 * gl_Position.w;
}`;

/** Lines run ahead, surfaces follow and swallow them. */
const wireFragment = /* glsl */ `
${HALL_FRAGMENT}
varying vec3 vP;
void main() {
  float d = length(vP - CENTRE);
  float a = step(d, uLines) * smoothstep(uWave - 2., uWave + .5, d) * step(uWave, 49.);
  a += smoothstep(uPulse - 3., uPulse, d) * step(d, uPulse) * smoothstep(34., 4., uPulse) * .5;
  float tip = smoothstep(uLines - 1.5, uLines, d);
  vec3 c = vec3(.22, .36, .72) * (.5 + tip * 2.) * a * exp(-d * .03);
  // On paper every edge is inked.
  float inked = step(0., drawing(vP));
  gl_FragColor = vec4(c + vec3(.34, .56, .95) * inked * .75, a + inked);
}`;

const skyFragment = /* glsl */ `
${HALL_FRAGMENT}
varying vec3 vP;
void main() {
  if (uWave < 14. || drawing(vP) > 0.) discard;
  float cloud = fbm(vP.xz * .16 + uT * .01);
  gl_FragColor = vec4(uCool * (.05 + .13 * cloud) * (1. + 5. * uFlash) * smoothstep(14., 30., uWave), 1.);
}`;

/** The layer of what the hall begins with, before the rest of it is ready. */
export const SKETCH = 1;

function edges(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const position = new THREE.Float32BufferAttribute(parts.flatMap(edgesOf), 3);
  return new THREE.BufferGeometry().setAttribute("position", position);
}

export function createRoom(uniforms: Uniforms, assets: HallAssets): THREE.Group {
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
  const sky = new THREE.CircleGeometry(7, 24).rotateX(Math.PI / 2).translate(0, 14.4, -1.5);

  const room = new THREE.Group();
  room.add(
    new THREE.Mesh(parts.racks, solid(rackVertex, rackFragment)),
    new THREE.Mesh(parts.room, solid(SURFACE_VERTEX, concreteFragment)),
    new THREE.Mesh(parts.rig, solid(SURFACE_VERTEX, rigFragment)),
    new THREE.Mesh(parts.metal, solid(litVertex, metalFragment)),
    new THREE.Mesh(parts.plants, solid(plantVertex, plantFragment, { alphaToCoverage: true })),
    new THREE.Mesh(sky, solid(wireVertex, skyFragment)),
    new THREE.LineSegments(
      edges([parts.room, parts.rig, parts.racks]),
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
