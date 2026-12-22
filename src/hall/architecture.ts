import * as THREE from "three";
import type { SystemDef } from "../content/types";
import { AIR_GLSL, type Air } from "./air";
import type { Quality } from "./quality";
import { DOT_FRAGMENT, HALL, MAX_LINKS, MAX_NODES } from "./shaders";
import { placeNode, sampleSystem, seededRandom, type Random } from "./shapes";
import { ADDITIVE, list, type Uniforms } from "./uniforms";

const matterVertex = /* glsl */ `
${HALL}
${AIR_GLSL}
attribute vec3 aFrom;
attribute float aOwner;
attribute vec4 aSeed;
uniform vec3 uC[${MAX_NODES}];
uniform float uMix, uPx, uForm, uSize;
varying vec4 vC;
void main() {
  int k = int(aOwner + .5);
  vec4 s = uN[k];
  vec3 c = uC[k];
  vec3 rd = aSeed.xyz - .5;

  // Changing system: staggered left to right, thrown outward on the way.
  float delay = clamp((aFrom.x + 5.) / 10., 0., 1.) * .45 + aSeed.x * .2;
  float t = clamp((uMix - delay) / .35, 0., 1.);
  float e = t * t * (3. - 2. * t);
  float mid = 4. * e * (1. - e);
  // More instances make the shape bigger, overload makes it shiver.
  vec3 l = (position - c) * (1. + .13 * max(s.w - 1., 0.));
  l += normalize(l + 1e-3) * s.z * .10 * aSeed.y * (1. + sin(uT * 9. + aSeed.x * 40.));
  vec3 p = mix(aFrom, c + l, e) + rd * mid * vec3(1.4, 2.2, 3.);
  p.y += mid * .5 * aSeed.w;

  // First arrival: condensing out of the air.
  float f = clamp(uForm * 1.35 - aSeed.w * .35, 0., 1.);
  f = 1. - pow(1. - f, 3.);
  p = mix(vec3(rd.x * 13., .2 + aSeed.y * 7., rd.z * 9.), p, f);

  // Node down: the shape falls and lies on the floor.
  float down = clamp(s.y * 1.5 - aSeed.x * .5, 0., 1.);
  down *= down;
  vec3 ground = vec3(c.x + rd.x * 2.4 * (.4 + aSeed.w), .02 + aSeed.y * .05, c.z + rd.z * 2.4 * (.4 + aSeed.w));
  p = mix(p, ground, down);

  float w = uT * .8;
  p += vec3(sin(w + position.y * 4. + aSeed.x * 6.), sin(w * 1.3 + position.z * 4. + aSeed.y * 6.), sin(w * .7 + position.x * 4. + aSeed.z * 6.)) * .010;
  vec2 push = airAt(p);
  p.xy += push * (.6 + .9 * aSeed.w) * (1. - down);
  float moved = length(push);

  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.2, uSize * (.6 + aSeed.z * .9) * uPx / -mv.z);

  vec3 col = mix(vec3(.60, .82, 1.), vec3(1., .55, .16), s.z);
  col = mix(col, vec3(1., .13, .05), smoothstep(.1, .7, s.y));
  col = mix(col, vec3(1.), clamp(moved * 1.6 + mid * .5, 0., .75));
  float twinkle = .55 + .45 * step(.93, h1(vec2(aSeed.x * 91., floor(uT * 3. + aSeed.y * 9.))));
  vec3 n = normalize(l + 1e-3);
  float lit = .16 + .30 * max(n.y, 0.) + .26 * max(-n.z, 0.) + .10 * max(n.x, 0.);
  lit += .80 * pow(aSeed.w, 4.) * twinkle + moved * 1.2 + mid * .35 + s.x * .16;
  vC = vec4(col, lit * mix(1., .45, down) * smoothstep(0., .25, uForm) * .62);
}`;

/** position holds three random numbers: role and visibility, start along the link, jitter. */
const packetVertex = /* glsl */ `
${AIR_GLSL}
attribute float aLink;
uniform vec3 uA[${MAX_LINKS}], uB[${MAX_LINKS}];
uniform vec2 uF[${MAX_LINKS}]; // x flow, y async
uniform float uT, uMix, uPx, uForm;
varying vec4 vC;
void main() {
  int k = int(aLink + .5);
  vec3 a = uA[k], b = uB[k];
  bool rail = position.x < .42;
  float t = rail ? position.y : fract(position.y + uT * mix(.42, .24, uF[k].y) * (.8 + .4 * position.z));
  vec3 p = mix(a, b, t);
  float arc = sin(t * 3.1416);
  p.y += arc * .22;
  p.z += arc * .5;
  p += vec3(position.z - .5, fract(position.z * 7.3) - .5, fract(position.z * 13.7) - .5) * (rail ? .012 : .075);
  p.xy += airAt(p) * .8;
  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.2, (rail ? .014 : .034) * uPx / -mv.z);
  float vis = rail ? .13 : step((position.x - .42) / .58, clamp(uF[k].x * .22, 0., 1.)) * 1.15;
  vis *= smoothstep(0., .08, t) * smoothstep(1., .92, t) * step(.01, length(a - b));
  vC = vec4(mix(vec3(.75, .9, 1.), vec3(.95, .98, 1.), position.z), vis * smoothstep(.6, 1., uMix) * smoothstep(.7, 1., uForm));
}`;

const dustVertex = /* glsl */ `
uniform float uT, uPx, uSlit;
varying vec4 vC;
void main() {
  vec3 p = position;
  p.x += sin(uT * .13 + p.z) * .5;
  p.y = mod(p.y - uT * .05, 8.);
  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1., .022 * uPx / -mv.z);
  vC = vec4(.75, .88, 1., exp(-p.x * p.x * .09) * .34 * uSlit * smoothstep(1., 4., -mv.z));
}`;

const fillRandom = (random: Random, count: number, size: number) =>
  Float32Array.from({ length: count * size }, random);

function points(
  attributes: Record<string, THREE.BufferAttribute>,
  vertexShader: string,
  uniforms: THREE.ShaderMaterialParameters["uniforms"],
) {
  const geometry = new THREE.BufferGeometry();
  for (const [name, attribute] of Object.entries(attributes))
    geometry.setAttribute(name, attribute);
  const material = new THREE.ShaderMaterial({
    ...ADDITIVE,
    uniforms,
    vertexShader,
    fragmentShader: DOT_FRAGMENT,
  });
  const cloud = new THREE.Points(geometry, material);
  cloud.frustumCulled = false;
  return cloud;
}

/** The system in the middle of the hall: its nodes, the traffic between them, and the dust. */
export class Architecture {
  readonly group = new THREE.Group();
  readonly dust: THREE.Points;
  readonly flow = list(MAX_LINKS, () => new THREE.Vector2());
  private readonly random = seededRandom(7);
  private readonly from: THREE.BufferAttribute;
  private readonly to: THREE.BufferAttribute;
  private readonly owner: THREE.BufferAttribute;
  private readonly starts = list(MAX_LINKS, () => new THREE.Vector3());
  private readonly ends = list(MAX_LINKS, () => new THREE.Vector3());

  constructor(
    private readonly uniforms: Uniforms,
    air: Air,
    quality: Quality,
    pointSize: number,
  ) {
    const { random } = this;
    const count = quality.particles;
    this.from = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    this.to = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    this.owner = new THREE.BufferAttribute(new Float32Array(count), 1);
    const withAir = { ...uniforms, tAir: { value: air.texture } };

    const matter = points(
      {
        position: this.to,
        aFrom: this.from,
        aOwner: this.owner,
        aSeed: new THREE.BufferAttribute(fillRandom(random, count, 4), 4),
      },
      matterVertex,
      { ...withAir, uSize: { value: pointSize } },
    );
    const packets = points(
      {
        position: new THREE.BufferAttribute(fillRandom(random, quality.packets, 3), 3),
        aLink: new THREE.BufferAttribute(
          Float32Array.from({ length: quality.packets }, (_, i) => i % MAX_LINKS),
          1,
        ),
      },
      packetVertex,
      {
        ...withAir,
        uA: { value: this.starts },
        uB: { value: this.ends },
        uF: { value: this.flow },
      },
    );
    const specks = fillRandom(random, quality.dust, 3);
    for (let i = 0; i < specks.length; i += 3) {
      specks[i] = (specks[i]! - 0.5) * 13;
      specks[i + 1]! *= 8;
      specks[i + 2] = 12 - specks[i + 2]! * 42;
    }
    this.dust = points({ position: new THREE.BufferAttribute(specks, 3) }, dustVertex, uniforms);
    this.group.add(matter, packets, this.dust);
  }

  /** Rebuilds for a system. With `morph`, the current dots fly into the new shape. */
  show(def: SystemDef, portrait: boolean, morph: boolean): void {
    if (def.nodes.length > MAX_NODES || def.links.length > MAX_LINKS)
      throw new Error(`${def.slug} is too big for the hall`);
    const to = this.to.array as Float32Array;
    const from = this.from.array as Float32Array;
    if (morph) from.set(to);
    sampleSystem(def, portrait, this.random, to, this.owner.array as Float32Array);
    if (!morph) from.set(to);
    this.from.needsUpdate = this.to.needsUpdate = this.owner.needsUpdate = true;

    const centre = new Map(def.nodes.map((n) => [n.id, placeNode(n, portrait)]));
    this.uniforms.uCount.value = def.nodes.length;
    def.nodes.forEach((n, i) => {
      this.uniforms.uC.value[i]!.copy(centre.get(n.id)!);
      this.uniforms.uN.value[i]!.set(0, 0, 0, n.min);
    });
    for (let i = 0; i < MAX_LINKS; i++) {
      const link = def.links[i];
      this.starts[i]!.copy(link ? centre.get(link.from)! : this.ends[i]!.set(0, 0, 0));
      if (link) this.ends[i]!.copy(centre.get(link.to)!);
      this.flow[i]!.set(0, link?.async ? 1 : 0);
    }
  }
}
