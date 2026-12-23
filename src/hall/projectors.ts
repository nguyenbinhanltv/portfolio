import * as THREE from "three";
import { HALL, MAX_NODES, RISING, WORKING } from "./shaders";
import { HAND, SHADE_GLSL } from "./shade";
import { HEART_GLSL } from "./heart";
import type { Layout } from "./shapes";
import { ADDITIVE, list, type Uniforms } from "./uniforms";

/** Each shape is lit from three places on its ring. See `lampOver`. */
const LAMPS_EACH = 3;
/** Seconds for a projector to find a shape, and to let go of it. */
const FINDS = 0.55;
const LETS_GO = 0.16;
/** On an upright phone the beams are long and pass behind other shapes, so they are fainter. */
const FAINT: Record<Layout, number> = { wide: 1, tall: 0.5, side: 0.8 };

const vertex = /* glsl */ `
${HALL}
${RISING}
${SHADE_GLSL}
${HEART_GLSL}
attribute vec2 aBeam; // number of the shape, and which of its lamps
uniform vec4 uAim[${MAX_NODES}]; // where the shape hangs, and how much of the light is on
uniform float uTall[${MAX_NODES}], uLit[${MAX_NODES}], uAway;
uniform vec4 uPlan, uReach[${MAX_NODES}];
varying vec3 vAt; // x metres across, y along, z metres from the middle to the edge
varying vec4 vState;
varying float vSeed;
varying vec4 vHand; // share of the way, metres to the side, how much it takes, metres of the way
void main() {
  int k = int(aBeam.x + .5);
  vec4 aim = uAim[k], s = uN[k];
  // Straight above the shape on the ring, and a little to both sides.
  vec3 from = lampOver(aim.xyz, aBeam.y);
  // It follows a shape that comes back all the way down to the water, and draws it up.
  float under = sunk(k, aim.y, uTall[k]), pulls = smoothstep(0., .5, under);
  vec3 to = aim.xyz - vec3(0., under, 0.);
  float t = position.y;
  vec3 p = mix(from, to, t), way = normalize(to - from), see = normalize(cameraPosition - p);
  float wide = mix(.045, .46, t);
  p += normalize(cross(way, see)) * position.x * wide;
  // Both grow evenly along the way, so their ratio is straight even inside a slanted triangle.
  vAt = vec3(position.x * wide, t, wide);
  vSeed = aBeam.x * 7.3 + aBeam.y * 2.1;
  // Without power there is no light. When a shape falls, its lamps stutter and go out.
  float lives = 1. - smoothstep(.02, .75, s.y);
  lives *= s.y > .02 && s.y < .75 ? step(.45, h1(vec2(floor(uT * 26.), aBeam.x + 3.))) : 1.;
  float on = aim.w * lives * mains(from) * mix(.12, 1., uLit[k]) * smoothstep(.25, 0., uAway);
  // A lamp lights up as the pulse comes by its shape.
  if (uBeat.y > 0.) on *= 1. + 1.3 * uReach[k].y * beatAt(uReach[k].x);
  // Close to the eye it would only be fog, and there is no light on paper.
  on *= smoothstep(2.2, 5., distance(cameraPosition, aim.xyz)) * smoothstep(1.5, 0., uPlan.w);
  // Seen along its own way it has no side to show.
  on *= 1. - pow(abs(dot(way, see)), 6.);
  vState = vec4(s.x, s.z, pulls, on);
  vHand = vec4(0.);
  if (uShade[k] > 0.) {
    vec3 beside;
    float along = passes(from, to, beside);
    vHand = vec4(along, dot(beside, normalize(cross(way, see))), uShade[k], distance(from, to));
  }
  gl_Position = on > .003 ? projectionMatrix * viewMatrix * vec4(p, 1.) : vec4(2., 2., 2., 1.);
}`;

const fragment = /* glsl */ `
${HALL}
${WORKING}
varying vec3 vAt;
varying vec4 vState;
varying float vSeed;
varying vec4 vHand;
const float HAND = ${HAND.toFixed(2)};
void main() {
  float u = vAt.x / vAt.z, t = vAt.y, across = 1. - u * u;
  // How much of the cone the eye looks through. It thins out as it opens.
  float light = sqrt(max(across, 0.)) * smoothstep(0., .35, across) * pow(.05 / (vAt.z + .02), .55);
  // The picture is made of many fine rays that all start in the lamp, and damp air drifts through them.
  float rays = ns(vec2(u * 15. + vSeed * 9., uT * .5 + vSeed)) * .6 + ns(vec2(u * 34. + vSeed * 5., uT * .8)) * .4;
  float damp = .8 + .4 * ns(vec2(vAt.x * 4. + vSeed * 3., t * 5. + uT * .22));
  light *= mix(.25, 1.75, smoothstep(.2, .8, rays)) * damp;
  // It ends in the shape, not in front of it or behind.
  light *= smoothstep(1., .80, t) * smoothstep(0., .01, t);
  // The lamp itself.
  light += exp(-t * 60.) * pow(max(across, 0.), 2.) * 2.;
  // A hand in the light: rays that meet it end there. Farther down the edge of its shadow gets softer.
  if (vHand.z > .004) {
    float wide = mix(.045, .46, vHand.x), size = HAND / wide, past = (t - vHand.x) * vHand.w;
    float round = length(vec2(vAt.x - vHand.y, past)), soft = .08 + .10 * max(past, 0.);
    float under = (1. - smoothstep(size - soft, size + soft, abs(u - vHand.y / wide))) * smoothstep(-.02, .04, past);
    light *= 1. - .96 * vHand.z * max(under, 1. - smoothstep(HAND - .03, HAND + .02, round));
    // The light that it stops lies on its upper edge.
    light += vHand.z * 1.3 * exp(-pow((round - HAND) * 26., 2.)) * smoothstep(.02, -HAND, past) * sqrt(max(across, 0.));
  }
  vec3 tint = mix(working(vState.x), vec3(1., .55, .16), vState.y);
  // While it pulls something out of the water, light runs up along it.
  float runs = .5 + .5 * sin(t * 34. + uT * 15.);
  light *= mix(.30 + .75 * min(vState.x, 1.) + .35 * vState.y, 1.9 + 1.5 * runs * runs, vState.z);
  gl_FragColor = vec4(tint * light * uHolo * vState.w * .34, 0.);
}`;

/** The light from the ring in which the shapes hang. */
export class Projectors {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  /** Where each one points, and how much of its light is on. */
  readonly aims = list(MAX_NODES, () => new THREE.Vector4());

  constructor(private readonly uniforms: Uniforms) {
    const quads = MAX_NODES * LAMPS_EACH;
    // Enough steps along the way, because its width is bent toward the eye at every one.
    const strip = new THREE.PlaneGeometry(2, 1, 1, 6).translate(0, 0.5, 0);
    const each = strip.attributes.position!.count;
    const position = new Float32Array(quads * each * 3);
    const beam = new Float32Array(quads * each * 2);
    const index: number[] = [];
    for (let q = 0; q < quads; q++) {
      position.set(strip.attributes.position!.array, q * each * 3);
      const own = [Math.floor(q / LAMPS_EACH), (q % LAMPS_EACH) - (LAMPS_EACH - 1) / 2];
      for (let v = 0; v < each; v++) beam.set(own, (q * each + v) * 2);
      index.push(...Array.from(strip.index!.array, (i) => i + q * each));
    }
    strip.dispose();
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
    geometry.setAttribute("aBeam", new THREE.BufferAttribute(beam, 2));
    geometry.setIndex(index);
    this.mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        side: THREE.DoubleSide,
        uniforms: { ...uniforms, uAim: { value: this.aims } },
        vertexShader: vertex,
        fragmentShader: fragment,
      }),
    );
    this.mesh.frustumCulled = false;
  }

  /**
   * One system goes and another one comes: each lamp lets go, turns while it is dark, and finds its new
   * shape once that has gathered. The first time they go on one after another, ahead of the shapes.
   */
  step(dt: number, count: number, layout: Layout): void {
    const { uC, uMix, uForm } = this.uniforms;
    let seen = false;
    this.aims.forEach((aim, i) => {
      const home = uC.value[i]!;
      const there = i < count;
      const same = aim.x === home.x && aim.y === home.y && aim.z === home.z;
      if (!same && aim.w === 0) aim.set(home.x, home.y, home.z, 0);
      const turn = i / Math.max(count - 1, 1);
      const ready = there && same && uMix.value > 0.62 && uForm.value * 2.2 > turn * 0.7 + 0.1;
      aim.w = THREE.MathUtils.clamp(aim.w + (ready ? dt / FINDS : -dt / LETS_GO), 0, FAINT[layout]);
      seen ||= aim.w > 0;
    });
    this.mesh.visible = seen;
  }
}
