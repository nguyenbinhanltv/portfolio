import * as THREE from "three";
import type { SystemDef } from "../content/types";
import { AIR_GLSL, type Air } from "./air";
import { BALANCE } from "./balance";
import { type Knob, restOf, turn } from "./forms/knob";
import { FORM_GLSL } from "./forms/motion";
import { MAX_PARTS, MOTIONS } from "./forms/types";
import type { Cut } from "./forms/worker";
import { createDust } from "./dust";
import { TOWER_GLSL } from "./tower";
import type { Quality } from "./quality";
import {
  BEAD_FRAGMENT,
  DOT_FRAGMENT,
  HALL,
  MAX_LINKS,
  MAX_NODES,
  RISING,
  WORKING,
} from "./shaders";
import { IRIS } from "./iris";
import { Outline } from "./outline";
import { pack, REACH, unpack } from "./places";
import { glassFor, Shells } from "./shells";
import { HEIGHT, NODE_TURN, nodeScale, placeNode, sampleSystem, type Layout } from "./shapes";
import { ALONG_GLSL, HEART_GLSL, WAKES_GLSL } from "./heart";
import { seededRandom, type Random } from "./random";
import { instanceOf, STACK, storey } from "./stack";
import { BEATEN, FROST, HEDGE } from "./frost";
import { berthOf, FLIGHT, NEARER } from "./standby";
import { SHADE_GLSL } from "./shade";
import { SHOCK_GLSL } from "./shock";
import { ADDITIVE, list, type Uniforms } from "./uniforms";
import { WATER_GLSL } from "./water";
import { WHIRL_GLSL } from "./whirl";

const matterVertex = /* glsl */ `
${HALL}
${AIR_GLSL}
${WORKING}
${RISING}
${SHADE_GLSL}
${STACK}
${FROST}
${IRIS}
const float REACH = ${REACH.toFixed(1)};
attribute vec3 aFrom, aRest0, aRest1;
attribute vec4 aFacing0, aFacing1;
attribute vec4 aSeed;
uniform vec3 uC[${MAX_NODES}], uBefore[${MAX_NODES}], uAfter[${MAX_NODES}];
uniform vec4 uAside[${MAX_NODES}], uCopy[${MAX_NODES}], uBreak[${MAX_NODES}], uGone[${MAX_NODES}];
uniform vec2 uCold[${MAX_NODES}];
uniform vec2 uSear, uGuest, uPause[${MAX_NODES}];
uniform float uTall[${MAX_NODES}], uLit[${MAX_NODES}], uCable[${MAX_NODES}], uOpen[${MAX_NODES}], uCharge[${MAX_NODES}];
uniform vec2 uLost[${MAX_NODES}];
uniform float uMend[${MAX_NODES}];
uniform float uMix, uPx, uForm, uSize, uAway, uCount, uShown, uTower, uStill;
// The two places a form can stand in, and how far the dots are from the first to the second.
uniform float uSwap, uParts[${MAX_PARTS}];
uniform vec2 uMotion, uEmber, uKnob;
varying vec4 vC;
${FORM_GLSL}
${TOWER_GLSL}
${WATER_GLSL}
${WHIRL_GLSL}
${SHOCK_GLSL}
${HEART_GLSL}
${WAKES_GLSL}
uniform vec4 uReach[${MAX_NODES}];
// The same arc that the traffic takes.
vec3 arc(vec3 a, vec3 b, float t) { return mix(a, b, t) + vec3(0., .22, .5) * sin(t * 3.1416); }
void main() {
  vec3 spot = position * REACH, start = aFrom * REACH, rest0 = aRest0 * REACH, rest1 = aRest1 * REACH;
  // The nodes share the dots in turn. See sampleSystem.
  int k = gl_VertexID % int(uCount);
  vec4 s = uN[k], aside = uAside[k];
  vec3 c = uC[k], first = c - vec3(aside.xy, ${NEARER.toFixed(2)} * aside.w);
  vec3 rd = aSeed.xyz - .5;
  vec3 l = spot - first;
  // A standby has taken over. Three dots in ten are what is left of the first copy.
  bool wreck = aside.z > 0. && fract(aSeed.z * 31.) < .3;
  // What was written last had not reached it yet. It lies there as well, white among the red.
  float gone = uLost[k].x, newest = l.y / max(uTall[k], .01) + .5 + (aSeed.x - .5) * .22 - 1. + gone;
  bool lost = !wreck && aside.z > 0. && gone > .02 && newest > 0.;
  // Once the log of the first copy can be read, they come home: the lowest first, as a glass fills.
  float home = lost ? clamp((uLost[k].y - (newest / (gone + .11) * .88 + aSeed.w * .12) * ${(1 - FLIGHT).toFixed(2)}) / ${FLIGHT.toFixed(2)}, 0., 1.) : 0.;
  vec3 now = c;
  wreck = wreck || lost;
  if (wreck) {
    c = first;
    s.y = aside.z * (1. - home);
  }

  // Changing system: staggered left to right, thrown outward on the way.
  float delay = clamp((start.x + 5.) / 10., 0., 1.) * .45 + aSeed.x * .2;
  float t = clamp((uMix - delay) / .35, 0., 1.);
  float e = t * t * (3. - 2. * t);
  float mid = 4. * e * (1. - e);
  float drop = 0.;
  // One instance is lost: its dots fall, and all others stay. up: how high they are in their layer.
  float lone = 0., up = 0., whole0 = s.y, frost = 0.;
  if (s.w > 1.) {
    // One layer of the stack for every instance.
    float whole = floor(s.w), grow = s.w - whole, size = uTall[k];
    vec2 mine = storey(instanceOf(aSeed.y, whole), s.w);
    vec3 there = vec3(l.x, mine.x * size + l.y * mine.y, l.z);
    if (!wreck && uGone[k].y > 0. && instanceOf(aSeed.y, whole) == uGone[k].x) lone = uGone[k].y;
    up = l.y / size + .5;
    if (uCold[k].x + uCold[k].y > 0.) frost = coldOf(uCold[k], instanceOf(aSeed.y, whole));
    if (grow > 0. && instanceOf(aSeed.y, whole + 1.) == whole) {
      // This dot goes over to the new one: through a narrow neck into a drop, which flattens into
      // the next layer.
      vec2 next = storey(whole, s.w);
      vec3 layer = vec3(l.x, l.y * next.y, l.z);
      vec3 round = normalize(l + 1e-3) * size * .27 * (.8 + .2 * aSeed.w);
      layer = mix(round, layer, smoothstep(.5, .95, grow));
      layer.y += next.x * size;
      float over = smoothstep(0., 1., clamp(grow * 2.2 - aSeed.x * .8, 0., 1.));
      drop = smoothstep(0., .25, grow) * smoothstep(1., .6, grow) * over;
      there = mix(there, layer, over);
      there.xz *= 1. - .8 * sin(3.14159 * over);
      // Autoscaling still takes its share from every instance, from the lost one out of the water.
      lone *= 1. - over;
      frost = mix(frost, coldOf(uCold[k], whole), over);
    }
    l = there;
  }
  s.y = max(s.y, lone);
  frost = smoothstep(0., .45, frost) * (1. - s.y);
  // A hand puts the shape back into its outline, from the bottom up.
  float mend = 0.;
  if (lone > 0. && uGone[k].z > 0.) {
    mend = clamp((uGone[k].z * 1.4 - up - aSeed.x * .1) / .3, 0., 1.);
    s.y *= 1. - smoothstep(0., .3, mend);
  }
  if (uMend[k] > 0. && !wreck) {
    float up = (l.y / (uTall[k] > 0. ? uTall[k] : 1.2) + .5) / (1. + .1 * max(s.w - 1., 0.));
    mend = clamp((uMend[k] * 1.4 - up - aSeed.x * .1) / .3, 0., 1.);
    s.y *= 1. - smoothstep(0., .3, mend);
  }
  // A queue that is left out: its rings are pulled into one hard line between the services on both
  // sides. One ring stays around it as a collar, in the place where the queue was.
  float cable = 0., contact = 0., behind = 0., jump = 0., ring = -1., past = 0.;
  vec3 side = vec3(0.);
  vec4 breaker = uBreak[k];
  if (uCable[k] > 0.) {
    vec3 axis = vec3(${Math.cos(NODE_TURN).toFixed(4)}, 0., ${(-Math.sin(NODE_TURN)).toFixed(4)});
    float q = dot(l, axis) / (uTall[k] * 2.78) + .5, u = clamp(q * .72 + aSeed.y * .28, 0., 1.);
    cable = smoothstep(0., 1., clamp(uCable[k] * 1.7 - abs(u - .5) * 1.4, 0., 1.));
    side = normalize(l - axis * dot(l, axis) + 1e-3);
    contact = step(aSeed.w, .16);
    behind = contact > 0. ? step(.5, aSeed.y) : step(.5, u);
    // A breaker makes two plates of the collar, one on each end. Open, they stand apart.
    vec2 gap = (.045 * breaker.x + .30 * breaker.y) / max(vec2(distance(uBefore[k], c), distance(c, uAfter[k])), .5);
    float t = contact > 0. ? 1. - behind : fract(u * 1.9999);
    vec3 line = behind < .5 ? arc(uBefore[k], c, t * (1. - gap.x)) : arc(c, uAfter[k], mix(gap.y, 1., t));
    past = contact > 0. ? 0. : behind < .5 ? (t - 1.) * distance(uBefore[k], c) : t * distance(c, uAfter[k]);
    line += side * mix(.022, uTall[k] * mix(.27, .22 * mix(1., sqrt(aSeed.x), .8), breaker.x), contact);
    if (uPause[k].x > 0. && aSeed.w > .19 && aSeed.w < .38) {
      // Callers that back off: four rings toward the service, each twice as far away as the one before,
      // like the pauses between their tries.
      ring = floor(aSeed.z * 3.999);
      line = arc(c, uAfter[k], .10 + .066 * exp2(ring));
      // Across the cable, but always turned halfway toward the visitor, or they would look like knots.
      vec3 see = normalize(cameraPosition - c), way = normalize(uAfter[k] - c);
      vec3 along = normalize(way - see * dot(way, see)) * .86 + see * .5;
      vec3 over = normalize(cross(along, vec3(.3, .9, .1)));
      side = over * cos(aSeed.y * 6.2832) + cross(along, over) * sin(aSeed.y * 6.2832);
      line += side * uTall[k] * mix(.025, .13 + .035 * ring, uPause[k].x) * mix(1., sqrt(aSeed.x), .25);
      behind = 1.;
    }
    if (breaker.z > .01 && aSeed.w > .16 && aSeed.w < .19) {
      // The spark from plate to plate, on a new crooked way many times a second.
      jump = breaker.z;
      vec2 kink = vec2(floor(aSeed.x * 7.), floor(uT * 22.));
      line = mix(arc(uBefore[k], c, 1. - gap.x), arc(c, uAfter[k], gap.y), aSeed.x);
      line += (vec3(h1(kink), h1(kink + 3.7), h1(kink + 8.1)) - .5) * .16 * sin(aSeed.x * 3.1416);
    }
    l = mix(l, line - c, cable);
  }
  // Too much for a store: it trembles harder and harder, and embers leave it upward.
  float sear = abs(float(k) - uSear.x) < .5 ? uSear.y : 0., ember0 = 0.;
  if (sear > 0.) {
    l += (vec3(h1(vec2(aSeed.x * 71., floor(uT * 24.))), h1(vec2(aSeed.y * 71., floor(uT * 24.))), h1(vec2(aSeed.z * 71., floor(uT * 24.)))) - .5) * .035 * sear * sear;
    if (aSeed.w > 1. - .10 * sear && s.y < .1) {
      float t = fract(uT * (.35 + .4 * aSeed.x) + aSeed.y * 9.), a = aSeed.z * 6.2832 + t * 3.;
      // Drawn together by their own draught, then they wander.
      l.xz = l.xz * mix(.8, .28, sqrt(t)) + vec2(cos(a), sin(a)) * (.05 + .20 * t * aSeed.x);
      l.y += .2 + t * (.9 + 1.5 * aSeed.x);
      ember0 = 1. - t;
    }
  }
  float tall0 = uTall[k];
  // The pulse after an outage: it swells from the middle, twice.
  // At a bare cable it gets stuck in the collar, which swells and glows until it is through, or not.
  float beat = 0.;
  vec2 jam = vec2(0.);
  if (uBeat.y > 0. && !wreck) {
    beat = cable > .5 ? passing(uReach[k], past) : wakes(uReach[k], length(l));
    jam = cable * stuck(uReach[k]) * vec2(contact > 0. ? 1. : exp(-past * past * 5.), 1.);
    l *= 1. + .11 * beat * (1. - cable);
    l += side * jam.x * mix(.05, .16 * (.6 + .8 * aSeed.x), contact);
  }
  // Overload makes it shiver.
  l += (cable > 0. ? vec3(0.) : normalize(l + 1e-3)) * s.z * .10 * aSeed.y * (1. + sin(uT * 9. + aSeed.x * 40.));
  // Before lightning: some of its dots stand on end, in threads that rise from the top toward the sky.
  float hair = 0.;
  if (uCharge[k] > 0. && tall0 > 0. && !wreck && aSeed.w > .70 && aSeed.w < .95) {
    vec2 root = (floor(l.xz / .10) + .5) * .10;
    float own = h1(root * 7.3 + float(k)), up = aSeed.x;
    hair = smoothstep(0., .25, uCharge[k] * 1.25 - fract(aSeed.z * 13.)) * step(.42, own);
    vec3 thread = vec3(root, 0.).xzy;
    thread.y = tall0 * (.5 + .1 * max(s.w - 1., 0.)) + up * uCharge[k] * (.10 + .55 * own * own);
    thread.xz += (root * .35 + vec2(sin(uT * 7. + own * 40.), cos(uT * 6. + own * 30.)) * .05) * up * up;
    l = mix(l, thread, hair);
  }
  vec3 p = mix(start, c + l, e) + rd * mid * vec3(1.4, 2.2, 3.);
  p.y += mid * .5 * aSeed.w;

  // First arrival: every node winds up out of the basin as a strand of its own, one after another,
  // in the order a request meets them.
  float turn = float(k) / max(uCount - 1., 1.);
  float rise = clamp(uForm * 2.2 - turn * .7 - aSeed.w * .5, 0., 1.);
  float f = rise * rise * (3. - 2. * rise);
  float spin = turn * 5.4 + aSeed.x * .8 + f * 4.5;
  float wide = mix(2.7, .7, smoothstep(0., .7, f)) + (aSeed.y - .5) * mix(.9, .3, f);
  vec3 strand = vec3(cos(spin) * wide, .04 + f * c.y, sin(spin) * wide);
  p = mix(strand, p, smoothstep(.3, 1., f));

  // Leaving the work behind: the shapes drift apart, and one dot in twelve stays in the air.
  float away = clamp(uAway * 1.4 - aSeed.w * .4, 0., 1.);
  away = away * away * (3. - 2. * away);
  vec3 drift = vec3(rd.x * 15., 1. + aSeed.y * 8., rd.z * 10.) + sin(uT * .2 + aSeed.zxy * 6.) * .3;
  // In the Lab they gather again, as the form of a project.
  float shown = clamp(uShown * 1.5 - aSeed.y * .5, 0., 1.);
  shown = shown * shown * (3. - 2. * shown);
  vec3 skinward = vec3(0.);
  float part = 0., ember = 0., flight = 0., wire = 0., faint = 1.;
  if (uShown > 0.) {
    // From one form to the next they leave side by side, never all at once.
    float swap = clamp(uSwap * 1.6 - aSeed.x * .25 - clamp((rest0.x + 2.5) / 5., 0., 1.) * .35, 0., 1.);
    swap = swap * swap * (3. - 2. * swap);
    vec3 body = vec3(0.);
    if (swap < 1.) {
      body = posed(rest0, aFacing0, uMotion.x, uKnob.x, aSeed.x, skinward, part, faint);
      ember = 1. - step(.5, abs(part - uEmber.x));
    }
    if (swap > 0.) {
      vec3 facing;
      float other, left;
      body = mix(body, posed(rest1, aFacing1, uMotion.y, uKnob.y, aSeed.x, facing, other, left), swap);
      skinward = mix(skinward, facing, swap);
      ember = mix(ember, 1. - step(.5, abs(other - uEmber.y)), swap);
      faint = mix(faint, left, swap);
      if (swap > .5) part = other;
    }
    flight = 4. * swap * (1. - swap);
    body += rd * flight * vec3(1.2, 1.5, 1.8);
    wire = 1. - min(length(skinward), 1.);
    drift = mix(drift, body, shown);
  }
  // In About they go up as a tower, storey by storey.
  float built = 0., warm = 0., level = 0.;
  if (uTower > 0.) {
    vec3 wall;
    vec3 place = tower(aSeed, uT, wall, level, warm);
    built = clamp(uTower * 2.6 - level * .2 - aSeed.y * .4, 0., 1.);
    built = built * built * (3. - 2. * built);
    drift = mix(drift, place, built);
    skinward = mix(skinward, wall, built);
  }
  p = mix(p, drift, away);
  shown *= away;
  built *= away;
  float stands = max(shown, built);

  // Dots above the level of the glass are idle: smaller and dimmer.
  float tall = uTall[k], height = tall > 0. ? (spot.y - first.y) / tall + .5 : 0.;
  // The filled part has depth: bright at its surface, darker toward the bottom.
  float depth = tall > 0. ? clamp(s.x - height, 0., 1.) : 0.;
  float idle = tall > 0. ? smoothstep(-.02, .03, height - s.x) * (1. - s.y) * e * f : .4;
  idle *= 1. - cable;
  depth *= 1. - cable;

  // Node down: the shape falls and lies on the floor.
  float down = clamp(s.y * 1.5 - aSeed.x * .5, 0., 1.);
  down *= down;
  vec3 ground = vec3(c.x + rd.x * 2.4 * (.4 + aSeed.w), .02 + aSeed.y * .05, c.z + rd.z * 2.4 * (.4 + aSeed.w));
  float wet = 0., shed = 1., stirred = 0., adrift = 0., inward = 0., core = 0.;
  if (down > 0.) {
    if (uWhirl > 0.) {
      vec3 place = whirl(aSeed, core);
      adrift = clamp(uWhirl * 1.6 - fract(aSeed.w * 23.) * .6, 0., 1.);
      adrift = adrift * adrift * (3. - 2. * adrift);
      inward = place.z;
      ground.xz = mix(ground.xz, place.xy, adrift);
      // It starts at the end of an arm and goes out in the middle.
      shed = mix(1., smoothstep(0., .05, inward) * smoothstep(1., .97, inward), adrift);
      adrift *= down;
    }
    // It floats. When another shape falls, the ring throws it up once more.
    vec4 toss = thrown(ground.xz, k, fract(aSeed.z * 43.));
    ground += toss.xyz;
    ground.y += heightAt(ground.xz) * 2.2;
    stirred = toss.w * down;
  }
  if (mend > 0.) {
    // Out of the water in one turning strand, and from below into its place.
    float t = mend * mend * (3. - 2. * mend), u = 1. - t, a = aSeed.y * 6.2832 + t * 5.;
    vec3 neck = c + vec3(cos(a) * .24, -.52 * c.y, sin(a) * .24);
    vec3 under = c + vec3(rd.x * .8, -.62 * max(tall, 1.), rd.z * .8);
    // Into a gap between two others only from the side, all around.
    if (lone > 0.) under = c + vec3(l.x * 3.4, l.y - .35, l.z * 3.4);
    vec3 way = ground * (u * u * u) + neck * (3. * u * u * t) + under * (3. * u * t * t) + (c + l) * (t * t * t);
    p = mix(way, p, max(stands, away));
    down = u * u * u;
  } else if (home > 0.) {
    // Out of the water in one strand, over the rim of the standby, and down into its place.
    float t = home * home * (3. - 2. * home), u = 1. - t;
    vec3 up = vec3(mix(first.x, now.x, .35), now.y * .7, mix(first.z, now.z, .35)) + rd * .5;
    vec3 rim = now + vec3(0., tall * 1.5, 0.) + rd * vec3(.45, .2, .45);
    vec3 way = ground * (u * u * u) + up * (3. * u * u * t) + rim * (3. * u * t * t) + (now + l) * (t * t * t);
    p = mix(way, p, max(stands, away));
    down = u * u * u;
  } else if (wreck || lone > 0. || uRise[k] >= 1.) {
    p = mix(p, ground, down * (1. - stands));
  } else {
    // Back up: the dots slide together over the water, and the shape climbs out of it. What is
    // still under water waits on the surface, so it looks pulled out like a wet cloth.
    float r = uRise[k];
    float together = smoothstep(0., .36, r - aSeed.x * .1);
    float under = sunk(k, c.y, tall);
    vec3 home = c + l;
    home.y = max(home.y - under, .02 + aSeed.y * .05);
    wet = smoothstep(.5, 0., home.y) * together;
    // One dot in nine runs off again: from the lower edge back into the pool, faster and faster.
    float run = (r - .42 - aSeed.y * .34) / .2;
    if (aSeed.w > .89 && run > 0.) {
      float fall = min(run, 1.);
      home.y = mix(max(c.y - tall * .5 - under, .02), .02, fall * fall);
      // Spent drops come back unseen, in their place on the shape.
      shed *= 1. - smoothstep(.85, 1., run) + smoothstep(1.2, 1.7, run);
      if (run > 1.2) home = c + l - vec3(0., under, 0.);
    }
    p = mix(p, mix(ground, home, together), (1. - stands) * (1. - away));
    down = 1. - together;
  }

  if (mend > 0. && lone > 0. && whole0 > 0.) {
    // The rest of the stack has fallen as well, and takes the new one with it.
    float rest = clamp(whole0 * 1.5 - aSeed.x * .5, 0., 1.);
    p = mix(p, ground, rest * rest);
    down = max(down, rest * rest);
  }

  // One dot in seven draws the standby: three rings beside the store. As long as it is behind, the
  // rings stay open toward the visitor, and what they lack still hangs in the air on its way there.
  float ghost = 0., late = 0.;
  if (uCopy[k].z > 0.) {
    float own = fract(aSeed.z * 17.) * 7.;
    if (own < 1.) {
      ghost = clamp(uCopy[k].z * 1.6 - own * .6, 0., 1.);
      ghost = ghost * ghost * (3. - 2. * ghost) * (1. - away);
      vec3 beside = vec3(uCopy[k].xy, ${NEARER.toFixed(2)}), at;
      float from = (aSeed.x - .5) * 2.;
      if (abs(from) > (1. - uCopy[k].w) * .94) {
        // Over the top, from one to the other. When the store fails, nothing more gets through.
        late = 1. - s.y;
        ghost *= late;
        float t = fract(aSeed.y + uT * .32);
        at = first + beside * t + vec3(0., tall * (.52 + .42 * sin(t * 3.1416)), 0.) + rd * .05;
      } else {
        float a = from * 3.1416 + ${(Math.PI + NODE_TURN).toFixed(4)};
        at = first + beside + vec3(sin(a) * tall * .52, (floor(aSeed.y * 3.) - 1.) * tall * .46, cos(a) * tall * .52);
      }
      p = mix(p, at, ghost);
      down *= 1. - ghost;
    }
  }

  float w = uT * .8;
  // Wires stay still and fine, or they would look like rope.
  float fine = wire * shown;
  p += vec3(sin(w + spot.y * 4. + aSeed.x * 6.), sin(w * 1.3 + spot.z * 4. + aSeed.y * 6.), sin(w * .7 + spot.x * 4. + aSeed.z * 6.)) * .010 * (1. - fine) * (1. - frost);
  // The shape is made of light. Where a hand takes it away, the dots lose their hold and slip.
  float dark = shaded(k, c, p) * (1. - away) * (1. - down) * f;
  if (dark > 0.) p += (rd * .36 - vec3(0., .12 + .46 * aSeed.w * aSeed.w, 0.)) * dark * dark * (.75 + .5 * h1(vec2(aSeed.x * 51., floor(uT * 18.))));
  vec2 push = airAt(p);
  p.xy += push * (.6 + .9 * aSeed.w) * (1. - down);
  float moved = length(push);

  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  float bead = uSize * (.6 + aSeed.z * .9) * (1. - .35 * idle) * (1. - .28 * fine) * (1. - .72 * uOpen[k]) * (1. - .3 * ghost) * (1. - .38 * sear) * shed;
  // Out of focus a bead turns into a disc. The larger they get, the fewer are left, so that together
  // they cover no more than before.
  float disc = spread(-mv.z), grown = 1. + disc / max(bead, .004);
  float left = clamp((1.1 / (grown * sqrt(grown)) - fract(aSeed.x * 37. + aSeed.y * 11.)) * 10., 0., 1.);
  float soft = min(disc / .05, 1.);
  gl_PointSize = max(1.2, (bead + disc) * left * uPx / -mv.z);
  if (left < .02) gl_Position = vec4(2., 2., 2., 1.);

  if (away > .97 && fract(aSeed.z * 57.) > mix(.08, .8, smoothstep(0., .3, stands))) gl_Position = vec4(2., 2., 2., 1.);

  // Each dot is a small lit bead. The cubed offset points at the nearest face of a box.
  vec3 n = normalize(l * l * l * sign(l) * sign(l) + 1e-4);
  n = normalize(mix(n, skinward, stands) + 1e-4);
  n = normalize(mix(n, side, cable) + 1e-4);
  float key = max(n.y, 0.) * 1.05 + pow(max(dot(n, vec3(-.62, .40, .67)), 0.), 2.) * .60;
  float lamps = max(dot(n, vec3(.62, -.62, .48)), 0.);
  // Moonlight from behind catches the turning edge, which draws the outline of each shape.
  // Fourth power keeps it on the edge. Weaker away from the moon, or the shapes go flat white.
  vec3 seen = normalize(cameraPosition - p);
  float rim = pow(1. - abs(dot(n, seen)), 4.) * (.12 + .88 * max(dot(n, vec3(-.35, .75, -.55)), 0.));
  // The standby is not hurt.
  float hurt = wreck ? s.y : s.y * (1. - aside.w);
  vec3 skin = mix(mix(vec3(.62, .74, .95), working(s.x), 1. - idle), vec3(1., .55, .16), s.z);
  skin = mix(skin, vec3(1., .13, .05), smoothstep(.1, .7, hurt));
  vec3 col = skin * (.045 + key * .85 + s.x * .10) + vec3(1., .62, .30) * lamps * .30 * (1. - s.y);
  col += mix(vec3(.55, .74, 1.), skin, s.y) * rim * .95;

  col *= mix(mix(1.5, .62, smoothstep(0., .7, depth)), .45, idle);

  // A few beads shine. More of them while the node is busy, all of them while it is being moved.
  float twinkle = .5 + .5 * step(.9, h1(vec2(aSeed.x * 91., floor(uT * 3. + aSeed.y * 9.))));
  float spark = smoothstep(.955 - s.x * .05, 1., aSeed.w) * twinkle;
  col += mix(skin, vec3(1., .96, .88), .6) * (spark * 5. + mid * 1.1 + (1. - f) * .15);
  // While time stands still every dot is a small mirror. The light runs over them as one walks around.
  if (uStill > .01) {
    vec3 facet = normalize(fract(aSeed.yzx * 17.) - .5);
    float glint = pow(max(dot(facet, normalize(seen + vec3(-.35, .75, -.55))), 0.), 90.);
    col += mix(skin, vec3(1., .96, .90), .7) * glint * 12. * uStill * uStill * (1. - .6 * idle);
  }
  // Red hot in the depth, white where it is about to break.
  if (sear > 0.) {
    vec3 heat = mix(vec3(1., .17, .025), vec3(1., .46, .14), clamp(sear * 1.2 - .5 + aSeed.w * .5, 0., 1.));
    col = mix(col, heat * (.10 + 1.1 * sear * aSeed.x * aSeed.x * aSeed.x + key * .22), min(1., sear * 1.4));
    if (ember0 > 0.) col = heat * (1. + 5. * aSeed.x) * ember0;
  }
  col = mix(col, vec3(1.15), clamp(moved * 1.6, 0., .75));
  // So many dots in one drop would burn out.
  col *= 1. - .62 * drop;
  // Beyond an open breaker the cable carries nothing. Its plates glow, and the spark is blue.
  col *= 1. - .8 * cable * breaker.y * behind;
  col = mix(col, vec3(1., .30, .06) * (.3 + aSeed.x), .85 * cable * contact * breaker.y);
  // The ring that stands for the present pause is lit, and goes out as the time runs down.
  if (ring >= 0.) {
    float run = uPause[k].y - ring;
    float light = run < 0. ? .35 : run < 1. ? .6 + 3.4 * (1. - run) : .9;
    col = mix(col, vec3(.62, .82, 1.) * light * (.4 + .8 * aSeed.x), .9 * cable * uPause[k].x);
  }
  // A store answers: the near plate and the cable to the caller carry its blue.
  col = mix(col, vec3(.16, .46, 1.) * (.5 + 1.6 * aSeed.x), .85 * cable * breaker.w * (1. - behind) * (1. - jump));
  col = mix(col, vec3(1.6, 2.2, 3.2), cable * jump);
  col = mix(col, mix(vec3(.80, .88, 1.), vec3(.30, .42, 1.), aSeed.x) * (.35 + 1.5 * aSeed.z * aSeed.z), hair * .9);
  // What is on its way back glows.
  col += vec3(.60, .80, 1.) * sin(mend * 3.1416) * (.6 + 2.4 * aSeed.w * aSeed.w);
  // Along the arms they glow, the hotter the nearer they are to the middle.
  if (adrift > 0.) {
    vec3 heat = mix(vec3(1., .10, .02), vec3(1., .50, .16), clamp(inward * 1.5 - .35 + core * .25, 0., 1.));
    float glow = .10 + 1.5 * core * core * core * fract(aSeed.x * 17.) + 1.1 * smoothstep(.72, 1., inward);
    col = mix(col, heat * glow * (.8 + .4 * twinkle), adrift * .9);
  }
  // Embers glow up as the ring stirs them.
  col += vec3(1., .36, .08) * stirred * (.2 + 5. * aSeed.y * aSeed.y * aSeed.y);
  col += mix(vec3(.42, .68, 1.), vec3(1.), min(beat, 1.) * aSeed.w) * beat * (.18 + 1.7 * aSeed.w * aSeed.w) * (1. - away);
  col = mix(col, mix(vec3(1., .52, .13), vec3(1., .16, .03), jam.y) * (.5 + 2.6 * aSeed.x * aSeed.x), min(jam.x * 1.6, 1.));
  // The waterline catches the light.
  col += vec3(.62, .82, 1.) * wet * (.25 + .9 * aSeed.z);
  col *= 1. - .45 * away * (1. - stands);
  // Somebody looks through them: a fine dust on the glass is enough.
  col *= 1. - .55 * uOpen[k];
  // Lightning shows every edge, and turns the shape it hits white.
  col += vec3(.72, .85, 1.) * uFlash * (key * .7 + rim * 1.8 + 3. * aSeed.w * smoothstep(1.2, .2, distance(c, uStrike.xyz)));
  // The side that faces a hot light glows with it.
  if (uBlaze.w > .004) {
    vec3 hot = uBlaze.xyz - p;
    float far = dot(hot, hot);
    col += uBlazeTint * uBlaze.w * (max(dot(n, hot / sqrt(far)), 0.) * 2.4 + rim) / (1. + far * .8);
  }
  if (uTorch.w > .004) {
    vec3 hot = normalize(uTorchAt - p);
    col += TORCH * cone(-hot) * (skin * .5 + .5) * (max(dot(n, hot), 0.) * 1.5 + rim);
  }
  // A new instance comes in under frost: pale, still, and with a glitter that only turns with the eye.
  if (frost > 0.) {
    float facet = pow(max(dot(normalize(fract(aSeed.yzx * 23.) - .5), normalize(seen + vec3(-.35, .75, -.55))), 0.), 60.);
    vec3 rime = vec3(.46, .66, .95) * (.04 + key * .30 + rim * 1.1) + vec3(.80, .92, 1.) * facet * 4.;
    col = mix(col, rime, frost * .88);
  }
  // One instance has the followed request. The others step back.
  if (uGuest.y > .004 && k == int(uGuest.x / 9.))
    col *= mix(1., .3, uGuest.y * step(.5, abs(float(k) * 9. + instanceOf(aSeed.y, floor(s.w + 1e-3)) - uGuest.x)));
  // Out of the light a shape stays as a faint outline. Trouble is always lit.
  col *= mix(.14, 1., max(uLit[k], max(s.y, s.z)));
  col *= 1. - .88 * dark;
  // What never arrived is not broken, only gone from the copy.
  if (lost) {
    vec3 clean = vec3(.70, .86, 1.) * (.5 + 1.6 * aSeed.w);
    // Brightest on their way. Home again, they are matter like the rest.
    col = mix(col, clean * (1. + 2.4 * sin(home * 3.1416)), smoothstep(.2, .8, aside.z) * (1. - smoothstep(.8, 1., home)));
  }
  if (ghost > 0.) {
    vec3 line = mix(vec3(.55, .76, 1.) * (.35 + .5 * aSeed.w), vec3(1., .74, .40) * (.5 + 1.4 * uCopy[k].w), late);
    col = mix(col, line * (late > 0. || abs(aSeed.x - .5) * 2. <= (1. - uCopy[k].w) * .94 ? 1. : 0.), ghost);
  }
  // Faint on the water, full once it has left it.
  if (shown > 0.) {
    // Moon on the shoulders, lamps from below, and the line of a body scan passing up and down.
    float scan = exp(-pow((p.y - 2.6 - 2.7 * sin(uT * .55)) * 11., 2.));
    vec3 lit = vec3(.62, .76, 1.) * (.03 + key * .42 + rim * 2.2) + vec3(1., .62, .30) * lamps * .34;
    // Wires have no side that catches the light. They are the light.
    lit = mix(lit, vec3(.62, .80, 1.) * (.25 + .8 * aSeed.z), wire);
    lit = mix(lit, vec3(1., .58, .24) * (.35 + key * .5 + aSeed.z * .7), ember);
    lit += mix(vec3(.62, .78, 1.), vec3(1.), .4) * (scan * 1.1 + spark * 1.6 + flight * .2);
    lit *= mix(.12, 1., uParts[int(part + .5)]) * faint;
    col = mix(col, lit, shown);
  }
  if (built > 0.) {
    vec3 lit = vec3(.62, .76, 1.) * (.05 + key * .30 + rim * 1.6) + vec3(1., .66, .34) * (warm + lamps * .22);
    lit += mix(vec3(.62, .78, 1.), vec3(1., .8, .55), min(warm, 1.)) * spark * 1.4;
    col = mix(col, lit, built);
  }
  // A disc spreads the light of its bead. Bright ones stay visible, as lamps do in the night.
  col /= mix(1., sqrt(grown), smoothstep(.8, 3., max(col.r, max(col.g, col.b))));
  vC = vec4(col * smoothstep(.02, .5, rise) * mix(1., .55, down), 1. - soft);
}`;

/** position holds three random numbers: role and visibility, start along the link, jitter. */
const packetVertex = /* glsl */ `
${AIR_GLSL}
${IRIS}
${HEART_GLSL}
${ALONG_GLSL}
${STACK}
${BALANCE}
${FROST}
${HEDGE}
uniform vec2 uCold[${MAX_NODES}];
uniform vec4 uN[${MAX_NODES}];
uniform vec4 uGone[${MAX_NODES}];
uniform float uTall[${MAX_NODES}];
uniform vec2 uWho[${MAX_LINKS}]; // the numbers of the nodes at both ends, below 0 for none
uniform vec3 uEnds[${MAX_LINKS}];
attribute float aLink;
uniform vec3 uA[${MAX_LINKS}], uB[${MAX_LINKS}];
uniform vec3 uF[${MAX_LINKS}]; // x flow, y async, or 2 to 3 for answers that grow old, z lit
uniform float uT, uMix, uPx, uForm, uAway;
varying vec4 vC;
// How far above the middle of this node a call with this lot goes in or out.
float above(float node, float lot) {
  int i = int(node + .5);
  return berth(lot, uN[i].w, uGone[i].x, uGone[i].w) * uTall[i] * (1. - uN[i].y);
}
void main() {
  int k = int(aLink + .5);
  vec3 a = uA[k], b = uB[k];
  bool rail = position.x < .42;
  float stale = step(1.5, uF[k].y), old = clamp(uF[k].y - 2., 0., 1.);
  float rounds = rail ? position.y : position.y + uT * mix(.42, .24, min(uF[k].y, 1.)) * (.8 + .4 * position.z), t = fract(rounds);
  vec3 p = mix(a, b, t);
  float arc = sin(t * 3.1416);
  p.y += arc * mix(.22, .5, stale);
  p.z += arc * mix(.5, .9, stale);
  // Before a stack the stream splits up, and every call goes into one instance. Its answer to the
  // next service comes out of there as well.
  float lands = 0., split = 0., chill = 0., second = 0., lost = 0.;
  if (uWho[k].x >= 0.) {
    float lot = fract(floor(rounds) * .618034 + position.x * 37.7);
    int into = int(uWho[k].y + .5);
    float away = enters(1. - t), comes = enters(t);
    p.y += away * above(uWho[k].x, lot) + comes * above(uWho[k].y, lot);
    split = away * (1. - 1. / uN[int(uWho[k].x + .5)].w) + comes * (1. - 1. / uN[into].w);
    // An instance that is still cold takes too long. The caller asks a second one, and the thread that
    // leaps over to that wins. The other dies down at the frosted glass.
    if (!rail && uCold[into].x + uCold[into].y > 0.) {
      float w = uN[into].w, many = max(1., floor(w + 1e-3)), mine = instanceOf(lot, many);
      chill = mine == uGone[into].x ? 0. : coldOf(uCold[into], mine);
      float other = chill > ${BEATEN.toFixed(2)} ? rescues(uCold[into], mine, many, uGone[into].x) : -1.;
      if (other >= 0.) {
        float on = smoothstep(.80, .68, chill) * smoothstep(${BEATEN.toFixed(2)}, ${(BEATEN + 0.1).toFixed(2)}, chill);
        if (fract(position.z * 31.) < .5) {
          float over = smoothstep(.56, .80, t) * on;
          second = on * smoothstep(.45, .6, t);
          p.y += over * (storey(other, w).x - storey(mine, w).x) * uTall[into] * (1. - uN[into].y);
          p.xz += normalize(a.xz - b.xz + 1e-4) * sin(over * 3.1416) * .34 * uTall[into];
        } else lost = on * smoothstep(.60, .78, t);
      }
    }
    // It lights up where it touches the glass.
    float near = length(p.xz - b.xz) / max(uTall[into] * .62, .01);
    lands = rail ? 0. : smoothstep(.24, 0., abs(near - 1.)) * step(.5, t) * clamp(uN[into].w - 1., 0., 1.);
  }
  // The connection swells where the pulse is.
  float beat = uBeat.y > 0. ? along(uEnds[k], a, b, t) : 0.;
  p += vec3(position.z - .5, fract(position.z * 7.3) - .5, fract(position.z * 13.7) - .5) * ((rail ? .012 : .075 * (1. - .75 * split)) + .16 * beat);
  p.xy += airAt(p) * .8;
  vec4 mv = viewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  float own = (rail ? .014 : .034) + .02 * min(beat, 1.) + .05 * lands + .022 * second, disc = spread(-mv.z) * .7, thin = own / (own + disc);
  gl_PointSize = max(1.2, (own + disc) * uPx / -mv.z);
  float vis = rail ? mix(.13, .5, stale) : step((position.x - .42) / .58, clamp(uF[k].x * .22, 0., 1.)) * 1.15;
  // Fewer calls in each branch, but the same light.
  vis *= (1. + .9 * split + 1.5 * lands + 2.2 * second) * (1. - .9 * lost);
  vis += 2.2 * beat;
  // The same light on a larger disc.
  vis *= smoothstep(0., .08, t) * smoothstep(1., .92, t) * step(.01, length(a - b)) * mix(thin, thin * thin, .6);
  vec3 tint = mix(vec3(.75, .9, 1.), vec3(.95, .98, 1.), position.z);
  tint = mix(tint, vec3(.34, .56, 1.), chill * (1. - second) * smoothstep(.45, .7, t));
  tint = mix(tint, vec3(1., .74, .38), second);
  // Fresh ones are nearly white. They turn a deeper blue with age.
  tint = mix(tint, mix(vec3(.30, .66, 1.), vec3(.05, .24, 1.), old) * mix(1.6, 2.2, old), stale);
  vC = vec4(tint, vis * smoothstep(.6, 1., uMix) * smoothstep(.7, 1., uForm) * smoothstep(.25, 0., uAway) * mix(.12, 1., uF[k].z) * smoothstep(0., .05, uF[k].z));
}`;

const fillRandom = (random: Random, count: number, size: number) =>
  Float32Array.from({ length: count * size }, random);

export function points(
  attributes: Record<string, THREE.BufferAttribute>,
  vertexShader: string,
  uniforms: THREE.ShaderMaterialParameters["uniforms"],
  solid = false,
) {
  const geometry = new THREE.BufferGeometry();
  for (const [name, attribute] of Object.entries(attributes))
    geometry.setAttribute(name, attribute);
  const material = new THREE.ShaderMaterial({
    ...(solid ? { alphaToCoverage: true } : ADDITIVE),
    uniforms,
    vertexShader,
    fragmentShader: solid ? BEAD_FRAGMENT : DOT_FRAGMENT,
  });
  const cloud = new THREE.Points(geometry, material);
  cloud.frustumCulled = false;
  return cloud;
}

/** Four numbers a dot, from -1 to 1. See places.ts. */
const placesOf = (numbers: Int16Array) => new THREE.BufferAttribute(numbers, 4, true);

/** Where every dot of a system belongs, and its glass. */
interface Body {
  layout: Layout;
  to: Int16Array;
  glass: THREE.BufferGeometry;
}

/** The system in the middle of the hall: its nodes, the traffic between them, and the dust. */
export class Architecture {
  readonly group = new THREE.Group();
  readonly dust: THREE.Points;
  private readonly shells: Shells;
  private readonly outline: Outline;
  private readonly random = seededRandom(7);
  /** Four random numbers for every dot. 65535 stands for 1, which none of them reaches. */
  private readonly seeds: Uint16Array;
  private readonly bodies = new Map<string, Body>();
  /** The dots. What a page may never need gets its memory late: see `show` and `place`. */
  private readonly dots: THREE.BufferGeometry;
  private readonly to: THREE.BufferAttribute;
  private readonly knobs: [Knob?, Knob?] = [];
  private readonly starts = list(MAX_LINKS, () => new THREE.Vector3());
  private readonly ends = list(MAX_LINKS, () => new THREE.Vector3());
  private readonly who = list(MAX_LINKS, () => new THREE.Vector2(-1, -1));
  /** The system that stands here: the place of each node, and the way from there to its standby. */
  private def: SystemDef | undefined;
  private homes: THREE.Vector3[] = [];
  private berths: { x: number; y: number }[] = [];

  constructor(
    private readonly uniforms: Uniforms,
    air: Air,
    quality: Quality,
    pointSize: number,
    water: { value: THREE.Texture },
  ) {
    const { random } = this;
    const count = quality.particles;
    // A plain loop: `from` takes four times as long, and there are up to half a million of them.
    this.seeds = new Uint16Array(count * 4);
    for (let i = 0; i < count * 4; i++) this.seeds[i] = random() * 65535;
    this.to = placesOf(new Int16Array(count * 4));
    const withAir = { ...uniforms, tAir: { value: air.texture } };

    const matter = points(
      {
        position: this.to,
        // Until a system changes into another, or a form is shown, nobody looks at these.
        aFrom: this.to,
        aRest0: this.to,
        aFacing0: this.to,
        aRest1: this.to,
        aFacing1: this.to,
        aSeed: new THREE.BufferAttribute(this.seeds, 4, true),
      },
      matterVertex,
      { ...withAir, uSize: { value: pointSize }, tWater: water },
      true,
    );
    this.dots = matter.geometry;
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
        uWho: { value: this.who },
      },
    );
    this.dust = createDust(uniforms, air, quality.dust);
    this.shells = new Shells(uniforms);
    this.outline = new Outline(uniforms);
    // Order matters: solid dots, then glass over the far ones, then the traffic.
    packets.renderOrder = this.dust.renderOrder = 2;
    this.group.add(matter, this.shells.mesh, this.outline.mesh, packets, this.dust);
  }

  /** Puts a form into one of the two places. Its numbers go to the GPU as they are, uncopied. */
  place(slot: 0 | 1, { info, rest, facing }: Cut): void {
    this.fill(`aRest${slot}`, rest, placesOf);
    this.fill(`aFacing${slot}`, facing, (numbers) => new THREE.BufferAttribute(numbers, 4));
    this.knobs[slot] = info.knob;
    this.uniforms.uKnob.value.setComponent(slot, restOf(info.knob));
    this.uniforms.uMotion.value.setComponent(slot, MOTIONS.indexOf(info.motion));
    this.uniforms.uEmber.value.setComponent(slot, info.warm ? info.parts.indexOf(info.warm) : -1);
  }

  /** Gives the dots these numbers, in memory of their own from the first time on. */
  private fill<A extends THREE.TypedArray>(
    name: string,
    numbers: A,
    make: (numbers: A) => THREE.BufferAttribute,
  ): void {
    const known = this.dots.getAttribute(name) as THREE.BufferAttribute;
    if (known === this.to) {
      this.dots.setAttribute(name, make(numbers));
      return;
    }
    known.array = numbers;
    known.needsUpdate = true;
  }

  /** Moves what can be turned on both forms. `held` is the stop a visitor chose for the one in view. */
  turn(dt: number, held: number | undefined): void {
    const { value } = this.uniforms.uKnob;
    value.set(turn(value.x, this.knobs[0], held, dt), turn(value.y, this.knobs[1], held, dt));
  }

  /** Where the dots are now, stacked by instance, is where they set out from. */
  private leave(): void {
    const to = this.to.array as Int16Array;
    const known = this.dots.getAttribute("aFrom").array as Int16Array;
    const from = known === to ? to.slice() : known;
    from.set(to);
    const nodes = this.def!.nodes.length;
    const { uN, uC, uTall } = this.uniforms;
    const stacks = uN.value.map(({ w }, k) => {
      const whole = Math.round(w);
      const layers = Array.from({ length: whole }, (_, i) => storey(i, whole));
      return { whole, layers, y: uC.value[k]!.y, tall: uTall.value[k]! };
    });
    for (let i = 0; i < to.length / 4; i++) {
      const { whole, layers, y, tall } = stacks[i % nodes]!;
      if (whole < 2) continue;
      const [middle, height] = layers[instanceOf(this.seeds[i * 4 + 1]! / 65535, whole)]!;
      from[i * 4 + 1] = pack(y + middle * tall + (unpack(to[i * 4 + 1]!) - y) * height);
    }
    this.fill("aFrom", from, placesOf);
  }

  /** What runs along each connection, see `uF`. */
  get flow(): THREE.Vector3[] {
    return this.uniforms.uF.value;
  }

  /** Whether no system has been shown yet. */
  get empty(): boolean {
    return !this.def;
  }

  /**
   * Works out where a system stands. This takes longer than a frame may last on a slow computer, so
   * the hall does it before the reader scrolls there.
   */
  prepare(def: SystemDef, layout: Layout): Body {
    const known = this.bodies.get(def.slug);
    if (known?.layout === layout) return known;
    known?.glass.dispose();
    const count = this.seeds.length / 4;
    const to = new Int16Array(count * 4);
    sampleSystem(def, layout, this.random, to);
    const body = { layout, to, glass: glassFor(def, layout) };
    this.bodies.set(def.slug, body);
    return body;
  }

  /** Moves a node toward the place of its standby, as far as `uAside` says, and its links with it. */
  stand(i: number): void {
    const aside = this.uniforms.uAside.value[i]!;
    const home = this.homes[i]!;
    const berth = this.berths[i]!;
    const x = berth.x * aside.w;
    const y = berth.y * aside.w;
    if (x === aside.x && y === aside.y) return;
    aside.x = x;
    aside.y = y;
    const place = this.uniforms.uC.value[i]!;
    place.set(home.x + x, home.y + y, home.z + NEARER * aside.w);
    const { id } = this.def!.nodes[i]!;
    this.def!.links.forEach(({ from, to }, k) => {
      if (from === id) this.starts[k]!.copy(place);
      if (to === id) this.ends[k]!.copy(place);
    });
  }

  /**
   * Answers that a store gives in place of a service, on a way of their own from there to `to`. It takes
   * the last place among the links, which no system uses. `age` goes from 0 to 1.
   */
  detour(from: THREE.Vector3, to: THREE.Vector3, age: number): THREE.Vector3 {
    const last = MAX_LINKS - 1;
    this.starts[last]!.copy(from);
    this.ends[last]!.copy(to);
    this.flow[last]!.y = 2 + age;
    return this.flow[last]!;
  }

  /** Nothing is drawn while everything stands. */
  set keeping(on: boolean) {
    this.outline.mesh.visible = on;
  }

  /** Rebuilds for a system. With `morph`, the current dots fly into the new shape. */
  show(def: SystemDef, layout: Layout, morph: boolean): void {
    // The last place is for a detour.
    if (def.nodes.length > MAX_NODES || def.links.length >= MAX_LINKS)
      throw new Error(`${def.slug} is too big for the hall`);
    const { to, glass } = this.prepare(def, layout);
    // Without `morph` they stand in their new places at once, wherever they came from.
    if (morph) this.leave();
    this.to.array = to;
    this.to.needsUpdate = true;

    this.shells.mesh.geometry = this.outline.mesh.geometry = glass;
    const centre = new Map(def.nodes.map((n) => [n.id, placeNode(n, layout)]));
    this.def = def;
    this.homes = [...centre.values()];
    this.berths = def.nodes.map((n) => berthOf(def, n.id, layout));
    this.uniforms.uCount.value = def.nodes.length;
    def.nodes.forEach((n, i) => {
      this.uniforms.uC.value[i]!.copy(centre.get(n.id)!);
      this.uniforms.uN.value[i]!.set(0, 0, 0, n.min);
      this.uniforms.uRise.value[i] = 1;
      this.uniforms.uKept.value[i]!.set(0, 0, n.min);
      this.uniforms.uAside.value[i]!.set(0, 0, 0, 0);
      this.uniforms.uCopy.value[i]!.set(this.berths[i]!.x, this.berths[i]!.y, 0, 0);
      this.uniforms.uTall.value[i] = HEIGHT[n.kind] * nodeScale(layout);
      this.uniforms.uCable.value[i] = 0;
      this.uniforms.uBreak.value[i]!.set(0, 0, 0, 0);
      this.uniforms.uPause.value[i]!.set(0, -1);
      if (n.kind !== "queue") return;
      this.uniforms.uBefore.value[i]!.copy(centre.get(def.links.find((l) => l.to === n.id)!.from)!);
      this.uniforms.uAfter.value[i]!.copy(centre.get(def.links.find((l) => l.from === n.id)!.to)!);
    });
    for (let i = 0; i < MAX_LINKS; i++) {
      const link = def.links[i];
      this.starts[i]!.copy(link ? centre.get(link.from)! : this.ends[i]!.set(0, 0, 0));
      if (link) this.ends[i]!.copy(centre.get(link.to)!);
      const find = (id: string | undefined) => def.nodes.findIndex((n) => n.id === id);
      this.who[i]!.set(find(link?.from), find(link?.to));
      this.flow[i]!.set(0, link?.async ? 1 : 0, this.flow[i]!.z);
    }
  }
}
