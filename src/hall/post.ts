import * as THREE from "three";
import { AROUND_DROPS, Drops, DROPS } from "./drops";
import type { Iris } from "./iris";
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

const lensVertex = /* glsl */ `
${AROUND_DROPS}
varying vec2 vU;
void main() {
  vU = aroundDrops(uv);
  gl_Position = vec4(vU * 2. - 1., 0., 1.);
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
  gl_FragColor = vec4(airLight(eye, ray, min(l, 45.)) * smoothstep(6., 34., uWave) + rising(eye, ray, l), 1.);
}`;

/** How far a point is out of focus, 0 to 1. */
const FOCUS = /* glsl */ `
uniform sampler2D tDepth;
uniform float uFocus, uSoft, uWide;
uniform vec2 uClip; // near and far plane
uniform vec2 uSharp; // where it begins to blur behind the system, and where it is softest
uniform vec4 uAim; // what is in focus: its middle, and how far it reaches
float blurAt(vec2 uv) {
  float z = uClip.x * uClip.y / (uClip.y - texture2D(tDepth, uv).r * (uClip.y - uClip.x));
  float off = z - uFocus;
  // The system is about 5 m deep, so 3 m to the front stay sharp. There is only water and floor there,
  // which soften faster than the walls behind it.
  // With the iris open, the sharp part is only as deep as one service.
  vec2 deep = mix(off > 0. ? uSharp : vec2(3., 8.), vec2(.9, off > 0. ? 5.5 : 3.5), uWide);
  return uSoft * smoothstep(deep.x, deep.y, abs(off));
}
// Traffic and wires glow without depth. They mark themselves in alpha, dust is too faint to count.
// With the iris open, only what belongs to the service in focus may stay sharp.
float free(float alpha, vec2 uv) {
  float marked = clamp((alpha - 1.06) * 12., 0., 1.);
  return 1. - marked * (1. - uWide * smoothstep(1., 1.4, length((uv - uAim.xy) / uAim.zw)));
}`;

/** Half size picture for the disc below. Alpha says how much of it may spread, colour is weighted by it. */
const halfFragment = /* glsl */ `
${FOCUS}
varying vec2 vU;
uniform sampler2D tScene;
uniform vec2 uTexel;
void main() {
  // The sharpest of four neighbours decides, so light on the edge of a bead does not leak out.
  float a = min(blurAt(vU + uTexel), blurAt(vU - uTexel));
  a = min(a, min(blurAt(vU + uTexel * vec2(1, -1)), blurAt(vU + uTexel * vec2(-1, 1))));
  vec4 c = texture2D(tScene, vU);
  a *= free(c.a, vU);
  // Capped, or single lamps on the ring would flicker as they pass between samples.
  gl_FragColor = vec4(min(c.rgb, vec3(8.)) * a, a);
}`;

/** A disc of samples. Sharp ones count for nothing, so the system leaves no halo. */
const softFragment = /* glsl */ `
#define TAPS 16
varying vec2 vU;
uniform sampler2D tHalf;
uniform vec2 uReach;
void main() {
  vec4 sum = texture2D(tHalf, vU);
  // Pixels on the system gather the background around them, for the full-size edge to blend with.
  float radius = sum.a > .02 ? sum.a : 1.;
  for (int i = 0; i < TAPS; i++) {
    float a = float(i) * 2.39996, r = sqrt((float(i) + .5) / float(TAPS));
    sum += texture2D(tHalf, vU + vec2(cos(a), sin(a)) * r * radius * uReach);
  }
  gl_FragColor = vec4(sum.rgb / max(sum.a, 1e-4), min(sum.a, 1.));
}`;

/**
 * Averaging four by four samples hides the grain of the beam. One texel for each corner between them,
 * so that a single smooth read gives the lens the average around any point.
 */
const gatherFragment = /* glsl */ `
varying vec2 vU;
uniform sampler2D tAirLight;
uniform vec2 uAirSize;
void main() {
  vec2 corner = (vU * (uAirSize + 1.) - .5) / uAirSize, one = 1. / uAirSize;
  vec3 c = texture2D(tAirLight, corner + one).rgb + texture2D(tAirLight, corner - one).rgb;
  c += texture2D(tAirLight, corner + one * vec2(1, -1)).rgb + texture2D(tAirLight, corner + one * vec2(-1, 1)).rgb;
  gl_FragColor = vec4(c * .25, 1.);
}`;

const lensFragment = /* glsl */ `
${FOCUS}
${DROPS}
varying vec2 vU;
uniform sampler2D tScene, tBloom, tGathered, tSoft;
uniform vec2 uAirSize, uHalfSize;
uniform float uT, uAspect, uVeil;
uniform vec4 uBurnt;
uniform vec2 uBurntAt;
uniform vec3 uRush; // the point that the camera flies to, and how far the picture is drawn out
vec3 film(vec3 x) {
  x *= .92;
  return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.);
}
/** Fire eats the colour of the picture, from one memory outward. Ink on paper is left. */
vec3 inked(vec3 c) {
  float ink = dot(c, vec3(.2126, .7152, .0722));
  vec3 left = vec3(1.02, 1., .955) * mix(ink, ink * ink * (3. - 2. * ink), .5);
  if (uBurnt.x > .999) return left;
  vec2 q = (vU - uBurntAt) * vec2(uAspect, 1.);
  float ragged = sin(q.x * 23. + 2. * sin(q.y * 17.)) * sin(q.y * 29. + 2. * sin(q.x * 13.)) + .5 * sin(q.x * 71. + q.y * 57.);
  float ahead = length(q) - uBurnt.x * (uAspect + 1.) + .035 * ragged;
  c = mix(left, c, smoothstep(-.012, .012, ahead));
  return c + vec3(1., .42, .1) * (exp(-abs(ahead) * 60.) * .9 + exp(-abs(ahead) * 14.) * .22) * smoothstep(0., .04, uBurnt.x);
}
void main() {
  vec2 q = vU - .5;
  float e = length(q * vec2(min(uAspect, 1.6), 1.));
  vec2 split = q * e * e * .0018;
  vec4 here = texture2D(tScene, vU);
  vec3 c = vec3(texture2D(tScene, vU + split).r, here.g, texture2D(tScene, vU - split).b);
  if (uRush.z > 0.) {
    c = vec3(0.);
    float at = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    for (int i = 0; i < 8; i++) c += texture2D(tScene, vU + (uRush.xy - vU) * uRush.z * (float(i) + at) / 8.).rgb;
    c /= 8.;
  } else if (uSoft > 0.) {
    vec4 soft = texture2D(tSoft, vU);
    c = mix(c, soft.rgb, smoothstep(0., .3, blurAt(vU)) * free(here.a, vU) * soft.a);
  }
  if (uWet > 0) {
    vec4 drop = dropsAt(vU, uAspect);
    c = mix(c, drop.rgb, drop.a);
  }

  c += texture2D(tBloom, vU).rgb * .15;
  c += texture2D(tGathered, (vU * uAirSize + .5) / uHalfSize).rgb;
  c *= 1. - smoothstep(.35, 1.05, e) * .72;
  c = film(c * 1.12 * (1. - uVeil));
  c = mix(c, c * c * (3. - 2. * c), .35);
  if (uBurnt.x > 0.) c = inked(c);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
  float grain = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233)) + floor(uT * 24.) * 3.7) * 43758.5453) - .5;
  gl_FragColor = vec4(c + grain * .045 * (1. - c * .6), 1.);
}`;

const target = (options: THREE.RenderTargetOptions = {}) =>
  new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...options });

/**
 * For light without alpha: 4 bytes a pixel instead of 8. The blur of the bloom and the sixteen samples
 * of the air hide its coarser steps. Some phones can only draw into the larger one.
 */
const lightTarget = (compact: boolean) =>
  target(compact ? { format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type } : {});

const material = <U extends Record<string, THREE.IUniform>>(
  uniforms: U,
  fragmentShader: string,
  vertex = vertexShader,
) =>
  new THREE.ShaderMaterial({
    uniforms,
    vertexShader: vertex,
    fragmentShader,
    depthTest: false,
    depthWrite: false,
  }) as THREE.ShaderMaterial & { uniforms: U };

/** Radius of the softest blur, as a share of the picture height. About 8 px at 1620. */
const REACH = 0.005;

/** Pictures until the soft focus is back after it was off. A cut from sharp to soft would be seen. */
const REFOCUS = 100;

/** Rows of the picture that the drops on the lens show. */
const GLASS = 192;

/** Light in the air, bloom, soft focus, then one lens pass: fringe, vignette, film curve, grain. */
export class Post {
  readonly main: THREE.WebGLRenderTarget;
  /** On the glass, in front of everything. */
  readonly drops = new Drops();
  /** 0 to 1: how much of the soft focus is back. */
  private refocused = 1;
  private readonly downs;
  private readonly ups;
  private readonly airLight;
  /** The picture in small, for the drops to show. */
  private readonly glass;
  private readonly halved = target();
  private readonly blurred = target();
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
  private readonly halve;
  private readonly soft;
  private readonly gather;
  private readonly lens;
  /** The same shader again, for the few places where a drop is. */
  private readonly wetLens;
  private readonly patches = new THREE.Mesh(new THREE.InstancedBufferGeometry());
  private readonly focus;

  constructor(
    private readonly uniforms: Uniforms,
    quality: Quality,
    compact: boolean,
  ) {
    this.downs = list(LEVELS, () => lightTarget(compact));
    this.ups = list(LEVELS - 1, () => lightTarget(compact));
    this.airLight = lightTarget(compact);
    this.glass = lightTarget(compact);
    this.glass.texture.generateMipmaps = true;
    this.glass.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.main = target({
      depthBuffer: true,
      samples: quality.msaa,
      // Two bytes a sample are enough in a hall 30 m wide, as long as the camera leaves out what is
      // right in front of it. Four bytes would cost 27 MB more on a large screen.
      depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedShortType),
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
    this.focus = {
      tDepth: { value: this.main.depthTexture },
      uFocus: { value: 12 },
      uSoft: { value: 0 },
      uWide: { value: 0 },
      uAim: { value: new THREE.Vector4(0.5, 0.5, 1, 1) },
      uClip: { value: new THREE.Vector2(0.1, 90) },
      uSharp: this.uniforms.uSharp,
    };
    this.halve = material(
      {
        ...this.focus,
        tScene: { value: this.main.texture },
        uTexel: { value: new THREE.Vector2() },
      },
      halfFragment,
    );
    this.soft = material(
      { tHalf: { value: this.halved.texture }, uReach: { value: new THREE.Vector2() } },
      softFragment,
    );
    const airSize = { uAirSize: { value: new THREE.Vector2(1, 1) } };
    this.gather = material(
      { ...airSize, tAirLight: { value: this.airLight.texture } },
      gatherFragment,
    );
    const lens = {
      ...this.focus,
      ...this.drops.uniforms,
      tGlass: { value: this.glass.texture },
      tGlow: { value: this.downs[2]!.texture },
      tScene: { value: this.main.texture },
      tSoft: { value: this.blurred.texture },
      tBloom: { value: this.ups[0]!.texture },
      ...airSize,
      // In a corner of the half-size picture, which has done its work by then.
      tGathered: { value: this.halved.texture },
      uHalfSize: { value: new THREE.Vector2(1, 1) },
      uT: uniforms.uT,
      uVeil: uniforms.uVeil,
      uRush: uniforms.uRush,
      uBurnt: uniforms.uBurnt,
      uBurntAt: uniforms.uBurntAt,
      uAspect: { value: 1 },
    };
    this.wetLens = material(lens, lensFragment, lensVertex);
    this.lens = material({ ...lens, uWet: { value: 0 } }, lensFragment, lensVertex);
    this.patches.material = this.wetLens;
    const { index, attributes } = this.quad.geometry;
    this.patches.geometry.setIndex(index);
    this.patches.geometry.setAttribute("position", attributes.position!);
    this.patches.geometry.setAttribute("uv", attributes.uv!);
    this.patches.frustumCulled = false;
  }

  /** Builds all shaders, so that the first frame does not wait for them. */
  compile(renderer: THREE.WebGLRenderer): Promise<unknown> {
    const { halve, soft, air, gather, down, up, lens } = this;
    return Promise.all(
      [halve, soft, air, gather, down, up, lens].map((shader) => {
        this.quad.material = shader;
        renderer.setRenderTarget(shader === lens ? null : this.halved);
        return renderer.compileAsync(this.quad, this.camera);
      }),
    );
  }

  /** Every shader once, each into a picture like the one it draws later. */
  passes(renderer: THREE.WebGLRenderer): (() => void)[] {
    const { halve, soft, air, gather, down, up, lens } = this;
    const all = [
      () => this.pass(renderer, halve, this.halved),
      () => this.pass(renderer, soft, this.blurred),
      () => this.pass(renderer, air, this.airLight),
      () => this.pass(renderer, gather, this.halved),
      () => this.pass(renderer, down, this.downs[0]!),
      () => this.pass(renderer, up, this.ups[0]!),
      () => {
        this.pass(renderer, lens, null);
        // Nobody should see this half-made picture.
        renderer.clear();
      },
    ];
    return all.map((pass) => () => {
      // After a resize the depth picture has to grow with the main one. If a shader reads it first,
      // three.js keeps its old size, and nothing can be drawn into the main one any more.
      renderer.setRenderTarget(this.main);
      pass();
    });
  }

  resize(width: number, height: number, samples: number): void {
    if (this.main.samples !== samples) {
      this.main.samples = samples;
      // Gives the old buffers back. three.js makes new ones on the next use.
      this.main.dispose();
    }
    const half = (n: number, times: number) => Math.max(2, n >> times);
    this.main.setSize(width, height);
    this.downs.forEach((t, i) => t.setSize(half(width, i + 1), half(height, i + 1)));
    this.ups.forEach((t, i) => t.setSize(half(width, i + 1), half(height, i + 1)));
    const w = Math.max(2, Math.floor(width / 3));
    const h = Math.max(2, Math.floor(height / 3));
    this.airLight.setSize(w, h);
    this.glass.setSize(Math.max(2, Math.round((GLASS * width) / height)), GLASS);
    this.drops.uniforms.uFine.value = GLASS / height;
    for (const t of [this.halved, this.blurred]) t.setSize(half(width, 1), half(height, 1));
    this.halve.uniforms.uTexel.value.set(1 / width, 1 / height);
    this.gather.uniforms.uAirSize.value.set(w, h);
    this.lens.uniforms.uHalfSize.value.set(this.halved.width, this.halved.height);
    this.lens.uniforms.uAspect.value = width / height;
  }

  /**
   * `focus` is the distance to the system, or to what the `iris` is on. With `soft` off, everything stays
   * sharp.
   */
  render(
    renderer: THREE.WebGLRenderer,
    camera: THREE.PerspectiveCamera,
    focus: number,
    soft: boolean,
    iris?: Iris,
    onto: THREE.WebGLRenderTarget | null = null,
  ): void {
    const { down, up, air, gather, lens, halved, airLight } = this;
    this.focus.uClip.value.set(camera.near, camera.far);
    const wide = iris?.open ?? 0;
    this.focus.uFocus.value = focus + (this.uniforms.uIris.value.x - focus) * wide;
    this.focus.uWide.value = wide;
    if (iris) this.focus.uAim.value.copy(iris.aim);
    const reach = REACH * (1 + 0.5 * wide);
    this.soft.uniforms.uReach.value.set((reach * halved.height) / halved.width, reach);
    // The wireframe has no depth to focus on, so the lens settles while the surfaces arrive.
    this.refocused = soft ? Math.min(1, this.refocused + 1 / REFOCUS) : 0;
    this.focus.uSoft.value =
      this.refocused * THREE.MathUtils.smoothstep(this.uniforms.uWave.value, 20, 50);
    if (this.focus.uSoft.value > 0) {
      this.pass(renderer, this.halve, this.halved);
      this.pass(renderer, this.soft, this.blurred);
    }
    air.uniforms.uUnproject.value.copy(camera.projectionMatrixInverse);
    air.uniforms.uCamera.value.copy(camera.matrixWorld);
    this.pass(renderer, air, airLight);
    halved.viewport.set(0, 0, airLight.width + 1, airLight.height + 1);
    this.pass(renderer, gather, halved);
    halved.viewport.set(0, 0, halved.width, halved.height);
    if (this.drops.uniforms.uWet.value > 0) {
      down.uniforms.tSource.value = this.main.texture;
      down.uniforms.uTexel.value.set(0.3 / this.glass.width, 0.3 / this.glass.height);
      down.uniforms.uFirst.value = 0;
      this.pass(renderer, down, this.glass);
    }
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
    this.pass(renderer, lens, onto);
    const drops = this.drops.uniforms.uWet.value;
    if (!drops) return;
    // Over the finished picture, only where the drops are.
    this.patches.geometry.instanceCount = drops;
    const clears = renderer.autoClear;
    renderer.autoClear = false;
    renderer.render(this.patches, this.camera);
    renderer.autoClear = clears;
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
