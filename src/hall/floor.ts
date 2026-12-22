import * as THREE from "three";
import { HALL, PLAIN_VERTEX } from "./shaders";
import { list, type Uniforms } from "./uniforms";

const RIPPLES = 6;

const fragment = /* glsl */ `
${HALL}
varying vec3 vP, vN;
uniform sampler2D tReflection;
uniform vec2 uRes;
uniform vec4 uRipple[${RIPPLES}]; // x, z, start time, strength
void main() {
  float d = length(vP - CENTRE);
  if (d > uWave) discard;
  vec3 v = normalize(cameraPosition - vP);
  vec2 p = vP.xz;
  vec2 g = abs(fract(p / 2.4 + .5) - .5) * 2.4;
  float joint = 1. - smoothstep(.0, .028, min(g.x, g.y));
  float wet = smoothstep(.30, .62, fbm(p * .42 + 3.) + .12 * fbm(p * 3.));
  float rough = mix(.62, .05, wet) + .12 * ns(p * 9.) * (1. - wet);

  vec2 n = (vec2(ns(p * 5.), ns(p * 5. + 7.)) - .5) * .010 * (1. - wet);
  n += (vec2(ns(p * 2. + uT * .25), ns(p * 2. - uT * .2)) - .5) * .0035;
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
  float k = mix(.10, .95, wet) * (.30 + .70 * fresnel) * (1. - joint * .8);
  vec3 up = vec3(0., 1., 0.);
  vec3 c = vec3(.030, .033, .036) * (.6 + .8 * fbm(p * 2.2)) * (1. - wet * .6) * (doorLight(vP, up) + modelLight(vP, up));
  c += seen * k + band(d) * vec3(.33, .48, .6);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

const MIRROR = new THREE.Matrix4().makeScale(1, -1, 1);

/** A wet floor with almost no colour of its own. What you see is the reflection. */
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

  constructor(private readonly uniforms: Uniforms) {
    this.mirror.matrixAutoUpdate = false;
    this.mirror.matrixWorldAutoUpdate = false;
    this.mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(27, 60).rotateX(-Math.PI / 2).translate(0, 0, -9),
      new THREE.ShaderMaterial({
        uniforms: {
          ...uniforms,
          tReflection: { value: this.target.texture },
          uRes: { value: this.resolution },
          uRipple: { value: this.ripples },
        },
        vertexShader: PLAIN_VERTEX,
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
