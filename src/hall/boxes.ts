import { FRONT_BAYS, LEFT_OUT } from "./shaders";

/** What every box tells its fragments, next to the place, the normal and the light of a wall. */
export const BOX_VARYINGS = /* glsl */ `
varying vec3 vA; // light from its foot to its top
varying vec3 vQ; // metres on it: from the middle of the front, from the foot, and into it
varying vec3 vSize;
varying vec4 vC; // its kind, a number of its own, whether its turn has come, and what the mover says`;

/**
 * Draws the copies of one box, see Filing. `move` is GLSL that may change where a box stands (`at`), its
 * light (`low`, `high`) or what it tells (`vC`) before it is drawn.
 */
export const boxVertex = (move = "", head = ""): string => /* glsl */ `
${LEFT_OUT}
attribute vec3 aPlace;
attribute vec4 aShape; // width, height, direction, kind
attribute float aRank;
attribute vec4 aLow, aHigh; // light at the foot and at the top, and the depth
uniform float uFiled;
varying vec3 vP, vN;
varying vec2 vL;
${BOX_VARYINGS}
${head}
void main() {
  vec2 way = vec2(sin(aShape.z), -cos(aShape.z)), side = -vec2(way.y, -way.x);
  float deep = aLow.w * 2.55;
  vec3 at = aPlace, low = aLow.rgb, high = aHigh.rgb;
  vC = vec4(aShape.w, fract(aRank * .618034), smoothstep(0., 1., clamp((uFiled - aRank) / 3., 0., 1.)), 0.);
  ${move}
  vSize = vec3(aShape.x, aShape.y, deep);
  vP = at + vec3(side.x, 0., side.y) * position.x * aShape.x + vec3(0., position.y * aShape.y, 0.);
  vP.xz += way * position.z * deep;
  vN = vec3(side.x, 0., side.y) * normal.x + vec3(0., normal.y, 0.) + vec3(way.x, 0., way.y) * normal.z;
  vA = mix(low, high, position.y);
  vL = vec2(0.);
  vQ = vec3(position.x * aShape.x, position.y * aShape.y, position.z * deep);
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
  if (leftOut(aPlace, ${FRONT_BAYS})) gl_Position = NOWHERE;
}`;
