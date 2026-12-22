import * as THREE from "three";
import type { Quality } from "./quality";
import { AIR_LIGHT } from "./shaders";
import { list, type Uniforms } from "./uniforms";

const LEVELS = 5;

const vertexShader = /* glsl */ `
varying vec2 vU;
void main() {
  vU = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}`;

const downFragment = /* glsl */ `
varying vec2 vU;
uniform sampler2D tSource;
uniform vec2 uTexel;
uniform float uFirst;
void main() {
  vec3 c = texture2D(tSource, vU).rgb * 4.;
  c += texture2D(tSource, vU + uTexel).rgb + texture2D(tSource, vU + uTexel * vec2(-1, 1)).rgb;
  c += texture2D(tSource, vU + uTexel * vec2(1, -1)).rgb + texture2D(tSource, vU - uTexel).rgb;
  c /= 8.;
  if (uFirst > .5) c = min(c * smoothstep(.16, 1.1, max(c.r, max(c.g, c.b))), vec3(6.));
  gl_FragColor = vec4(c, 1.);
}`;

const upFragment = /* glsl */ `
varying vec2 vU;
uniform sampler2D tSource, tBase;
uniform vec2 uTexel;
void main() {
  vec3 c = vec3(0.);
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
    c += texture2D(tSource, vU + vec2(x, y) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.);
  gl_FragColor = vec4(c / 16. * .85 + texture2D(tBase, vU).rgb, 1.);
}`;

const airFragment = /* glsl */ `
${AIR_LIGHT}
varying vec2 vU;
uniform sampler2D tDepth;
uniform mat4 uUnproject, uCamera;
void main() {
  vec4 q = uUnproject * vec4(vec3(vU, texture2D(tDepth, vU).r) * 2. - 1., 1.);
  vec3 p = q.xyz / q.w;
  float l = length(p);
  vec3 eye = uCamera[3].xyz, ray = mat3(uCamera) * (p / l);
  // The air lights up with the room.
  gl_FragColor = vec4(airLight(eye, ray, min(l, 45.)) * smoothstep(6., 34., uWave), 1.);
}`;

const lensFragment = /* glsl */ `
varying vec2 vU;
uniform sampler2D tScene, tBloom, tAirLight;
uniform vec2 uAirTexel;
uniform float uT, uAspect;
vec3 film(vec3 x) {
  x *= .92;
  return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.);
}
void main() {
  vec2 q = vU - .5;
  float e = length(q * vec2(min(uAspect, 1.6), 1.));
  vec2 split = q * e * e * .0018;
  vec3 c = vec3(texture2D(tScene, vU + split).r, texture2D(tScene, vU).g, texture2D(tScene, vU - split).b);

  c += texture2D(tBloom, vU).rgb * .15;
  // Averaging sixteen taps hides the grain of the beam samples.
  vec3 air = vec3(0.);
  for (float x = -1.5; x < 2.; x++) for (float y = -1.5; y < 2.; y++)
    air += texture2D(tAirLight, vU + vec2(x, y) * uAirTexel).rgb;
  c += air / 16.;
  c *= 1. - smoothstep(.35, 1.05, e) * .72;
  c = film(c * 1.12);
  c = mix(c, c * c * (3. - 2. * c), .35);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
  float grain = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233)) + floor(uT * 24.) * 3.7) * 43758.5453) - .5;
  gl_FragColor = vec4(c + grain * .045 * (1. - c * .6), 1.);
}`;

const target = (options: THREE.RenderTargetOptions = {}) =>
  new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...options });

const material = <U extends Record<string, THREE.IUniform>>(uniforms: U, fragmentShader: string) =>
  new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    depthTest: false,
    depthWrite: false,
  }) as THREE.ShaderMaterial & { uniforms: U };

/** Light in the air, bloom, then one lens pass: fringe, vignette, film curve, grain. */
export class Post {
  readonly main: THREE.WebGLRenderTarget;
  private readonly downs = list(LEVELS, () => target());
  private readonly ups = list(LEVELS - 1, () => target());
  private readonly airLight = target();
  private readonly quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly down = material(
    {
      tSource: { value: null as THREE.Texture | null },
      uTexel: { value: new THREE.Vector2() },
      uFirst: { value: 0 },
    },
    downFragment,
  );
  private readonly up = material(
    {
      tSource: { value: null as THREE.Texture | null },
      tBase: { value: null as THREE.Texture | null },
      uTexel: { value: new THREE.Vector2() },
    },
    upFragment,
  );
  private readonly air;
  private readonly lens;

  constructor(uniforms: Uniforms, quality: Quality) {
    this.main = target({
      depthBuffer: true,
      samples: quality.msaa,
      depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType),
    });
    this.air = material(
      {
        ...uniforms,
        tDepth: { value: this.main.depthTexture },
        uUnproject: { value: new THREE.Matrix4() },
        uCamera: { value: new THREE.Matrix4() },
      },
      airFragment,
    );
    this.quad.frustumCulled = false;
    this.lens = material(
      {
        tScene: { value: this.main.texture },
        tBloom: { value: this.ups[0]!.texture },
        tAirLight: { value: this.airLight.texture },
        uAirTexel: { value: new THREE.Vector2() },
        uT: uniforms.uT,
        uAspect: { value: 1 },
      },
      lensFragment,
    );
  }

  resize(width: number, height: number): void {
    const half = (n: number, times: number) => Math.max(2, n >> times);
    this.main.setSize(width, height);
    this.downs.forEach((t, i) => t.setSize(half(width, i + 1), half(height, i + 1)));
    this.ups.forEach((t, i) => t.setSize(half(width, i + 1), half(height, i + 1)));
    const w = Math.max(2, Math.floor(width / 3));
    const h = Math.max(2, Math.floor(height / 3));
    this.airLight.setSize(w, h);
    this.lens.uniforms.uAirTexel.value.set(1 / w, 1 / h);
    this.lens.uniforms.uAspect.value = width / height;
  }

  render(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera): void {
    const { down, up, air, lens } = this;
    air.uniforms.uUnproject.value.copy(camera.projectionMatrixInverse);
    air.uniforms.uCamera.value.copy(camera.matrixWorld);
    this.pass(renderer, air, this.airLight);
    let source = this.main;
    this.downs.forEach((t, i) => {
      down.uniforms.tSource.value = source.texture;
      down.uniforms.uTexel.value.set(1 / source.width, 1 / source.height);
      down.uniforms.uFirst.value = i ? 0 : 1;
      this.pass(renderer, down, t);
      source = t;
    });
    for (let i = LEVELS - 2; i >= 0; i--) {
      up.uniforms.tSource.value = source.texture;
      up.uniforms.tBase.value = this.downs[i]!.texture;
      up.uniforms.uTexel.value.set(1 / source.width, 1 / source.height);
      source = this.ups[i]!;
      this.pass(renderer, up, source);
    }
    this.pass(renderer, lens, null);
  }

  private pass(
    renderer: THREE.WebGLRenderer,
    shader: THREE.ShaderMaterial,
    to: THREE.WebGLRenderTarget | null,
  ): void {
    this.quad.material = shader;
    renderer.setRenderTarget(to);
    renderer.render(this.quad, this.camera);
  }
}
