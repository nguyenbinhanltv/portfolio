import * as THREE from "three";

const W = 64;
const H = 36;
/** Size of the vertical plane in metres, and the height of its middle. */
const PLANE_W = 12;
const PLANE_H = 6.75;
const MIDDLE_Y = 3;
const CELL = PLANE_W / W;
/** A fast flick should stir the air, not blast the model apart. */
const MAX_SPEED = 25;
/** Metres. Air that moves the dots by less than this has come to rest. */
const STILL = 0.0004;

export const AIR_GLSL = /* glsl */ `
uniform sampler2D tAir;
vec2 airCell(vec2 c) { return texelFetch(tAir, ivec2(clamp(c, vec2(0.), vec2(${W - 1}., ${H - 1}.))), 0).xy; }
vec2 airAt(vec3 p) {
  vec2 u = vec2(p.x / ${PLANE_W.toFixed(2)} + .5, (p.y - ${MIDDLE_Y.toFixed(2)}) / ${PLANE_H.toFixed(2)} + .5);
  if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) return vec2(0.);
  vec2 g = u * vec2(${W}., ${H}.) - .5, i = floor(g), f = g - i;
  return mix(mix(airCell(i), airCell(i + vec2(1, 0)), f.x), mix(airCell(i + vec2(0, 1)), airCell(i + vec2(1, 1)), f.x), f.y);
}`;

const grid = () => new Float32Array(W * H);

/** A tiny fluid on a plane through the model. The pointer pushes it, particles ride along. */
export class Air {
  readonly texture: THREE.DataTexture;
  private vx = grid();
  private vy = grid();
  private nextX = grid();
  private nextY = grid();
  private readonly pressure = grid();
  private readonly divergence = grid();
  private readonly offset = new Float32Array(W * H * 4);
  private pointer: { x: number; y: number } | null = null;
  private last = { x: 0, y: 0 };
  /** Still air costs nothing: most of a visit nobody touches it. */
  private atRest = true;

  constructor() {
    this.texture = new THREE.DataTexture(this.offset, W, H, THREE.RGBAFormat, THREE.FloatType);
    this.texture.minFilter = this.texture.magFilter = THREE.NearestFilter;
    // Sent once while still empty, because the air rests until somebody touches it.
    this.texture.needsUpdate = true;
  }

  point(x: number, y: number): void {
    if (!this.pointer) this.last = { x, y };
    // A pointer that comes back to where it was has not touched the air.
    if (this.pointer?.x === x && this.pointer.y === y) return;
    this.pointer = { x, y };
    this.atRest = false;
  }

  release(): void {
    this.pointer = null;
  }

  step(dt: number): void {
    if (this.atRest) return;
    this.stir(dt);
    this.carry(dt);
    this.project();
    const fade = Math.exp(-dt * 2.6);
    let most = 0;
    this.each((i) => {
      const x = (this.offset[i * 4] = (this.offset[i * 4]! + this.vx[i]! * dt) * fade);
      const y = (this.offset[i * 4 + 1] = (this.offset[i * 4 + 1]! + this.vy[i]! * dt) * fade);
      most = Math.max(most, Math.abs(x), Math.abs(y), Math.abs(this.vx[i]!), Math.abs(this.vy[i]!));
    });
    if (most < STILL) this.settle();
    this.texture.needsUpdate = true;
  }

  private settle(): void {
    for (const cells of [this.vx, this.vy, this.pressure, this.offset]) cells.fill(0);
    this.atRest = true;
  }

  private each(visit: (index: number, x: number, y: number) => void): void {
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) visit(y * W + x, x, y);
  }

  private stir(dt: number): void {
    if (!this.pointer) return;
    let mx = (this.pointer.x - this.last.x) / dt;
    let my = (this.pointer.y - this.last.y) / dt;
    this.last = { ...this.pointer };
    const speed = Math.hypot(mx, my);
    if (speed < 0.05) return;
    const limit = Math.min(1, MAX_SPEED / speed);
    mx *= limit;
    my *= limit;
    const cx = (this.pointer.x / PLANE_W + 0.5) * W;
    const cy = ((this.pointer.y - MIDDLE_Y) / PLANE_H + 0.5) * H;
    this.each((i, x, y) => {
      const r2 = (x - cx) ** 2 + (y - cy) ** 2;
      if (r2 > 49) return;
      const w = Math.exp(-r2 / 6) * 0.5;
      this.vx[i]! += (mx - this.vx[i]!) * w;
      this.vy[i]! += (my - this.vy[i]!) * w;
    });
  }

  private carry(dt: number): void {
    const { vx, vy } = this;
    const fade = Math.exp(-dt * 1.4);
    this.each((i, x, y) => {
      const sx = Math.min(W - 1.01, Math.max(0, x - (vx[i]! * dt) / CELL));
      const sy = Math.min(H - 1.01, Math.max(0, y - (vy[i]! * dt) / CELL));
      const x0 = Math.floor(sx);
      const y0 = Math.floor(sy);
      const fx = sx - x0;
      const fy = sy - y0;
      const j = y0 * W + x0;
      const read = (a: Float32Array) =>
        (a[j]! * (1 - fx) + a[j + 1]! * fx) * (1 - fy) +
        (a[j + W]! * (1 - fx) + a[j + W + 1]! * fx) * fy;
      this.nextX[i] = read(vx) * fade;
      this.nextY[i] = read(vy) * fade;
    });
    [this.vx, this.nextX] = [this.nextX, this.vx];
    [this.vy, this.nextY] = [this.nextY, this.vy];
  }

  /** Removes sinks and sources, which is what makes it swirl. */
  private project(): void {
    const { vx, vy, pressure: p, divergence: d } = this;
    this.each((i) => {
      d[i] = (vx[i + 1]! - vx[i - 1]! + vy[i + W]! - vy[i - W]!) * 0.5;
      p[i]! *= 0.6;
    });
    for (let k = 0; k < 6; k++) {
      this.each((i) => (p[i] = (p[i - 1]! + p[i + 1]! + p[i - W]! + p[i + W]! - d[i]!) * 0.25));
    }
    this.each((i) => {
      vx[i]! -= (p[i + 1]! - p[i - 1]!) * 0.5;
      vy[i]! -= (p[i + W]! - p[i - W]!) * 0.5;
    });
  }
}
