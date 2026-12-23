import * as THREE from "three";
import { type NodeState, outageOf } from "../sim/engine";
import { awaited } from "./awaited";
import { OWN } from "./inside";
import { HALL, MAX_NODES } from "./shaders";
import { SPLIT, STACK } from "./stack";
import { ADDITIVE, type Uniforms } from "./uniforms";

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/** The shape has nearly left the water when its outline starts to fade into it. */
const FILLED = 0.7;

type Outage = Pick<NodeState, "down" | "standby" | "overrun">;

/**
 * How much of the outline is to be seen, 0 to 1. `fall`: how far the shape has fallen, `rise`: how far it
 * is back up, `beside`: how far a standby has moved into the place.
 */
export function seenOf({ down, standby }: Outage, fall: number, rise: number, beside: number) {
  // What never comes back keeps no place.
  if (!Number.isFinite(down)) return 0;
  const shown =
    rise < 1 && down <= 0
      ? 1 - smooth((rise - FILLED) / (1 - FILLED))
      : smooth((fall - 0.15) / 0.45);
  return standby > 0 ? shown * (1 - smooth(beside * 2)) : shown;
}

/** The share of the repair that is done, 0 to 1. The outline is drawn out up to there. */
export function mendedOf(node: Outage): number {
  return node.down > 0 ? Math.max(0, 1 - node.down / outageOf(node)) : 1;
}

/** Only so many instances come back as a service starts with. The others leave the outline first. */
export function storeysOf(node: Outage & Pick<NodeState, "instances">, least: number): number {
  const since = outageOf(node) - node.down;
  return node.instances + (least - node.instances) * smooth(since / SPLIT);
}

const vertex = /* glsl */ `
${HALL}
${STACK}
attribute float aOwner, aLevel, aInstance;
attribute vec4 aPatch, aBody;
uniform vec3 uC[${MAX_NODES}], uKept[${MAX_NODES}];
uniform vec4 uGone[${MAX_NODES}];
uniform float uMix, uForm, uAway, uTall[${MAX_NODES}], uCable[${MAX_NODES}];
varying vec3 vP, vN, vAt;
varying vec4 vPatch, vSeen;
${OWN}
void main() {
  int k = int(aOwner + .5);
  vec3 kept = uKept[k];
  vec2 place = storey(aInstance, kept.z);
  float later = aInstance - floor(kept.z), seen = later < 0. ? 1. : later < 1. ? fract(kept.z) : 0.;
  // Below 0 only one instance is lost, and only its place is kept.
  bool lone = kept.x < 0.;
  if (lone && aInstance != uGone[k].x) seen = 0.;
  seen *= abs(kept.x) * smoothstep(.25, 0., uCable[k]) * smoothstep(.8, 1., uForm) * smoothstep(.8, 1., uMix) * smoothstep(.2, 0., uAway);
  // Where the shape stood, however deep it lies now.
  vP = uC[k] + vec3(position.x, place.x * uTall[k] + position.y * place.y, position.z);
  vN = normal;
  vAt = own(vec3(position.x, position.y * place.y, position.z));
  vPatch = aPatch * vec4(1., abs(normal.y) < .5 ? place.y : 1., 1., abs(normal.y) < .5 ? place.y : 1.);
  // How far this point lies up the whole stack, not only its own storey.
  float tall = 1. + .1 * max(kept.z - 1., 0.);
  vSeen = vec4(seen, kept.y, lone ? aLevel : (place.x + .5 + (aLevel - .5) * place.y) / tall, aBody.w);
  gl_Position = seen > .004 ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(2., 2., 2., 1.);
}`;

const fragment = /* glsl */ `
${HALL}
varying vec3 vP, vN, vAt;
varying vec4 vPatch, vSeen; // seen, share mended, height in the stack, kind
void main() {
  vec3 n = normalize(vN);
  float facing = dot(n, normalize(cameraPosition - vP)), side = abs(facing);
  float inside = min(vPatch.z - abs(vPatch.x), vPatch.w - abs(vPatch.y));
  float line = smoothstep(1.5, .5, inside / max(fwidth(inside), 1e-4));
  // A round wall has no edge there, so its line is where it turns away.
  float turns = smoothstep(1.6, .6, side / max(fwidth(side), 1e-4)) * step(8., vPatch.z);
  // Dashes along an edge: only one of the three changes there. Around a cylinder it is the angle.
  float along = vSeen.w > .5 && vSeen.w < 1.5 ? atan(vAt.z, vAt.x) * .5
    : vSeen.w > 1.5 ? atan(vAt.z, vAt.y) * .27 : dot(vAt, vec3(1.));
  float dash = mix(smoothstep(.40, .60, abs(fract(along / .11) - .5) * 2.), 1., turns * .5);
  float height = vSeen.z, share = vSeen.y, wide = max(fwidth(height), .002);
  float done = smoothstep(-wide, wide, share - height);
  line = max(line, turns) * mix(.42 * dash, 1.25, done);
  // The line that draws it, and thin layers of what it has drawn.
  float wall = 1. - pow(abs(n.y), 8.);
  float now = exp(-pow((height - share) / (wide * 1.3), 2.)) * step(.004, share) * step(share, .996);
  float layer = smoothstep(1.4, .4, abs(fract(height * 12.) - .5) / (wide * 12.)) * done;
  float light = line + wall * (now * 1.7 + layer * .10 + done * .022);
  // Far edges are fainter, as on paper.
  light *= mix(.45, 1., step(0., facing)) * vSeen.x * step(0., vP.y);
  gl_FragColor = vec4(mix(vec3(.46, .70, 1.), vec3(.80, .92, 1.), done) * light, light);
}`;

/** Where a shape fell, thin lines keep its place, and are drawn out from below until it is back. */
export class Outline {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;

  constructor(uniforms: Uniforms) {
    this.mesh = new THREE.Mesh(
      awaited("position", "normal"),
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms,
        vertexShader: vertex,
        fragmentShader: fragment,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.renderOrder = 2;
  }
}
