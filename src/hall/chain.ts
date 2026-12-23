import { BOX_VARYINGS, boxVertex } from "./boxes";
import { HALL_FRAGMENT, SURFACE } from "./shaders";

/**
 * Three columns of linked blocks in the vault, one for each chain. All of them slide down into the floor by
 * one place at a time, while the machine over them puts a new one on top. The numbers are the same as in
 * art/vault.py.
 */
export const CHAINS = {
  /** Where the columns stand: degrees from the back wall, and metres from the middle. */
  stands: [
    [-60, 10.4],
    [-22, 11],
    [16, 10.4],
  ],
  /** Metres from one block to the next, how high a block is, and the lower edge of the first. */
  spacing: 1.1,
  block: 0.82,
  foot: 0.05,
  /** How high the frame hangs that reads the blocks. */
  reader: 3.55,
  /** Blocks that each chain adds in a second. No two of them have the same rhythm. */
  pace: [0.21, 0.55, 0.34],
  /** The part of its time that a block moves. For the rest it stands. */
  slide: 0.42,
} as const;

const f = (x: number) => x.toFixed(3);

/** How far the chain has grown: whole blocks, and how much of the present step is done. */
const GROWN = /* glsl */ `
uniform float uRan;
float grown(float chain) { return uRan * (chain < .5 ? ${f(CHAINS.pace[0])} : chain < 1.5 ? ${f(CHAINS.pace[1])} : ${f(CHAINS.pace[2])}) + chain * .37; }
float slid(float g) { float t = clamp(fract(g) / ${f(CHAINS.slide)}, 0., 1.); return t * t * (3. - 2. * t); }`;

/** Whoever stands on place n takes the next lower one, and is called n - 1 from then on. */
const move = /* glsl */ `
  float chain = floor(aShape.w * .5), g = grown(chain), s = slid(g);
  float place = floor((at.y - ${f(CHAINS.foot)}) / ${f(CHAINS.spacing)} + .01);
  at.y -= s * ${f(CHAINS.spacing)};
  vec3 rise = (high - low) * ${f(CHAINS.spacing / CHAINS.block)} * s;
  low = max(low - rise, 0.); high = max(high - rise, 0.);
  vC = vec4(aShape.w, mod(place + floor(g), 512.), s, place);`;

const centre = ([deg, r]: readonly [number, number]) => {
  const a = (deg * Math.PI) / 180;
  return `vec2(${f(Math.sin(a) * r)}, ${f(-Math.cos(a) * r)})`;
};

/** A visitor who walks around the basin passes behind the columns. The one before the camera makes way. */
const MAKES_WAY = /* glsl */ `
bool inTheWay(vec3 p) {
  vec2 c = ${centre(CHAINS.stands[0])};
  if (distance(p.xz, ${centre(CHAINS.stands[1])}) < distance(p.xz, c)) c = ${centre(CHAINS.stands[1])};
  if (distance(p.xz, ${centre(CHAINS.stands[2])}) < distance(p.xz, c)) c = ${centre(CHAINS.stands[2])};
  return distance(p.xz, c) < 2.6 && h1(floor(gl_FragCoord.xy)) >= smoothstep(3.4, 5., distance(cameraPosition.xz, c));
}`;

const TINTS = /* glsl */ `
vec3 tintOf(float chain) { return chain < .5 ? vec3(.40, .60, 1.) : chain < 1.5 ? vec3(.28, .95, .88) : vec3(.70, .48, 1.); }`;

const fragment = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${TINTS}
${MAKES_WAY}
${BOX_VARYINGS}
uniform float uAlive;
void main() {
  float d = reached(vP);
  if (d > uWave || inTheWay(vP)) discard;
  vec3 n = normalize(vN);
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, n, inside); return; }
  vec3 light = lightFrom(amounts(vA), vP) + struck(vP, n) + blaze(vP, n) + torch(vP, n) * 1.3 + caustics(vP, n) * CAUSTICS;
  float power = mains(vP), chain = floor(vC.x * .5 + .01), link = step(.5, mod(vC.x + .01, 2.));
  vec3 tint = tintOf(chain), c;
  // What the reader has seen glows a little, what is new still has the heat of the machine.
  float above = vP.y - ${f(CHAINS.reader)}, read = smoothstep(.25, -.25, above) * mix(.25, 1., uAlive), fresh = smoothstep(7.2, 10.4, vP.y);
  float scan = exp(-above * above * 26.) * (.35 + .65 * uAlive);
  if (link > .5) {
    c = vec3(.26, .27, .29) * light * (.7 + .6 * abs(n.x));
    c += power * tint * (.10 + .75 * read) * smoothstep(.4, 1., 1. - abs(vQ.x) / vSize.x * 2.);
  } else {
    float top = step(.7, abs(n.y));
    bool front = vQ.z < .002 || vQ.z > vSize.z - .002;
    vec2 q = top > .5 ? vec2(vQ.x, vQ.z - vSize.z * .5) : vec2(front ? vQ.x : vQ.z - vSize.z * .5, vQ.y - vSize.y * .5);
    vec2 half_ = top > .5 ? vSize.xz * .5 : vec2((front ? vSize.x : vSize.z) * .5, vSize.y * .5);
    vec2 e = half_ - abs(q), w = fwidth(q) + .0005;
    float edge = min(e.x, e.y);
    // A frame, a groove, and in the middle the content: cells that are different in every block.
    float frame = smoothstep(.085 + w.x, .085 - w.x, edge), groove = smoothstep(.018 + w.x, .006, abs(edge - .10));
    vec2 k = q / .078, cell = floor(k), g = abs(fract(k) - .5);
    float h = h1(cell + vC.y * 17.3 + (front ? 0. : 41.)), far = smoothstep(.55, 1.3, max(w.x, w.y) / .078);
    float field = smoothstep(.12, .135, edge) * (1. - top);
    float dot_ = mix(smoothstep(.40, .30, max(g.x, g.y)) * step(.56, h), .28, far);
    c = vec3(.105, .112, .13) * (.86 + .28 * h1(vec2(vC.y, chain))) * light * mix(1., 1.55, frame);
    // In bright light the cells are dark, as if they were cut into it. In the dark they shine.
    c *= 1. - field * (.38 + .50 * dot_);
    c = mix(c, c * .2, groove);
    float lit = .20 + .85 * read + .9 * fresh * uAlive;
    c += power * tint * field * dot_ * lit * mix(.6, 1.3, h);
    c += power * tint * groove * (.34 + 1.5 * read + 1.3 * fresh * uAlive);
    // The light of the reader slides over it.
    c += power * tint * scan * (.55 + field * dot_ * 2.6) * (1. - top);
  }
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;

export const CHAIN_BOXES = [boxVertex(move, GROWN), fragment] as const;

/** The frames that read, and the machines over them. */
export const CHAIN_RACKS = /* glsl */ `
${HALL_FRAGMENT}
${SURFACE}
${TINTS}
${MAKES_WAY}
${GROWN}
uniform float uAlive;
varying vec2 vF;
void main() {
  float d = reached(vP);
  if (d > uWave || inTheWay(vP)) discard;
  float inside = drawing(vP);
  if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
  vec3 n = normalize(vN), stored = bakedAt(vL);
  vec3 c = vec3(.085, .09, .10) * (lightFrom(stored, vP) + blaze(vP, n) + torch(vP, n) * 1.3 + caustics(vP, n) * CAUSTICS);
  if (vF.x > -.5) {
    float chain = floor(vF.y * .5 + .001), outside = floor(mod(vF.y + .001, 2.)), g = grown(chain), at = fract(vF.x + .001);
    vec3 tint = tintOf(chain);
    // Inside a line of light that flares while a block goes through. Outside it runs once around for each.
    float flare = sin(3.14159 * slid(g)) * uAlive;
    float round_ = (floor(vF.x + .001) + at) / 4., done = step(round_, fract(g));
    float glow = outside < .5 ? 1.2 + 2.6 * flare : .22 + 1.5 * done;
    c += tint * mains(vP) * glow * mix(.05, 1., uAlive);
    // Nobody reads: a red light at one corner is all that is left.
    c += vec3(1., .12, .05) * (1. - uAlive) * mains(vP) * step(.92, at) * (.6 + .6 * sin(uT * 3.1));
  }
  c += band(d) * vec3(.30, .50, 1.);
  gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}`;
