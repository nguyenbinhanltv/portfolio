import * as THREE from "three";
import type { HallAssets } from "./assets";
import { HALL_FRAGMENT, SURFACE, SURFACE_VERTEX } from "./shaders";
import { list, type Uniforms } from "./uniforms";

const RIPPLES = 6;

const fragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
uniform sampler2D tReflection;
uniform vec2 uRes;
uniform vec4 uRipple[${RIPPLES}]; // x, z, start time, strength
void main() {
  float d = length(vP - CENTRE);
  if (d > uWave) discard;
  vec3 up = vec3(0., 1., 0.), v = normalize(cameraPosition - vP);
  vec2 p = vP.xz;
  float r = length(p), water = step(r, 5.3);

  float tone = texture2D(tTone, p * .21).r - .5;
  vec2 relief = texture2D(tRelief, p * .21).rg - .5;
  // Puddles lie in the wide, low parts and leave the worn parts dry.
  float puddle = fbm(p * .38 + 3.) + .16 * fbm(p * 2.6) + tone * .25;
  float wet = max(smoothstep(.40, .56, puddle), water);
  float rough = mix(.60, .06, wet);

  vec2 n = relief * .030 * (1. - wet);
  n += (vec2(ns(p * 2. + uT * .25), ns(p * 2. - uT * .2)) - .5) * mix(.0025, .006, water);
  for (int i = 0; i < ${RIPPLES}; i++) {
    float t = uT - uRipple[i].z;
    if (t > 0. && t < 4.) {
      vec2 q = p - uRipple[i].xy;
      float l = length(q) + 1e-3, front = t * 1.7;
      n += q / l * sin((l - front) * 16.) * exp(-abs(l - front) * 3.2 - t * 1.1) * uRipple[i].w * .022;
    }
  }

  // Rough concrete reads a blurrier mip of the same picture.
  vec3 seen = textureLod(tReflection, gl_FragCoord.xy / uRes + n, rough * 7.).rgb;
  float fresnel = .04 + .96 * pow(1. - max(v.y, 0.), 5.);
  // Little comes back from straight below, so high shots keep a calm, dark basin under the words.
  float k = mix(.16, 1., wet) * (.10 + .90 * fresnel);
  vec3 bumped = normalize(vec3(relief.x * 1.4 * (1. - wet), 1., relief.y * 1.4 * (1. - wet)));
  vec3 albedo = vec3(.155, .15, .145) * clamp(1. + tone * 2.4, .2, 1.8) * (1. - wet * .62) * (1. - water * .75);
  vec3 c = albedo * relit(bakedAt(vL), up, bumped) + seen * k;
  c += band(d) * vec3(.18, .30, .60);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

const MIRROR = new THREE.Matrix4().makeScale(1, -1, 1);

/** Worn concrete with puddles, and the water in the basin. Both mirror the hall. */
export class Floor {
  readonly mesh: THREE.Mesh;
  private readonly target = new THREE.WebGLRenderTarget(4, 4, {
    type: THREE.HalfFloatType,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
  });
  private readonly mirror = new THREE.PerspectiveCamera();
  private readonly ripples = list(RIPPLES, () => new THREE.Vector4(0, 0, -99, 0));
  private readonly resolution = new THREE.Vector2(1, 1);
  private next = 0;
  private scale = 1;

  constructor(
    private readonly uniforms: Uniforms,
    assets: HallAssets,
  ) {
    this.mirror.matrixAutoUpdate = false;
    this.mirror.matrixWorldAutoUpdate = false;
    this.mesh = new THREE.Mesh(
      assets.parts.floor,
      new THREE.ShaderMaterial({
        uniforms: {
          ...uniforms,
          ...assets.textures,
          tReflection: { value: this.target.texture },
          uRes: { value: this.resolution },
          uRipple: { value: this.ripples },
        },
        side: THREE.DoubleSide,
        vertexShader: SURFACE_VERTEX,
        fragmentShader: fragment,
      }),
    );
  }

  resize(width: number, height: number, scale: number): void {
    this.scale = scale;
    this.resolution.set(width, height);
    this.target.setSize(
      Math.max(2, Math.floor(width * scale)),
      Math.max(2, Math.floor(height * scale)),
    );
  }

  ripple(x: number, z: number, at: number, strength: number): void {
    this.ripples[this.next++ % RIPPLES]!.set(x, z, at, strength);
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

    const px = uniforms.uPx.value;
    uniforms.uPx.value = px * this.scale;
    for (const o of [this.mesh, ...hide]) o.visible = false;
    renderer.setRenderTarget(this.target);
    renderer.render(scene, mirror);
    for (const o of [this.mesh, ...hide]) o.visible = true;
    uniforms.uPx.value = px;
  }
}
