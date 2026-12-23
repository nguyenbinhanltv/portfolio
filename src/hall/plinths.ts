import * as THREE from "three";
import { FORM_GLSL } from "./forms/motion";
import type { FormName } from "./forms/registry";
import { MOTIONS } from "./forms/types";
import type { Cut, Order } from "./forms/worker";
import { unpack } from "./places";
import { seededRandom } from "./random";
import { HALL } from "./shaders";
import { ADDITIVE, type Uniforms } from "./uniforms";

/** Where the plinths of the workshop stand, in the order in which projects get one. The same as in art/workshop.py. */
export const PLINTHS = {
  /** Degrees around the basin, 0 is the back. */
  around: [34, -43, 70, -63, -22, 88, -83, 12, 106, -103],
  /** Metres from the middle, and to the top. */
  out: 9,
  high: 0.42,
} as const;
/** The largest that a small figure gets, in metres: as tall as a person, and no wider than its plinth. */
const [TALL, WIDE] = [1.85, 1.5];
/** Dots of a small figure. No large one has as few, so this also says for whom a form was cut. */
export const MINI = 5000;
/** Seconds that its dust needs to the middle of the room, or back. */
const WAY = 1.7;

/** A project of the Lab, and the form its dust takes. */
export interface Exhibit {
  slug: string;
  form: FormName;
}

const vertexShader = /* glsl */ `
${HALL}
attribute vec4 aFacing, aSeed;
uniform vec3 uStandAt;
uniform float uScale, uKind, uGone, uPx, uEmbers, uThere;
varying vec4 vC;
${FORM_GLSL}
void main() {
  vec3 n;
  float part, faint;
  // Nobody turns a knob for the small ones: they walk, or change their size, by themselves.
  float knob = abs(uKind - ${MOTIONS.indexOf("walk")}.) < .5 ? uT * .24 : .5 - .5 * cos(uT * .22);
  vec3 large = posed(position * ${unpack(32767).toFixed(1)}, aFacing, uKind, knob, aSeed.x, n, part, faint);
  // What is lit in the middle came from here, dot by dot.
  float t = clamp(uGone * 1.5 - aSeed.y * .5, 0., 1.), e = t * t * (3. - 2. * t);
  vec3 p = mix(uStandAt + large * uScale, large, e);
  float mid = 4. * e * (1. - e);
  p += vec3((aSeed.x - .5) * 1.6, 1.3 + aSeed.z * 1.4, (aSeed.w - .5) * 1.6) * mid;
  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  float wire = 1. - min(length(n), 1.), size = mix(.017, .022, mid) * uPx / -mv.z;
  gl_PointSize = max(size, 1.3);
  vec3 seen = normalize(cameraPosition - p);
  float key = wire > .5 ? 1. : .16 + .70 * max(n.y, 0.) + .55 * pow(1. - abs(dot(n, seen)), 2.);
  float ember = 1. - step(.5, abs(part - uEmbers));
  vec3 tint = mix(mix(vec3(.62, .76, 1.), uGlow, .35), vec3(1., .62, .26), ember);
  // Smaller than a pixel, a dot gives less light.
  float a = min(1., size * size / 1.69) * faint * (1. - smoothstep(.80, 1., e)) * uThere * mains(uStandAt);
  a *= smoothstep(uWave, uWave - 2., reached(uStandAt));
  vC = vec4(tint * key * (1. + mid * 1.6), a * .85);
}`;
const fragmentShader = /* glsl */ `
varying vec4 vC;
void main() {
  float r = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = vec4(vC.rgb * vC.a * smoothstep(1., .55, r), 0.);
}`;

const shadeVertex = /* glsl */ `
varying vec2 vQ;
varying vec3 vP;
void main() {
  vQ = position.xz;
  vP = (modelMatrix * vec4(position, 1.)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}`;
/** The floor was lit without them, because nobody knew how many there would be. */
const shadeFragment = /* glsl */ `
varying vec2 vQ;
void main() {
  vec2 q = max(abs(vQ) - .55, 0.);
  gl_FragColor = vec4(0., 0., 0., .72 * smoothstep(.62, .06, length(q)));
}`;

/** One small figure on its plinth. */
class Mini {
  readonly points: THREE.Points;
  readonly uniforms;
  /** 0: on its plinth. 1: in the middle of the room, as large as it gets. */
  gone = 0;

  constructor(shared: Uniforms, at: THREE.Vector3) {
    this.uniforms = {
      ...shared,
      uStandAt: { value: at },
      uScale: { value: 0.3 },
      uKind: { value: 0 },
      uGone: { value: 0 },
      uEmbers: { value: -1 },
      uThere: { value: 0 },
    };
    const geometry = new THREE.BufferGeometry();
    this.points = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: this.uniforms,
        vertexShader,
        fragmentShader,
      }),
    );
    this.points.frustumCulled = this.points.visible = false;
  }

  /** Metres that it fills on its plinth. */
  tall = 0;
  wide = 0;

  wear({ rest, facing, info }: Cut, seeds: THREE.BufferAttribute): void {
    const { geometry } = this.points;
    geometry.setAttribute("position", new THREE.BufferAttribute(rest, 4, true));
    geometry.setAttribute("aFacing", new THREE.BufferAttribute(facing, 4));
    geometry.setAttribute("aSeed", seeds);
    const scale = Math.min(TALL / info.size.tall, WIDE / info.size.wide);
    [this.tall, this.wide] = [info.size.tall * scale, info.size.wide * scale];
    this.uniforms.uScale.value = scale;
    this.uniforms.uKind.value = MOTIONS.indexOf(info.motion);
    this.uniforms.uEmbers.value = info.warm ? info.parts.indexOf(info.warm) : -1;
    this.points.visible = true;
  }
}

/** Every project of the Lab, small, on a plinth of its own. The dust of the one in view is in the middle. */
export class Plinths {
  readonly group = new THREE.Group();
  readonly exhibits: readonly Exhibit[];
  private readonly minis: Mini[];
  private readonly seeds: THREE.BufferAttribute;
  private asked = false;

  constructor(
    private readonly uniforms: Uniforms,
    exhibits: readonly Exhibit[],
    private readonly order: (order: Order) => void,
  ) {
    // The list begins with the newest, so those that find no place any more are the oldest.
    this.exhibits = exhibits.slice(0, PLINTHS.around.length);
    const random = seededRandom(29);
    this.seeds = new THREE.BufferAttribute(
      Uint8Array.from({ length: MINI * 4 }, () => random() * 255),
      4,
      true,
    );
    const shade = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: shadeVertex,
      fragmentShader: shadeFragment,
    });
    const flat = new THREE.PlaneGeometry(2.6, 2.6).rotateX(-Math.PI / 2);
    this.minis = this.exhibits.map((_, i) => {
      const at = plinthAt(i);
      const mini = new Mini(uniforms, at);
      const shadow = new THREE.Mesh(flat, shade);
      shadow.position.set(at.x, 0.012, at.z);
      shadow.rotation.y = -THREE.MathUtils.degToRad(PLINTHS.around[i]!);
      this.group.add(shadow, mini.points);
      return mini;
    });
    uniforms.uStands.value.set(this.minis.length, -1, 0);
    this.group.visible = false;
  }

  /** Has the figures cut, the first time that somebody comes near. */
  prepare(): void {
    if (this.asked) return;
    this.asked = true;
    for (const name of new Set(this.exhibits.map((e) => e.form))) this.order({ name, count: MINI });
  }

  deliver(cut: Cut): void {
    this.exhibits.forEach(({ form }, i) => {
      if (form === cut.name) this.minis[i]!.wear(cut, this.seeds);
    });
  }

  /** `shown` is the project in the middle, `there` how much of it stands. */
  step(dt: number, shown: string | undefined, still: boolean): void {
    const { value } = this.uniforms.uStands;
    this.minis.forEach((mini, i) => {
      const goal = Number(this.exhibits[i]!.slug === shown);
      const way = still ? 1 : dt / WAY;
      mini.gone += THREE.MathUtils.clamp(goal - mini.gone, -way, way);
      mini.uniforms.uGone.value = mini.gone;
      const { uThere } = mini.uniforms;
      if (mini.points.visible) uThere.value = Math.min(1, uThere.value + (still ? 1 : dt * 0.9));
      if (goal) value.y = i;
      if (value.y === i) value.z = mini.gone;
    });
  }

  /** Where each of them stands, for a pointer: the middle in the hall, and half its size in metres. */
  *places(): Generator<{ slug: string; at: THREE.Vector3; tall: number; wide: number }> {
    for (const [i, { points, uniforms, tall, wide }] of this.minis.entries()) {
      if (!points.visible) continue;
      const at = uniforms.uStandAt.value.clone();
      // The plinth counts as well.
      const height = tall + PLINTHS.high;
      at.y = height / 2;
      yield { slug: this.exhibits[i]!.slug, at, tall: height, wide: Math.max(wide, 1.3) };
    }
  }
}

/** The middle of the top of a plinth. */
export function plinthAt(i: number): THREE.Vector3 {
  const a = THREE.MathUtils.degToRad(PLINTHS.around[i]!);
  return new THREE.Vector3(
    Math.sin(a) * PLINTHS.out,
    PLINTHS.high + 0.03,
    -Math.cos(a) * PLINTHS.out,
  );
}
