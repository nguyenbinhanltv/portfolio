import * as THREE from "three";
import type { HallAssets } from "./assets";
import { roomOf } from "./buildings";
import type { Floor } from "./floor";
import { LOOKS_OUT, Outside } from "./outside";
import { createRoom, openFront, openSky, SKETCH } from "./room";
import type { Uniforms } from "./uniforms";

/** How many stay in memory, unless more of them are wanted at once. */
const MOST = 3;

interface Building {
  name: string;
  assets: HallAssets;
  room: THREE.Group;
}

/**
 * What stands around the system: walls, floor, plants, and the light that was baked for them. The
 * basin, the lamp ring and the system itself never move. So another building can take the place of this
 * one while nobody looks, and everything that happens to the system works there as well. For that,
 * each building keeps what the shaders count on:
 *
 * - a basin in the middle, 5.25 m from there to its rim, and the ring of projectors 7.6 m above it;
 * - an opening in the roof where OCULUS says, at least as wide;
 * - 14 lamps around the wall, 18 degrees apart, about 12 m from the middle.
 *
 * The surface is no building but lies on the roof of all of them. Eyes over the oculus see it.
 */
export class Surroundings {
  /** Holds the walls of every building in memory. Only one of them is visible. */
  readonly group = new THREE.Group();
  /** The one where the visitor is comes last. */
  private readonly buildings: Building[] = [];
  outside: Outside | undefined;
  /** Whether the visitor is on the roof of that building. */
  private up = false;

  constructor(
    private readonly uniforms: Uniforms,
    private readonly floor: Floor,
  ) {}

  /** Where the visitor is. */
  get place(): string | undefined {
    return this.up ? "surface" : this.building;
  }

  /** The building that stands, also while the visitor is on its roof. */
  get building(): string | undefined {
    return this.buildings.at(-1)?.name;
  }

  has(name: string): boolean {
    return name === "surface" ? !!this.outside : this.buildings.some((b) => b.name === name);
  }

  /** Takes in what lies on the roof. */
  raise(assets: HallAssets, tConcrete: { value: THREE.Texture }): THREE.Group {
    this.outside = new Outside(this.uniforms, assets, tConcrete, SKETCH);
    const { group } = this.outside;
    group.visible = false;
    this.group.add(group);
    return group;
  }

  /** Takes in a building that has arrived. Nobody sees it before `enter`. */
  add(name: string, assets: HallAssets): THREE.Group {
    const room = createRoom(this.uniforms, assets, name);
    room.visible = false;
    this.group.add(room);
    // It comes right before the one where the visitor is, as the youngest of those that wait.
    this.buildings.splice(Math.max(0, this.buildings.length - 1), 0, { name, assets, room });
    return room;
  }

  /** Puts this building around the system. Without it everything stays as it is. */
  enter(name: string): boolean {
    if (name === "surface") {
      if (!this.outside) return false;
      this.up = true;
      this.uniforms.uSharp.value.fromArray(roomOf(name).sharp);
      return true;
    }
    this.up = false;
    return this.put(name);
  }

  /** Changes the building under the feet of a visitor on the roof. */
  under(name: string): void {
    if (name !== this.building && this.put(name))
      this.uniforms.uSharp.value.fromArray(roomOf("surface").sharp);
  }

  private put(name: string): boolean {
    const at = this.buildings.findIndex((b) => b.name === name);
    if (at < 0) return false;
    const [building] = this.buildings.splice(at, 1) as [Building];
    this.buildings.push(building);
    for (const { room } of this.buildings) room.visible = room === building.room;
    openSky(building.room, this.open);
    this.floor.wear(building.assets);
    this.uniforms.uLightScale.value.copy(building.assets.lightScale);
    const { lamps, ripples, sharp, boards } = roomOf(name);
    this.uniforms.uBoards.value = Number(!!boards);
    this.uniforms.uLampTint.value.fromArray(lamps);
    this.uniforms.uRippled.value = ripples;
    this.uniforms.uSharp.value.fromArray(sharp);
    return true;
  }

  /**
   * The camera may stand outside of the walls. Then it looks through the one before it. Over the oculus
   * it sees the roof, and the real sky.
   */
  seenFrom(eye: THREE.Vector3): void {
    const now = this.buildings.at(-1);
    if (!now) return;
    openFront(now.room, eye);
    this.show(eye.y > LOOKS_OUT && now.name !== "shaft");
  }

  private show(open: boolean): void {
    if (!this.outside || this.outside.group.visible === open) return;
    this.outside.group.visible = open;
    for (const { room } of this.buildings) openSky(room, open);
  }

  /** Whether the visitor sees what is on the roof. */
  get open(): boolean {
    return this.outside?.group.visible ?? false;
  }

  /** The water mirrors what is in the hall. For that the sky lies over the oculus again. */
  indoors(draw: () => void): void {
    const { open } = this;
    this.show(false);
    draw();
    this.show(open);
  }

  /** A GPU that has lost its memory needs all pictures again. */
  async revive(): Promise<void> {
    const all = this.buildings.map(({ assets }) => assets);
    if (this.outside) all.push(this.outside.assets);
    await Promise.all(all.map((assets) => assets.revive()));
  }

  /** Forgets the oldest ones, but never one that is wanted or the one where the visitor is. */
  tidy(wanted: ReadonlySet<string>): void {
    while (this.buildings.length > MOST) {
      const old = this.buildings.findIndex(
        ({ name }) => name !== this.building && !wanted.has(name),
      );
      if (old < 0) return;
      this.forget(...(this.buildings.splice(old, 1) as [Building]));
    }
  }

  private forget({ assets, room }: Building): void {
    this.group.remove(room);
    room.traverse((o) => {
      const { geometry, material } = o as Partial<THREE.Mesh>;
      geometry?.dispose();
      (material as THREE.Material | undefined)?.dispose();
    });
    assets.dispose();
  }
}
