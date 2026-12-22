import * as THREE from "three";
import { HALL, PLAIN_VERTEX } from "./shaders";
import { ADDITIVE, type Uniforms } from "./uniforms";

type Box = [x: number, y: number, z: number, w: number, h: number, d: number];

/** Status lights: which node a rack belongs to decides how it blinks, and whether it goes dark. */
const rackVertex = /* glsl */ `
attribute vec3 aOffset, aSize;
attribute float aIndex;
varying vec3 vP, vN, vL, vS;
varying float vI;
void main() {
  vP = position * aSize + aOffset;
  vN = normal;
  vL = position * aSize;
  vS = aSize;
  vI = aIndex;
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}`;

const rackFragment = /* glsl */ `
${HALL}
uniform float uCount;
varying vec3 vP, vN, vL, vS;
varying float vI;
void main() {
  float d = length(vP - CENTRE);
  if (d > uWave) discard;
  vec3 n = vN;
  float side = abs(n.x);
  vec2 f = vec2(side > .5 ? vL.z : vL.x, vL.y + vS.y * .5);
  float w = side > .5 ? vS.z : vS.x;

  float unit = .13, row = floor(f.y / unit), fy = fract(f.y / unit);
  float bay = side > .5 ? abs(fract((f.x + w * .5) / (w / 3.)) - .5) * 2. : abs(f.x) / (w * .5);
  float frame = min(step(.92, bay) + step(vS.y - .18, f.y) + step(f.y, .14), 1.);
  float groove = smoothstep(.0, .16, fy) * smoothstep(1., .86, fy);
  vec3 alb = mix(vec3(.055, .062, .068) * (.55 + .6 * groove) * (.75 + .5 * h1(vec2(row, vI))), vec3(.11, .12, .13), frame);
  alb *= .7 + .5 * fbm(vP.zy * 1.7 + vP.x);

  vec3 c = alb * (doorLight(vP, n) + modelLight(vP, n)) * (.45 + .55 * smoothstep(0., 1.6, vP.y));
  vec3 v = normalize(cameraPosition - vP);
  c += pow(1. - abs(dot(n, v)), 4.) * vec3(.10, .13, .16) * uSlit * exp(-abs(vP.z + 14.) * .05);

  if (side > .5 && frame < .5) {
    vec4 s = uN[int(mod(vI, uCount))];
    float col = (f.x + w * .5) / .085;
    vec2 cell = vec2(floor(col), row), cu = vec2(fract(col) - .5, fy - .5);
    float r = h1(cell + vI * 17.);
    float rate = 1. + s.x * 7.;
    float blink = step(.42, h1(vec2(floor(uT * rate + r * 31.), r * 97.)));
    float lamp = smoothstep(.34, .12, length(cu * vec2(1., .13 / .085)));
    // Far away a lamp is smaller than a pixel, so it fades to an average instead of flickering.
    float near = smoothstep(34., 9., length(cameraPosition - vP));
    vec3 lc = mix(vec3(.62, .84, 1.), vec3(1., .62, .22), s.z);
    c += lc * step(.80, r) * (lamp * near * 3.2 + (1. - near) * .11) * (.15 + .85 * blink) * (.30 + s.x * .75) * (1. - s.y);
    float alarm = step(.985, h1(cell * 1.7 + vI)) * s.y * (.55 + .45 * sin(uT * 5.));
    c += vec3(1., .16, .06) * alarm * (lamp * near * 5. + (1. - near) * .4);
  }
  c += band(d) * vec3(.55, .8, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

const shellFragment = /* glsl */ `
${HALL}
varying vec3 vP, vN;
void main() {
  float d = length(vP - CENTRE);
  if (d > uWave) discard;
  vec2 q = abs(vN.x) > .5 ? vP.zy : abs(vN.y) > .5 ? vP.xz : vP.xy;
  float concrete = .55 + .6 * fbm(q * .9) + .25 * fbm(q * vec2(6., .5));
  vec3 c = vec3(.10, .108, .115) * concrete * (doorLight(vP, vN) + modelLight(vP, vN));
  c += band(d) * vec3(.55, .8, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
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
${HALL}
varying vec3 vP;
void main() {
  float d = length(vP - CENTRE);
  float a = step(d, uLines) * smoothstep(uWave - 2., uWave + .5, d) * step(uWave, 49.);
  a += smoothstep(uPulse - 3., uPulse, d) * step(d, uPulse) * smoothstep(34., 4., uPulse) * .8;
  float tip = smoothstep(uLines - 1.5, uLines, d);
  gl_FragColor = vec4(vec3(.35, .5, .6) * (.5 + tip * 2.) * a * exp(-d * .03), 1.);
}`;

const doorFragment = /* glsl */ `
varying vec3 vP;
uniform float uSlit;
void main() { gl_FragColor = vec4(vec3(.80, .93, 1.) * uSlit * (2.6 + .14 * vP.y), 1.); }`;

function rackBoxes(): { boxes: Box[]; owner: number[] } {
  const boxes: Box[] = [];
  const owner: number[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 16; i++) {
      const z = 9 - i * 2.72;
      boxes.push([side * 7.1, 2.6, z, 1.5, 5.2, 2.5]);
      owner.push(i + (side > 0 ? 3 : 0));
      boxes.push([side * 11.3, 3.1, z - 1.2, 1.5, 6.2, 2.5]);
      owner.push(i + 5);
    }
  }
  return { boxes, owner };
}

function shellBoxes(): Box[] {
  const boxes: Box[] = [
    // End wall, leaving a slit for the door.
    [-7.6, 5, -34, 13.4, 10, 1],
    [7.6, 5, -34, 13.4, 10, 1],
    [0, 9.4, -34, 2, 1.6, 1],
    // Cable trays, side walls, ceiling.
    [-3.4, 8.2, -12, 0.28, 0.28, 46],
    [3.4, 8.2, -12, 0.28, 0.28, 46],
    [-13.2, 5, -12, 0.6, 10, 48],
    [13.2, 5, -12, 0.6, 10, 48],
    [0, 10.1, -12, 27, 0.4, 48],
  ];
  for (let i = 0; i < 13; i++) boxes.push([0, 8.7, 10 - i * 3.6, 24, 0.5, 0.55]);
  for (let i = 0; i < 8; i++)
    for (const s of [-1, 1]) boxes.push([s * 5.55, 4.35, 7 - i * 5.44, 0.5, 8.7, 0.5]);
  return boxes;
}

function merge(boxes: Box[]): THREE.BufferGeometry {
  const position: number[] = [];
  const normal: number[] = [];
  for (const [x, y, z, w, h, d] of boxes) {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed().translate(x, y, z);
    position.push(...g.getAttribute("position").array);
    normal.push(...g.getAttribute("normal").array);
    g.dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  merged.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  return merged;
}

function edges(boxes: Box[]): THREE.BufferGeometry {
  const position: number[] = [];
  for (const [x, y, z, w, h, d] of boxes) {
    const box = new THREE.BoxGeometry(w, h, d);
    const e = new THREE.EdgesGeometry(box).translate(x, y, z);
    position.push(...e.getAttribute("position").array);
    box.dispose();
    e.dispose();
  }
  return new THREE.BufferGeometry().setAttribute(
    "position",
    new THREE.Float32BufferAttribute(position, 3),
  );
}

export function createRoom(uniforms: Uniforms): THREE.Group {
  const room = new THREE.Group();
  const { boxes, owner } = rackBoxes();
  const shell = shellBoxes();
  // The floor reflection is drawn with a mirrored camera, which flips winding.
  const side = THREE.DoubleSide;

  const rackGeometry = new THREE.InstancedBufferGeometry();
  const unit = new THREE.BoxGeometry(1, 1, 1);
  rackGeometry.index = unit.index;
  rackGeometry.setAttribute("position", unit.getAttribute("position"));
  rackGeometry.setAttribute("normal", unit.getAttribute("normal"));
  rackGeometry.instanceCount = boxes.length;
  const instanced = (values: number[], size: number) =>
    new THREE.InstancedBufferAttribute(new Float32Array(values), size);
  rackGeometry.setAttribute(
    "aOffset",
    instanced(
      boxes.flatMap((b) => b.slice(0, 3)),
      3,
    ),
  );
  rackGeometry.setAttribute(
    "aSize",
    instanced(
      boxes.flatMap((b) => b.slice(3)),
      3,
    ),
  );
  rackGeometry.setAttribute("aIndex", instanced(owner, 1));

  const door = new THREE.PlaneGeometry(1.8, 8.6).translate(0, 4.3, -33.7);
  room.add(
    new THREE.Mesh(
      rackGeometry,
      new THREE.ShaderMaterial({
        side,
        uniforms,
        vertexShader: rackVertex,
        fragmentShader: rackFragment,
      }),
    ),
    new THREE.Mesh(
      merge(shell),
      new THREE.ShaderMaterial({
        side,
        uniforms,
        vertexShader: PLAIN_VERTEX,
        fragmentShader: shellFragment,
      }),
    ),
    new THREE.LineSegments(
      edges([...shell, ...boxes]),
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms,
        vertexShader: wireVertex,
        fragmentShader: wireFragment,
      }),
    ),
    new THREE.Mesh(
      door,
      new THREE.ShaderMaterial({
        side,
        uniforms,
        vertexShader: PLAIN_VERTEX,
        fragmentShader: doorFragment,
      }),
    ),
  );
  for (const child of room.children) child.frustumCulled = false;
  return room;
}
