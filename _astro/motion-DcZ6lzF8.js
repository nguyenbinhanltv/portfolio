import{l as e}from"./pieces-XZZYWpYa.js";const t=2.7,n=.3,r=.25,i=e=>(e*t).toFixed(3),a=`
uniform float uGait[16];
uniform float uPose[21];
float bent(float walked, int bone, float key) {
  return mix(walked, mix(uPose[bone], uPose[bone + 9], key), uPose[20]);
}
void swing(inout vec3 p, inout vec3 n, float joint, float angle) {
  float s = sin(angle), c = cos(angle);
  p.y -= joint;
  p.yz = vec2(p.y * c + p.z * s + joint, p.z * c - p.y * s);
  n.yz = vec2(n.y * c + n.z * s, n.z * c - n.y * s);
}
void walk(inout vec3 p, inout vec3 n, float bone, float at) {
  float side = p.x < 0. ? -1. : 1., key = .5 - .5 * cos(at);
  int i = side > 0. ? 0 : 1;
  // Highest as the legs pass each other.
  float high = uGait[10] + .12 + (uGait[11] + ${i(.018)}) * cos(2. * at) + uGait[12] * sin(2. * at);
  // Left and right are half a stride apart, arms swing against the legs.
  at += side > 0. ? 0. : 3.14159;
  float go = sin(at), lift = max(cos(at), 0.);
  lift *= lift;
  if (bone > 2.5 && bone < 4.5) swing(p, n, ${i(.5)}, bent(uGait[0] - .12 + (uGait[1] - .95) * lift, 3 + i, key));
  if (bone > .5 && bone < 4.5) swing(p, n, ${i(.92)}, bent(uGait[2] + .04 + (uGait[3] + .44) * go + uGait[4] * lift, 1 + i, key));
  if (bone > 6.5) swing(p, n, ${i(1.13)}, bent(uGait[5] + .42 + (uGait[6] - .22) * go, 7 + i, key));
  if (bone > 4.5) swing(p, n, ${i(1.41)}, bent(uGait[7] + (uGait[8] - .40) * go, 5 + i, key));
  if (bone < .5 || bone > 4.5) swing(p, n, ${i(.92)}, bent(uGait[9], 0, key));
  p.y += mix(high, mix(uPose[18], uPose[19], key), uPose[20]);
}`,o={copies:5,apart:.62,step:.7},s=`
vec3 pixelled(vec3 p, float part, float bone, float size) {
  float edge = ${n} * size;
  vec2 q = vec2(p.x, p.y - ${r});
  if (part < .5) {
    // Of the grid, only the lines between the bigger pixels are left.
    vec2 line = floor((q + .02) / ${n}) * ${n}, kept = floor((q + .02) / edge) * edge;
    if (bone < 1.5) p.x += kept.x - line.x;
    else if (bone < 3.) p.y += kept.y - line.y;
    return p;
  }
  vec2 cell = floor(q / edge);
  p.xy = (cell + .5) * edge + (q - (floor(q / ${n}) + .5) * ${n}) * size + vec2(0., ${r});
  p.z *= sqrt(size);
  // The picture fills in from the right. The front moves back and forth, so it is never idle.
  float h = h1(cell + 3.5), g = h1(cell.yx + 9.5);
  float late = (8. - cell.x * size) / 16. * .75 + h * .35;
  float loose = bone > 2.5 ? 0. : smoothstep(0., .25, late - .84 - .34 * sin(uT * .32));
  return p + loose * vec3(-.3 - 1.1 * h, (g - .5 * smoothstep(0., 1.6, cell.y * edge)) * 1.9 + .12 * sin(uT * .9 + h * 20.), (h - .5) * 2.);
}`,c=t=>`abs(motion - ${e.indexOf(t)}.) < .5`;`${a}${s}${c(`turn`)}${c(`sway`)}${c(`walk`)}${o.copies}${o.step}${o.apart}${c(`assemble`)}`;export{r as n,t as r,n as t};