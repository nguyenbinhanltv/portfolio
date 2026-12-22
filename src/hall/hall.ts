import * as THREE from "three";
import { isOverloaded, type World } from "../sim/engine";
import { Air } from "./air";
import { Architecture } from "./architecture";
import type { HallAssets } from "./assets";
import { Floor } from "./floor";
import { Post } from "./post";
import { Governor, pickTier, qualityFor, recallRung, rememberRung, type Quality } from "./quality";
import { createRoom } from "./room";
import { placeNode } from "./shapes";
import { createUniforms } from "./uniforms";

export interface Shot {
  /** The opening view steps back further on phones, to leave room for the controls. */
  opening: boolean;
  /** Project pages keep text on the left, so the system moves right to make room. */
  textBeside: boolean;
  /** Neighbouring sections get different angles, so scrolling moves the camera. */
  index: number;
}

export interface Label {
  x: number;
  y: number;
}

export interface HallOptions {
  canvas: HTMLCanvasElement;
  coarsePointer: boolean;
  reducedMotion: boolean;
  assets: HallAssets;
  world: World;
  shot: Shot;
  /** Called once a frame before drawing. Advance the simulation here. */
  onFrame(seconds: number): void;
  onLabels(labels: Label[], visible: boolean): void;
}

const MOON = new THREE.Vector3(0.42, 0.64, 1.15).multiplyScalar(1.5);
const LAMPS = new THREE.Vector3(1.6, 0.98, 0.5).multiplyScalar(2.2);
const LOOK = new THREE.Vector3(0, 3.5, 0);
const UP = new THREE.Vector3(0, 1, 0);
const SIDE_STEPS = [0, -0.9, 0.8, -0.6, 0.9];
const PORTRAIT_BELOW = 0.85;

const smooth = (t: number, from: number, to: number) => {
  const x = THREE.MathUtils.clamp((t - from) / (to - from), 0, 1);
  return x * x * (3 - 2 * x);
};
/** Frame-rate independent easing: how far to move toward a target this frame. */
const toward = (seconds: number, rate: number) => 1 - Math.exp(-seconds * rate);

function gpuName(gl: WebGLRenderingContext | WebGL2RenderingContext): string {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  return String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "");
}

export class Hall {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(46, 1, 0.1, 90);
  private readonly uniforms = createUniforms();
  private readonly air = new Air();
  private readonly floor: Floor;
  private readonly architecture: Architecture;
  private readonly post: Post;
  private readonly governor: Governor;
  private quality: Quality;

  private world: World;
  private shot: Shot;
  private width = 1;
  private height = 1;
  private portrait = false;

  private readonly eye = new THREE.Vector3(0, 3.4, 20);
  private readonly eyeGoal = new THREE.Vector3();
  private readonly lens = { fov: 46, shift: 0, lift: 0 };
  private readonly lensGoal = { fov: 36, shift: 0, lift: 0 };
  private readonly mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  private readonly raycaster = new THREE.Raycaster();
  private readonly plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  private readonly scratch = new THREE.Vector3();
  private readonly labels: Label[] = [];

  private last = 0;
  private frames = 0;
  private intro: number;
  private request = 0;
  private lost = false;

  constructor(private readonly options: HallOptions) {
    const { canvas, coarsePointer, reducedMotion } = options;
    this.world = options.world;
    this.shot = options.shot;
    this.intro = reducedMotion ? 9 : 0;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: "high-performance",
    });
    this.renderer.setClearColor(0x020304, 1);
    const gpu = gpuName(this.renderer.getContext());
    const tier = pickTier(gpu, coarsePointer);
    const rung = recallRung(gpu);
    this.quality = qualityFor(tier, rung);
    this.governor = new Governor(rung, (lower) => {
      this.quality = qualityFor(tier, lower);
      rememberRung(gpu, lower);
      this.resize();
    });

    this.uniforms.uLightScale.value.copy(options.assets.lightScale);
    this.floor = new Floor(this.uniforms, options.assets);
    this.architecture = new Architecture(
      this.uniforms,
      this.air,
      this.quality,
      coarsePointer ? 0.03 : 0.0215,
    );
    this.post = new Post(this.uniforms, this.quality);
    this.scene.add(
      createRoom(this.uniforms, options.assets),
      this.floor.mesh,
      this.architecture.group,
    );

    this.resize();
    this.architecture.show(this.world.def, this.portrait, false);
    new ResizeObserver(() => this.resize()).observe(canvas);
    addEventListener("pointermove", (e) => this.point(e), { passive: true });
    addEventListener("pointerup", (e) => e.pointerType === "touch" && this.rest());
    addEventListener("pointercancel", () => this.rest());
    document.documentElement.addEventListener("pointerleave", () => this.rest());
    // three.js rebuilds its GPU state by itself. Until then the canvas shows its CSS gradient.
    canvas.addEventListener("webglcontextlost", () => {
      this.lost = true;
      this.pause();
      options.onLabels(this.labels, false);
    });
    canvas.addEventListener("webglcontextrestored", () => {
      this.lost = false;
      this.resize();
      this.resume();
    });
    this.resume();
  }

  /** Swaps in another world. A different system morphs, a reset of the same one does not. */
  show(world: World): void {
    const morph = world.def !== this.world.def && !this.options.reducedMotion;
    this.world = world;
    this.architecture.show(world.def, this.portrait, morph);
    if (morph) this.uniforms.uMix.value = this.uniforms.uPulse.value = 0;
  }

  aim(shot: Shot): void {
    this.shot = shot;
  }

  /** Ripples in the wet floor where a node is about to land. */
  drop(id: string): void {
    const node = this.world.def.nodes.find((n) => n.id === id);
    if (!node) return;
    const { x, z } = placeNode(node, this.portrait);
    const now = this.uniforms.uT.value;
    this.floor.ripple(x, z, now + 0.35, 1.6);
    this.floor.ripple(x + 0.4, z + 0.3, now + 0.7, 0.8);
  }

  pause(): void {
    cancelAnimationFrame(this.request);
    this.request = 0;
  }

  resume(): void {
    if (this.request || this.lost) return;
    this.last = performance.now();
    const loop = (now: number) => {
      this.request = requestAnimationFrame(loop);
      this.governor.frame(now - this.last);
      this.frame((now - this.last) / 1000);
      this.last = now;
    };
    this.request = requestAnimationFrame(loop);
  }

  frame(elapsed: number): void {
    const dt = THREE.MathUtils.clamp(elapsed, 0.001, 0.05);
    const { uniforms, renderer, camera, quality } = this;
    this.frames++;
    uniforms.uT.value += this.options.reducedMotion ? dt * 0.15 : dt;
    // The power-on follows real time, so a slow first second does not stretch it.
    this.intro += Math.min(elapsed, 0.6);

    this.options.onFrame(dt);
    this.powerOn(dt);
    this.readWorld(dt);
    if (!this.options.reducedMotion) this.air.step(dt);
    this.moveCamera(dt);

    if (this.frames < 3 || this.frames % quality.reflectionEvery === 0) {
      this.floor.reflect(renderer, this.scene, camera, [this.architecture.dust]);
    }
    renderer.setRenderTarget(this.post.main);
    renderer.render(this.scene, camera);
    this.post.render(renderer, camera);
    this.placeLabels();
  }

  /** Lines first, then surfaces under the moon, then the lamps, then matter. */
  private powerOn(dt: number): void {
    const { uniforms: u, intro } = this;
    u.uLines.value = smooth(intro, 0, 2.4) * 52;
    u.uWave.value = intro > 4.4 ? 60 : smooth(intro, 0.8, 4.4) * 50;
    u.uCool.value.copy(MOON).multiplyScalar(0.35 + 0.65 * smooth(intro, 1.4, 4));
    u.uWarm.value.copy(LAMPS).multiplyScalar(smooth(intro, 3, 4.6) * this.flicker(intro));
    u.uForm.value = u.uHolo.value = THREE.MathUtils.clamp((intro - 2) / 2.6, 0, 1);
    if (u.uPulse.value < 60) u.uPulse.value += dt * 17;
    u.uMix.value = Math.min(1, u.uMix.value + dt / 1.7);
  }

  /** Old lamps stutter twice before they hold. */
  private flicker(intro: number): number {
    return intro > 4.2 || Math.sin(intro * 41) > -0.35 ? 1 : 0.25;
  }

  private readWorld(dt: number): void {
    const { world, uniforms } = this;
    const quick = toward(dt, 7);
    world.def.nodes.forEach((n, i) => {
      const s = world.nodes[n.id]!;
      const u = uniforms.uN.value[i]!;
      const busy = Math.min(1, s.throughput / (n.capacity * Math.max(1, s.instances)));
      const overload = isOverloaded(s) ? Math.min(1, 0.4 + s.wait) : 0;
      u.x += (busy - u.x) * quick;
      u.y += ((s.down > 0 ? 1 : 0) - u.y) * toward(dt, 3);
      u.z += (overload - u.z) * quick * 0.5;
      u.w += (s.instances - u.w) * quick * 0.5;
    });
    world.flow.forEach((rate, i) => {
      const f = this.architecture.flow[i]!;
      f.x += (rate - f.x) * quick;
    });
    const alarm = Math.min(1, (1 - world.success) * 4);
    uniforms.uGlow.value.set(0.75 + alarm * 0.25, 0.88 - alarm * 0.6, 1 - alarm * 0.85);
  }

  private moveCamera(dt: number): void {
    const { shot, eye, eyeGoal, lens, lensGoal, mouse, camera, options } = this;
    const aspect = this.width / this.height;
    if (this.portrait) {
      // The words stand at the bottom, so the system is lifted above them. The controls need a bit more room.
      eyeGoal.set(0, 2.6, shot.opening ? 16.4 : 15.6);
      Object.assign(lensGoal, { fov: 44, shift: 0, lift: shot.opening ? 0.12 : 0.13 });
    } else {
      // The hall is round, so walking sideways turns the whole room.
      const side = shot.opening ? 0 : SIDE_STEPS[shot.index % SIDE_STEPS.length]! * 2.6;
      const back = 12.6 + Math.max(0, 1.6 - aspect) * 5;
      eyeGoal.set(side, 1.9 + (shot.index % 2) * 0.5, back);
      if (shot.opening) Object.assign(lensGoal, { fov: 49, shift: 0, lift: 0.05 });
      else if (shot.textBeside)
        Object.assign(lensGoal, { fov: 48, shift: this.width > 1000 ? 0.15 : 0.13, lift: 0.03 });
      // Nothing stands beside the system here, so it takes the middle and a longer lens.
      else Object.assign(lensGoal, { fov: 45, shift: 0, lift: 0.05 });
    }
    const k = options.reducedMotion ? 1 : toward(dt, 2.2);
    eye.lerp(eyeGoal, k);
    lens.fov += (lensGoal.fov - lens.fov) * k;
    lens.shift += (lensGoal.shift - lens.shift) * k;
    lens.lift += (lensGoal.lift - lens.lift) * k;
    if (!options.reducedMotion) {
      mouse.sx += (mouse.x - mouse.sx) * toward(dt, 3);
      mouse.sy += (mouse.y - mouse.sy) * toward(dt, 3);
    }

    const open = 1 - smooth(this.intro, 0.2, 4.2);
    camera.position
      .copy(eye)
      .sub(LOOK)
      .applyAxisAngle(UP, -mouse.sx * 0.075);
    camera.position.y += mouse.sy * 0.55 + open * 2.6;
    camera.position.multiplyScalar(1 + open * 0.3).add(LOOK);
    camera.position.y = Math.max(0.6, camera.position.y);
    camera.fov = lens.fov + open * 8;
    camera.lookAt(LOOK);
    camera.rotateZ(-mouse.sx * 0.006);
    camera.setViewOffset(
      this.width,
      this.height,
      -lens.shift * this.width,
      lens.lift * this.height,
      this.width,
      this.height,
    );
    camera.updateMatrixWorld();
  }

  private placeLabels(): void {
    const { nodes } = this.world.def;
    this.labels.length = nodes.length;
    nodes.forEach((n, i) => {
      const p = this.scratch.copy(this.uniforms.uC.value[i]!);
      p.y -= (n.kind === "queue" ? 0.42 : 0.66) * (this.portrait ? 0.74 : 1.14);
      p.project(this.camera);
      const label = (this.labels[i] ??= { x: 0, y: 0 });
      label.x = (p.x * 0.5 + 0.5) * this.width;
      label.y = (0.5 - p.y * 0.5) * this.height;
    });
    this.options.onLabels(this.labels, this.uniforms.uForm.value > 0.85);
  }

  private resize(): void {
    const { canvas } = this.options;
    this.width = Math.max(1, canvas.clientWidth);
    this.height = Math.max(1, canvas.clientHeight);
    const ratio = Math.min(devicePixelRatio || 1, this.quality.dpr);
    const w = Math.max(2, Math.floor(this.width * ratio));
    const h = Math.max(2, Math.floor(this.height * ratio));
    this.renderer.setSize(w, h, false);
    this.post.resize(w, h);
    this.floor.resize(w, h, this.quality.reflectionScale);
    this.uniforms.uPx.value = h;
    this.uniforms.uBeamSteps.value = this.quality.beamSteps;
    this.camera.aspect = this.width / this.height;
    const portrait = this.camera.aspect < PORTRAIT_BELOW;
    if (portrait !== this.portrait) {
      this.portrait = portrait;
      this.architecture.show(this.world.def, portrait, false);
    }
  }

  private point(e: PointerEvent): void {
    this.mouse.x = (e.clientX / this.width) * 2 - 1;
    this.mouse.y = 1 - (e.clientY / this.height) * 2;
    this.raycaster.setFromCamera(new THREE.Vector2(this.mouse.x, this.mouse.y), this.camera);
    const hit = this.raycaster.ray.intersectPlane(this.plane, this.scratch);
    if (hit) this.air.point(hit.x, hit.y);
  }

  private rest(): void {
    this.air.release();
    this.mouse.x = this.mouse.y = 0;
  }
}
