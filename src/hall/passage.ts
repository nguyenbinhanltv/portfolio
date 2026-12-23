import * as THREE from "three";
import { HALL_FRAGMENT } from "./shaders";
import { FAR_END, PASSAGE } from "./trip";
import type { Uniforms } from "./uniforms";

/** Half the width of the way in, and its height, in metres. */
const [HALF, HIGH] = [1.75, 3.4];
/** From one frame of light to the next. */
const EVERY = 2.4;

const vertexShader = /* glsl */ `
varying vec3 vP, vQ, vN;
void main() {
  vQ = position;
  vN = normal;
  vP = (modelMatrix * vec4(position, 1.)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}`;

/** Bare concrete, and frames of light that lead to the room at its end. All of it is worked out here. */
const wayIn = /* glsl */ `
${HALL_FRAGMENT}
uniform sampler2D tConcrete;
uniform vec3 uTint;
varying vec3 vP, vQ, vN;
void main() {
  // vQ.z counts from the mouth.
  vec2 q = abs(vN.y) > .5 ? vQ.xz : vQ.zy;
  float tone = texture2D(tConcrete, q * .25).g - .5;
  float k = (floor(vQ.z / ${EVERY.toFixed(1)}) + .5) * ${EVERY.toFixed(1)}, off = vQ.z - k;
  float strip = smoothstep(.045, .03, abs(off)) * step(-.5, vN.y);
  float edge = min(${HALF.toFixed(2)} - abs(vQ.x) + step(.5, abs(vN.x)) * 9., min(vQ.y, ${HIGH.toFixed(1)} - vQ.y) + step(.5, abs(vN.y)) * 9.);
  vec3 c = vec3(.34, .33, .315) * clamp(1. + tone * 2.2, .2, 1.8) * (.05 + .34 / (1. + off * off * 5.)) * (.45 + .55 * smoothstep(0., .5, edge));
  gl_FragColor = vec4((c + strip * 1.5) * uTint, 1.);
}`;

/** The doorway at the far end of a corridor. Nothing can be seen through it. */
const dark = /* glsl */ `void main() { gl_FragColor = vec4(.002, .003, .005, 1.); }`;

/**
 * What stands between two buildings, while the camera is on its way: the dark behind the last frame of
 * light in the one, and the way in to the other.
 */
export class Passage {
  readonly group = new THREE.Group();
  private readonly tint = new THREE.Vector3(1, 1, 1);
  private readonly way: THREE.Mesh;
  private readonly door: THREE.Mesh;
  private readonly concrete: { value: THREE.Texture };

  constructor(uniforms: Uniforms, concrete: { value: THREE.Texture }) {
    this.concrete = concrete;
    const long = PASSAGE + 1.5;
    const tube = new THREE.BoxGeometry(HALF * 2, HIGH, long).translate(0, HIGH / 2, long / 2);
    // Both ends are open: six indices for each side, and these two come last.
    tube.setIndex([...tube.getIndex()!.array].slice(0, 24));
    this.way = new THREE.Mesh(
      tube,
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        uniforms: { ...uniforms, tConcrete: this.concrete, uTint: { value: this.tint } },
        vertexShader,
        fragmentShader: wayIn,
      }),
    );
    this.door = new THREE.Mesh(
      new THREE.PlaneGeometry(2.06, 2.9).translate(0, 1.45, 0),
      new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader, fragmentShader: dark }),
    );
    this.group.add(this.way, this.door);
    for (const mesh of this.group.children) mesh.frustumCulled = false;
    this.hide();
  }

  hide(): void {
    this.way.visible = this.door.visible = false;
  }

  /** On the way out: the dark in the doorway behind this door. */
  leave(door: number, floor = 0): void {
    const a = THREE.MathUtils.degToRad(door);
    this.way.visible = false;
    this.door.visible = true;
    this.door.position.set(Math.sin(a) * (FAR_END + 0.33), floor, -Math.cos(a) * (FAR_END + 0.33));
    this.door.rotation.y = -a;
  }

  /** On the way in, with the light of the door that led here. */
  arrive(mouth: number, tint: readonly number[]): void {
    this.door.visible = false;
    this.way.visible = true;
    this.way.position.z = mouth;
    this.tint.fromArray(tint);
  }
}
