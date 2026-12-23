import{l as e}from"./pieces-XZZYWpYa.js";const t=2.7,n=.3,r=.25,i=e=>(e*t).toFixed(3),a=`
void swing(inout vec3 p, inout vec3 n, vec3 joint, float angle) {
  float s = sin(angle), c = cos(angle);
  p -= joint;
  p = vec3(p.x, p.y * c + p.z * s, p.z * c - p.y * s) + joint;
  n = vec3(n.x, n.y * c + n.z * s, n.z * c - n.y * s);
}
void walk(inout vec3 p, inout vec3 n, float bone, float at) {
  float side = p.x < 0. ? -1. : 1.;
  // Left and right are half a stride apart, arms swing against the legs.
  at += side > 0. ? 0. : 3.14159;
  float hip = .44 * sin(at), lift = max(cos(at), 0.);
  if (bone > 2.5 && bone < 4.5) swing(p, n, vec3(0., ${i(.5)}, 0.), -.12 - .95 * lift * lift);
  if (bone > .5 && bone < 4.5) swing(p, n, vec3(0., ${i(.92)}, 0.), hip + .04);
  if (bone > 6.5) swing(p, n, vec3(0., ${i(1.13)}, 0.), .42 - .22 * sin(at));
  if (bone > 4.5) swing(p, n, vec3(0., ${i(1.41)}, 0.), -.40 * sin(at));
  // Highest as the legs pass each other.
  p.y += .12 + ${i(.018)} * cos(2. * at);
}`,o={copies:5,apart:.62,step:.7},s=`
vec3 pixelled(vec3 p, float part, float bone, float size) {
  float edge = ${n} * size;
  vec2 q = vec2(p.x, p.y - ${r});
  if (part < .5) {
    // Of the grid, only the lines between the bigger pixels are left.
    vec2 line = floor((q + .02) / ${n}) * ${n}, kept = floor((q + .02) / edge) * edge;
    if (bone < 1.5) p.x += kept.x - line.x;
    else p.y += kept.y - line.y;
    return p;
  }
  vec2 cell = floor(q / edge);
  p.xy = (cell + .5) * edge + (q - (floor(q / ${n}) + .5) * ${n}) * size + vec2(0., ${r});
  p.z *= sqrt(size);
  // The picture fills in from the right. The front moves back and forth, so it is never idle.
  float h = h1(cell + 3.5), g = h1(cell.yx + 9.5);
  float late = (8. - cell.x * size) / 16. * .75 + h * .35;
  float loose = smoothstep(0., .25, late - .84 - .34 * sin(uT * .32));
  return p + loose * vec3(-.3 - 1.1 * h, (g - .5 * smoothstep(0., 1.6, cell.y * edge)) * 1.9 + .12 * sin(uT * .9 + h * 20.), (h - .5) * 2.);
}`,c=t=>`abs(motion - ${e.indexOf(t)}.) < .5`;`${a}${s}${c(`turn`)}${c(`sway`)}${c(`walk`)}${o.copies}${o.step}${o.apart}${c(`assemble`)}`;export{r as n,t as r,n as t};