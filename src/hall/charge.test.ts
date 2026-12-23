import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { findSystem } from "../content/systems";
import { createWorld } from "../sim/engine";
import { Charge, drawn } from "./charge";
import { placeNode } from "./shapes";
import { createUniforms } from "./uniforms";

const DT = 1 / 60;

function setUp(slug = "warranty") {
  const def = findSystem(slug);
  const world = createWorld(def);
  const uniforms = createUniforms();
  def.nodes.forEach((n, i) => {
    uniforms.uC.value[i]!.copy(placeNode(n, "wide"));
    uniforms.uN.value[i]!.set(0.4, 0, 0, 1);
  });
  uniforms.uForm.value = 1;
  uniforms.uRain.value = 0.9;
  const charge = new Charge(uniforms);
  const at = (id: string) => def.nodes.findIndex((n) => n.id === id);
  const behind = (id: string) => uniforms.uN.value[at(id)]!.set(1, 0, 1, 2);
  const level = (id: string) => uniforms.uCharge.value[at(id)]!;
  const run = (seconds: number, since = Infinity, ray?: THREE.Ray) => {
    for (let i = 0; i < seconds / DT; i++) charge.step(DT, world, "wide", since + i * DT, ray);
  };
  return { def, uniforms, charge, at, behind, level, run };
}

/** What only the shader reads. */
const inside = (charge: Charge) =>
  (charge.mesh.material as THREE.ShaderMaterial).uniforms as Record<string, { value: never }>;

describe("the charge before lightning", () => {
  it("needs both a downpour and a service at its limit", () => {
    expect(drawn(0, 1, 1)).toBe(0);
    expect(drawn(0.2, 1, 1)).toBe(0);
    expect(drawn(1, 0.5, 0)).toBe(0);
    expect(drawn(1, 1, 0)).toBeCloseTo(0.5);
    expect(drawn(1, 1, 1)).toBe(1);
    expect(drawn(0.6, 1, 1)).toBeLessThan(drawn(0.8, 1, 1));
  });

  it("builds up slowly enough to act, and leaves as soon as the load is gone", () => {
    const { behind, level, run, uniforms, at, charge } = setUp();
    behind("api");
    run(0.5);
    expect(level("api")).toBeLessThan(0.45);
    run(4);
    expect(level("api")).toBeGreaterThan(0.9);
    expect(level("pg")).toBe(0);
    expect(charge.mesh.visible).toBe(true);
    uniforms.uN.value[at("api")]!.set(0.4, 0, 0, 2);
    run(2);
    expect(level("api")).toBe(0);
    expect(charge.mesh.visible).toBe(false);
    expect(charge.fire.power).toBe(0);
  });

  it("is spent by lightning, wherever it struck", () => {
    const { behind, level, run } = setUp();
    behind("api");
    behind("work");
    run(5);
    run(0.3, 0);
    expect(level("api")).toBeLessThan(0.01);
    expect(level("work")).toBeLessThan(0.01);
  });

  it("does not hold on to what falls, nor to screens and the systems of others", () => {
    const { behind, level, run, uniforms, at } = setUp("pinbus");
    for (const id of ["app", "cab", "pay", "core"]) behind(id);
    run(5);
    expect(["app", "cab", "pay"].map(level)).toEqual([0, 0, 0]);
    expect(level("core")).toBeGreaterThan(0.9);
    uniforms.uN.value[at("core")]!.y = 0.6;
    run(2);
    expect(level("core")).toBe(0);
  });

  it("lets a shape keep its arcs when a stronger one joins", () => {
    const { behind, run, charge, uniforms, at } = setUp();
    behind("sock");
    run(3);
    const bodies = inside(charge).uBody!.value as THREE.Vector4[];
    const first = bodies[0]!.clone();
    for (const id of ["api", "work", "pg"]) behind(id);
    uniforms.uN.value[at("sock")]!.z = 0.2;
    run(3);
    expect(bodies[0]!.x).toBe(first.x);
    expect(bodies.filter((b) => b.w > 0)).toHaveLength(3);
  });

  it("reaches for a hand that comes close, and only then", () => {
    const { behind, run, charge, uniforms, at } = setUp();
    behind("api");
    run(5);
    const hand = inside(charge).uHand!.value as THREE.Vector4;
    const eye = new THREE.Vector3(0, 3, 14);
    const toward = (x: number) => {
      const goal = uniforms.uC.value[at("api")]!.clone();
      goal.x += x;
      return new THREE.Ray(eye, goal.sub(eye).normalize());
    };
    run(DT);
    expect(hand.w).toBe(0);
    run(DT, Infinity, toward(-1));
    expect(hand.w).toBeGreaterThan(0.9);
    // In front of the glass, not inside it.
    expect(hand.z).toBeGreaterThan(uniforms.uC.value[at("api")]!.z + 0.4);
    run(DT, Infinity, toward(-4));
    expect(hand.w).toBe(0);
  });
});
