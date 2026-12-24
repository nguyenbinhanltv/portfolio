import * as THREE from "three";
import type { HallAssets } from "./assets";
import { HALL_FRAGMENT, SURFACE, surfaceVertex } from "./shaders";
import { seededRandom } from "./random";
import { SHAFT_GLSL } from "./shaft";
import type { Uniforms } from "./uniforms";
import { BASIN, Water, WATER_GLSL } from "./water";
import { WHIRL_GLSL } from "./whirl";
import { TIMBER } from "./wood";

const fragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${WATER_GLSL}
${WHIRL_GLSL}
${SHAFT_GLSL}
${TIMBER}
uniform float uBoards;
uniform vec4 uBurnt;
uniform sampler2D tReflection;
uniform vec2 uRes;
uniform vec3 uOther;
void main() {
  float d = reached(vP);
  if (d > uWave) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, vec3(0., 1., 0.), inside); return; }
  vec3 up = vec3(0., 1., 0.), v = normalize(cameraPosition - vP);
  vec2 p = vP.xz;
  float r = length(p), water = step(r, ${(BASIN + 0.05).toFixed(2)});

  vec3 concrete = texture2D(tConcrete, p * .21).rgb - .5;
  float tone = concrete.g;
  vec2 relief = concrete.rb;
  // Puddles lie in the wide, low parts and leave the worn parts dry. The basin needs none of this.
  float wet = 1.;
  if (water < .5) wet = smoothstep(.40, .56, fbm(p * .38 + 3.) + .16 * fbm(p * 2.6) + tone * .25);
  // Boards that run toward the back, sealed with oil. They shine a little, and there is no puddle on them.
  vec3 boards = vec3(0.);
  if (uBoards > .5 && r > 5.7) {
    float seam, plank = floor(p.x / .26), joint = p.y / 3.1 + h1(vec2(plank, 6.)) * 5.;
    boards = timber(p, .26, floor(joint), seam);
    float end = min(fract(joint), 1. - fract(joint)) * 3.1, w = fwidth(p.y);
    boards *= (1. - .75 * smoothstep(.004 + w, .003, end) * smoothstep(.05, .01, w)) * .82;
    wet = clamp(.34 + (boards.r - .2) * .9 - seam * .3, 0., 1.);
    relief *= .3;
  }
  // Seen from the water, the whole floor is under it, so the picture has no gaps.
  wet = mix(wet, 1., uOther.y);
  float rough = mix(.60, .06 - .05 * uOther.y, wet), window = uOther.x * max(water, uOther.y);

  vec2 n = relief * .030 * (1. - wet);
  n += (vec2(ns(p * 2. + uT * .25), ns(p * 2. - uT * .2)) - .5) * mix(.0025, .006, water);
  vec2 slope = water > 0. ? slopeAt(p) : vec2(0.);
  if (uWhirl > 0. && water > 0.) slope += whirlSlope(p);
  slope *= 1. - .6 * uOther.y;
  // From above, the same slope moves the mirror image further.
  n += slope * mix(.14, .42, clamp(v.y, 0., 1.));

  // Rough concrete reads a blurrier mip of the same picture.
  vec3 seen = textureLod(tReflection, gl_FragCoord.xy / uRes + n, rough * 7.).rgb;
  seen *= 1. - uBurnt.y;
  // Over there things go wrong, and the whole picture says so.
  seen = mix(seen, (seen + dot(seen, vec3(.35)) * .5) * vec3(1.35, .52, .40), window * uOther.z * .75);
  // The side of a wave that leans away from the eye mirrors more. That draws its crest.
  vec3 leaning = normalize(vec3(-slope.x, 1., -slope.y));
  float facing = dot(leaning, v);
  float fresnel = .04 + .96 * pow(1. - clamp(facing, 0., 1.), 5.);
  // Little comes back from straight below, so high shots keep a calm, dark basin under the words.
  float k = mix(.16, 1., wet) * (.10 + .90 * fresnel);
  // A window to the other system does not depend on where one stands.
  k = mix(k, max(k, .34 + .5 * uOther.y), window);
  vec3 bumped = normalize(vec3(relief.x * 1.4 * (1. - wet), 1., relief.y * 1.4 * (1. - wet)));
  vec3 albedo = vec3(.155, .15, .145) * clamp(1. + tone * 2.4, .2, 1.8) * (1. - wet * .62) * (1. - water * .75);
  if (uBoards > .5 && r > 5.7) albedo = boards;
  // The bottom of the basin is flat, so the baked light is right as it is.
  vec3 lit = water > .5 ? lightFrom(bakedAt(vL), vP) + struck(vP, up) : relit(bakedAt(vL), up, bumped);
  vec3 c = albedo * (lit + blaze(vP, bumped) + torch(vP, bumped)) + seen * k;
  // Clear water: the more one looks down into it, the more of the shaft below comes through.
  if (water > .5 && uDeep > 0. && window < .99 && uWhirl < .99) {
    float clear = (1. - fresnel) * (1. - window) * (1. - uWhirl);
    c += shaftBelow(p, refract(-v, normalize(leaning + vec3(n.x, 0., n.y) * 1.5), .75)) * clear;
  }
  // A slope that turns the mirrored view upward catches the light overhead: the moon in the oculus,
  // and the ring below it in the colour of the system. Calm water turns nothing, so it stays dark.
  float upward = max(reflect(-v, leaning).y - v.y, 0.);
  c += (uCool * .17 + uGlow * uHolo * .38) * min(upward, .5) * water;
  // The crests between the eye and a hot light glitter in its colour. A light of this hall has no place
  // in the picture of the other one.
  if (uBlaze.w > .004 && wet > .1 && window < .99) {
    vec3 to = normalize(uBlaze.xyz - vP);
    vec3 crest = normalize(vec3(-slope.x * 1.6 - n.x * 5., 1., -slope.y * 1.6 - n.y * 5.));
    c += uBlazeTint * uBlaze.w * wet * (1. - window) * pow(max(dot(reflect(-v, crest), to), 0.), 90.) * 1.6;
  }
  // So do those that lean toward the torch.
  if (uTorch.w > .004 && wet > .1) {
    vec3 to = uTorchAt - vP;
    float far = length(to);
    vec3 crest = normalize(vec3(-slope.x * 1.8 - n.x * 9., 1., -slope.y * 1.8 - n.y * 9.));
    c += TORCH * cone(-to / far) * wet * pow(max(dot(reflect(-v, crest), to / far), 0.), 24.) * 1.2;
  }
  c += band(d) * vec3(.18, .30, .60);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

/** Metres from the middle to the end of the floor, in every direction. */
const EDGE = 15.2;
/** Waves and the blur of rough concrete read the mirror picture this far above the floor on screen. */
const ABOVE = 0.07;

/**
 * The part of the screen, from below, that the floor can cover: 0 none, 1 all of it. Nobody reads the
 * mirror picture above that.
 */
export function floorOnScreen(camera: THREE.PerspectiveCamera, scratch: THREE.Vector3): number {
  let top = -1;
  const steps = 24;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    // Corners of a polygon around the floor, so that nothing of the round floor is outside.
    const r = EDGE / Math.cos(Math.PI / steps);
    scratch.set(Math.sin(a) * r, 0, Math.cos(a) * r).applyMatrix4(camera.matrixWorldInverse);
    // Beside or behind the camera a place has no height on screen.
    if (scratch.z > -camera.near) continue;
    top = Math.max(top, scratch.applyMatrix4(camera.projectionMatrix).y);
  }
  return Math.min(1, Math.max(0, top * 0.5 + 0.5 + ABOVE));
}

/** How much finer the mirror picture is from down at the water. */
const CLOSE = 2.1;

const MIRROR = new THREE.Matrix4().makeScale(1, -1, 1);

/** Worn concrete with puddles, and the water in the basin. Both mirror the hall. */
export class Floor {
  readonly mesh: THREE.Mesh;
  readonly water = new Water(seededRandom(5));
  private readonly target = new THREE.WebGLRenderTarget(4, 4, {
    type: THREE.HalfFloatType,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
  });
  private readonly mirror = new THREE.PerspectiveCamera();
  private readonly resolution = new THREE.Vector2(1, 1);
  private readonly scratch = new THREE.Vector3();
  private scale = 1;
  private finer = 1;

  private readonly material: THREE.ShaderMaterial;

  constructor(
    private readonly uniforms: Uniforms,
    assets: HallAssets,
  ) {
    this.mirror.matrixAutoUpdate = false;
    this.mirror.matrixWorldAutoUpdate = false;
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        ...uniforms,
        ...assets.textures,
        tReflection: { value: this.target.texture },
        uRes: { value: this.resolution },
        tWater: this.water.surface,
      },
      side: THREE.DoubleSide,
      vertexShader: surfaceVertex(),
      fragmentShader: fragment,
    });
    this.mesh = new THREE.Mesh(assets.parts.floor, this.material);
  }

  /** Lies in another building from now on: its shape there, and the light that falls on it. */
  wear({ parts, textures }: HallAssets): void {
    if (this.mesh.geometry === parts.floor) return;
    this.mesh.geometry = parts.floor;
    Object.assign(this.material.uniforms, textures);
    this.material.uniformsNeedUpdate = true;
  }

  resize(width: number, height: number, scale: number): void {
    this.scale = scale;
    this.resolution.set(width, height);
    this.fit();
  }

  /** More pixels for the mirror picture, for as long as it fills half of the screen. */
  set close(on: boolean) {
    const finer = on ? CLOSE : 1;
    if (finer === this.finer) return;
    this.finer = finer;
    this.fit();
  }

  private fit(): void {
    const { x, y } = this.resolution;
    const scale = this.scale * this.finer;
    this.target.setSize(Math.max(2, Math.floor(x * scale)), Math.max(2, Math.floor(y * scale)));
  }

  /** Draws one thing into the mirror picture. Its kind of picture needs its own first use of a shader. */
  prime(renderer: THREE.WebGLRenderer, part: THREE.Object3D, camera: THREE.Camera): void {
    if (part === this.mesh) return;
    renderer.setRenderTarget(this.target);
    renderer.render(part, camera);
  }

  /**
   * Draws the room flipped through y = 0. The flipped view of a point lands on the same pixel as
   * its reflection, so the floor can read this picture with plain screen coordinates.
   */
  reflect(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    hide: THREE.Object3D[],
  ): void {
    const { mirror, uniforms } = this;
    mirror.matrixWorld.multiplyMatrices(MIRROR, camera.matrixWorld);
    mirror.matrixWorldInverse.multiplyMatrices(camera.matrixWorldInverse, MIRROR);
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    mirror.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    mirror.layers.mask = camera.layers.mask;

    const px = uniforms.uPx.value;
    uniforms.uPx.value = px * this.scale * this.finer;
    const gone = [this.mesh, ...hide].filter((o) => o.visible);
    for (const o of gone) o.visible = false;
    const { target } = this;
    target.scissorTest = true;
    target.scissor.set(
      0,
      0,
      target.width,
      Math.ceil(target.height * floorOnScreen(camera, this.scratch)),
    );
    renderer.setRenderTarget(target);
    renderer.render(scene, mirror);
    for (const o of gone) o.visible = true;
    uniforms.uPx.value = px;
  }
}
