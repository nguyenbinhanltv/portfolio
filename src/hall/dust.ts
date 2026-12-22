import * as THREE from "three";
import { AIR_GLSL, type Air } from "./air";
import { IRIS } from "./iris";
import { seededRandom } from "./random";
import { DOT_FRAGMENT, HALL, MAX_NODES, MOON } from "./shaders";
import { ADDITIVE, type Uniforms } from "./uniforms";

/** Where a speck lives: anywhere in the hall, inside the moon beam, or around a service. */
export const ROOM = 0;
export const BEAM = 1;
export const SERVICE = 2;
/** Most hang where light can catch them. The rest only give the dark some depth. */
const SHARES = [0.16, 0.52, 0.32] as const;

const vertex = /* glsl */ `
${HALL}
${MOON}
${AIR_GLSL}
${IRIS}
uniform vec3 uC[${MAX_NODES}];
uniform float uPx, uCount, uMix, uAway;
attribute vec2 aKind; // x where it lives, y its own number
varying vec4 vC;
void main() {
  float s = aKind.y, own = fract(s * 71.7), sink = uT * (.03 + .04 * own);
  vec3 p = position, red = vec3(0.);
  float there = 1.;
  if (aKind.x < .5) {
    p.x += sin(uT * .13 + p.z) * .5;
    p.y = mod(p.y - sink, 10.);
  } else if (aKind.x < 1.5) {
    // Sinks along the moonlight, so it never leaves the beam.
    p.y = 2. + mod(p.y - sink, 10.5);
    p.xz += OCULUS.xz - MOONWARD.xz / MOONWARD.y * (OCULUS.y - p.y);
    p.xz += vec2(sin(uT * .11 + s * 40.), cos(uT * .09 + s * 70.)) * .35;
  } else {
    int k = int(min(s * uCount, uCount - 1.));
    float turn = uT * .12 * (own - .5), down = uN[k].y;
    p.xz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p.xz;
    // One in three trickles from the empty place down to what lies on the water.
    if (own > .66) p = vec3(p.x * .45, .6 - mod(uT * .22 + own * 30., uC[k].y + .5), p.z * .45);
    p += uC[k];
    red = vec3(3.2, .62, .22) * down * (.6 + .4 * sin(uT * 2.3 + s * 90.));
    there = smoothstep(.6, 1., uMix) * smoothstep(.3, 0., uAway);
  }
  // The hand stirs what it passes over on screen, near or far. So the air is read where the line of
  // sight crosses its plane, and the push grows with the distance.
  float reach = cameraPosition.z / max(cameraPosition.z - p.z, .5);
  vec2 push = airAt(mix(cameraPosition, p, reach)) / clamp(reach, .4, 3.);
  p.xy += push * 1.6;

  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  // A few large flakes among many small ones.
  float size = .020 + .050 * own * own * own;
  size *= 1. + .5 * step(.1, red.x);
  float disc = spread(-mv.z), thin = size / (size + disc);
  gl_PointSize = max(1.5, (size + disc) * uPx / -mv.z);
  // Flakes turn, and flash when they face the light. More of them do in moving air.
  float flash = pow(.5 + .5 * sin(uT * (.5 + 1.6 * own) + s * 200.), 5.) + min(length(push) * 4., 1.6);
  vec3 light = uCool * .06 + uBeam * moonAt(p) * (.45 + 2.2 * flash) + uGlow * uHolo * .25 * flash * step(1.5, aKind.x) + red;
  // In the beam of the torch every flake shows, the near ones most.
  if (uTorch.w > .004) {
    vec3 to = uTorchAt - p;
    float d2 = dot(to, to);
    light += TORCH * cone(-to / sqrt(d2)) * (.35 + 1.8 * flash) * 60. / (d2 + 30.);
  }
  vC = vec4(light, there * smoothstep(8., 40., uWave) * smoothstep(1., 4., -mv.z) * thin * sqrt(thin));
}`;

/** Places for the specks. Around a service they count from its middle, in the beam from its axis. */
export function scatter(count: number): { position: Float32Array; kind: Float32Array } {
  const random = seededRandom(11);
  const position = new Float32Array(count * 3);
  const kind = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const share = (i + 0.5) / count;
    const where = share < SHARES[0] ? ROOM : share < SHARES[0] + SHARES[1] ? BEAM : SERVICE;
    const angle = random() * Math.PI * 2;
    // The square root spreads them evenly over the disc of the oculus, 5.6 m in radius.
    const out = where === BEAM ? Math.sqrt(random()) * 5.5 : 0.35 + random() * 0.95;
    const place =
      where === ROOM
        ? [(random() - 0.5) * 20, random() * 10, 11 - random() * 22]
        : [
            Math.cos(angle) * out,
            where === BEAM ? random() * 10.5 : (random() - 0.5) * 1.7,
            Math.sin(angle) * out,
          ];
    position.set(place, i * 3);
    kind.set([where, random()], i * 2);
  }
  return { position, kind };
}

/** Specks in the air. The moon shows them, the hand stirs them, and a failed service lights them red. */
export function createDust(uniforms: Uniforms, air: Air, count: number): THREE.Points {
  const { position, kind } = scatter(count);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("aKind", new THREE.BufferAttribute(kind, 2));
  const material = new THREE.ShaderMaterial({
    ...ADDITIVE,
    uniforms: { ...uniforms, tAir: { value: air.texture } },
    vertexShader: vertex,
    fragmentShader: DOT_FRAGMENT,
  });
  const dust = new THREE.Points(geometry, material);
  dust.frustumCulled = false;
  return dust;
}
