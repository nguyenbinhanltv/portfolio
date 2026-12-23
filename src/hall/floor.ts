import * as THREE from "three";
import type { HallAssets } from "./assets";
import { HALL_FRAGMENT, SURFACE, SURFACE_VERTEX } from "./shaders";
import { seededRandom } from "./random";
import type { Uniforms } from "./uniforms";
import { BASIN, Water, WATER_GLSL } from "./water";
import { WHIRL_GLSL } from "./whirl";

const fragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${WATER_GLSL}
${WHIRL_GLSL}
uniform sampler2D tReflection;
uniform vec2 uRes;
void main() {
  float d = length(vP - CENTRE);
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
  float rough = mix(.60, .06, wet);

  vec2 n = relief * .030 * (1. - wet);
  n += (vec2(ns(p * 2. + uT * .25), ns(p * 2. - uT * .2)) - .5) * mix(.0025, .006, water);
  vec2 slope = water > 0. ? slopeAt(p) : vec2(0.);
  if (uWhirl > 0. && water > 0.) slope += whirlSlope(p);
  // From above, the same slope moves the mirror image further.
  n += slope * mix(.14, .42, clamp(v.y, 0., 1.));

  // Rough concrete reads a blurrier mip of the same picture.
  vec3 seen = textureLod(tReflection, gl_FragCoord.xy / uRes + n, rough * 7.).rgb;
  // The side of a wave that leans away from the eye mirrors more. That draws its crest.
  vec3 leaning = normalize(vec3(-slope.x, 1., -slope.y));
  float facing = dot(leaning, v);
  float fresnel = .04 + .96 * pow(1. - clamp(facing, 0., 1.), 5.);
  // Little comes back from straight below, so high shots keep a calm, dark basin under the words.
  float k = mix(.16, 1., wet) * (.10 + .90 * fresnel);
  vec3 bumped = normalize(vec3(relief.x * 1.4 * (1. - wet), 1., relief.y * 1.4 * (1. - wet)));
  vec3 albedo = vec3(.155, .15, .145) * clamp(1. + tone * 2.4, .2, 1.8) * (1. - wet * .62) * (1. - water * .75);
  // The bottom of the basin is flat, so the baked light is right as it is.
  vec3 lit = water > .5 ? lightFrom(bakedAt(vL), vP) + struck(vP, up) : relit(bakedAt(vL), up, bumped);
  vec3 c = albedo * (lit + blaze(vP, bumped) + torch(vP, bumped)) + seen * k;
  // A slope that turns the mirrored view upward catches the light overhead: the moon in the oculus,
  // and the ring below it in the colour of the system. Calm water turns nothing, so it stays dark.
  float upward = max(reflect(-v, leaning).y - v.y, 0.);
  c += (uCool * .17 + uGlow * uHolo * .38) * min(upward, .5) * water;
  // The crests between the eye and a hot light glitter in its colour.
  if (uBlaze.w > .004 && wet > .1) {
    vec3 to = normalize(uBlaze.xyz - vP);
    vec3 crest = normalize(vec3(-slope.x * 1.6 - n.x * 5., 1., -slope.y * 1.6 - n.y * 5.));
    c += uBlazeTint * uBlaze.w * wet * pow(max(dot(reflect(-v, crest), to), 0.), 90.) * 1.6;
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
          tWater: this.water.surface,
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

    const px = uniforms.uPx.value;
    uniforms.uPx.value = px * this.scale;
    for (const o of [this.mesh, ...hide]) o.visible = false;
    renderer.setRenderTarget(this.target);
    renderer.render(scene, mirror);
    for (const o of [this.mesh, ...hide]) o.visible = true;
    uniforms.uPx.value = px;
  }
}
