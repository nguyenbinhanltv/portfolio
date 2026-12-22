import type { Layout } from "./shapes";
import { NODE_TURN } from "./shapes";
import type { Pose } from "./shots";

/**
 * Looking into a service. Behind its glass every bead is one job: it grows while somebody works on
 * it, flashes when it is done and makes room for the next. As many work as the service is busy.
 */

/** Seconds to open the glass, about two thirds of the way. */
export const OPENS = 0.28;
/** Degrees that the eye stands beside the front, so that the depth can be seen. */
const BESIDE = 13;
const FOV = 40;

interface Shape {
  x: number;
  y: number;
  z: number;
  /** Size in metres. */
  tall: number;
  wide: number;
}

/** The camera close in front of one shape. A pose like any other, so the usual spring goes there. */
export function lookInto(shape: Shape, layout: Layout, aspect: number, space = 1): Pose {
  // The name below has to fit as well. More `space` shows more of what is around.
  const room = Math.max(shape.tall * 1.55, (shape.wide * 1.25) / aspect) * space;
  const away = room / (2 * Math.tan((FOV * Math.PI) / 360)) + shape.wide / 2;
  // Shapes stand turned. This is their front, or nearly.
  const angle = NODE_TURN + (BESIDE * Math.PI) / 180;
  const [ex, ez] = [shape.x + Math.sin(angle) * away, shape.z + Math.cos(angle) * away];
  const height = shape.y + shape.tall * 0.22;
  // The camera aims at the plane through the middle of the hall. Seen from here, that is the point
  // where the line through the shape meets it.
  const past = ez / (ez - shape.z);
  return {
    turn: (Math.atan2(ex, ez) * 180) / Math.PI,
    height,
    back: Math.hypot(ex, ez),
    look: height + (shape.y - height) * past,
    fov: FOV,
    shift: layout === "side" ? 0.08 : 0,
    // High enough for the name to clear the controls, also under the tallest stack.
    lift: 0.08,
    pan: ex + (shape.x - ex) * past,
  };
}

/** Metres from bead to bead, for a shape of normal size. */
const PITCH = 0.118;

/** Turns a direction of the hall into one of the shapes, which all stand turned. */
export const OWN = /* glsl */ `
const vec2 OWN = vec2(${Math.cos(NODE_TURN).toFixed(5)}, ${Math.sin(NODE_TURN).toFixed(5)});
vec3 own(vec3 p) { return vec3(p.x * OWN.x - p.z * OWN.y, p.y, p.x * OWN.y + p.z * OWN.x); }`;

/**
 * Follows the line of sight through a grid of beads and adds up what it meets, so there is depth
 * without a single triangle. `o` and `d` are in metres, in the shape's own directions, seen from its
 * middle. `half` is half its size. `kind`: 0 service, 1 store, 2 queue.
 */
export const INSIDE = /* glsl */ `
vec4 insides(vec3 o, vec3 d, vec3 half_, float kind, vec4 state, float id, vec3 tint, float pixel) {
  vec3 n = max(floor(2. * half_ / ${PITCH}), 1.);
  vec3 cell = 2. * half_ / n;
  float most = min(cell.x, min(cell.y, cell.z)) * .5;
  // Waiting jobs move up, toward the service that takes them.
  float line = kind > 1.5 ? uT * .12 * (1. - state.x * .7) : 0.;
  vec3 g = (o + half_) / cell;
  g.x -= line / cell.x;
  // Looking straight along a side would divide by zero.
  d += step(abs(d), vec3(1e-5)) * 2e-5;
  vec3 dir = d / cell, at = floor(g + dir * 1e-3);
  vec3 side = step(0., dir), way = side * 2. - 1.;
  vec3 next = (at + side - g) / dir, each = way / dir;
  vec3 sum = vec3(0.);
  float left = 1.;
  for (int i = 0; i < 30; i++) {
    vec3 middle = (at + .5) * cell - half_ + vec3(line, 0., 0.);
    if (any(greaterThan(abs(middle.yz), half_.yz)) || abs(middle.x) > half_.x + cell.x) break;
    // Round shapes have no corners.
    float round = kind < .5 ? 0. : kind < 1.5 ? length(middle.xz) / half_.x : length(middle.yz) / half_.y;
    if (round < .92 && abs(middle.x) < half_.x) {
      vec2 key = vec2(at.x * 7.13 + at.z * 3.7 + id * 11.9, at.y * 5.31 + at.z * 1.9);
      float luck = h1(key), other = h1(key + 41.7);
      // How long a job takes differs. Each round it is another one.
      float pace = uT * (.35 + .5 * other) + luck * 9., done = fract(pace);
      float works, grown, flash;
      if (kind < .5) {
        works = smoothstep(luck - .03, luck + .03, state.x * 1.04 - .02);
        grown = mix(.34, .82, done);
        flash = smoothstep(.86, .97, done) * smoothstep(1., .97, done);
      } else if (kind < 1.5) {
        // Data lies still up to the level, and answers now and then.
        works = smoothstep(0., .1, state.x + .06 - (middle.y / half_.y * .5 + .5));
        grown = .62;
        flash = step(h1(key + floor(pace)), state.x * .5) * smoothstep(.5, 0., done);
      } else {
        // The first in line stand at the right end.
        works = smoothstep(0., .08, state.x + .02 - (.5 - middle.x / half_.x * .5) + (luck - .5) * .1);
        grown = .74;
        flash = 0.;
      }
      float r = most * mix(.13, grown, works);
      vec3 to = middle - o;
      float t = dot(to, d);
      float off = length(to - d * t), over = off / r;
      float cover = smoothstep(r + pixel, r - pixel, off) * step(0., t);
      // Light from outside does not get far in.
      float deep = exp(-t * 1.1);
      float core = kind < .5 ? .12 + .88 * done * done : kind < 1.5 ? .22 : .5;
      // A little of the light leaves the bead.
      vec3 light = tint * works * core + tint * flash * 3.5;
      sum += left * light * deep * .10 * pow(max(1. - off / most, 0.), 2.) * step(0., t);
      if (cover > 0.) {
        // Clear glass: dark in the body, bright on the turning edge, with the job as its core.
        float edge = pow(min(over, 1.), 5.);
        vec3 up = normalize(o + d * (t - sqrt(max(r * r - off * off, 0.))) - middle);
        float shine = pow(max(dot(up, normalize(vec3(-.45, .75, .50))), 0.), 24.);
        vec3 bead = tint * (.03 + .42 * edge) + uCool * (.10 * shine + .05 * edge * max(up.y, 0.));
        bead += light * exp(-over * over * 3.2) * 1.25;
        // An empty place is a grain of light and hides nothing.
        bead = mix(tint * .10, bead, works);
        float veil = cover * mix(.25, .92, works);
        sum += left * veil * bead * deep;
        left *= 1. - veil;
        if (left < .02) break;
      }
    }
    vec3 pick = step(next, min(next.yzx, next.zxy));
    pick = pick.x > 0. ? vec3(1., 0., 0.) : pick.y > 0. ? vec3(0., 1., 0.) : vec3(0., 0., 1.);
    at += pick * way;
    next += pick * each;
  }
  return vec4(sum, 1. - left);
}`;
