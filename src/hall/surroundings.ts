import * as THREE from "three";
import type { HallAssets } from "./assets";
import { roomOf } from "./buildings";
import type { Floor } from "./floor";
import { createRoom, openFront } from "./room";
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
 */
export class Surroundings {
  /** Holds the walls of every building in memory. Only one of them is visible. */
  readonly group = new THREE.Group();
  /** The one where the visitor is comes last. */
  private readonly buildings: Building[] = [];

  constructor(
    private readonly uniforms: Uniforms,
    private readonly floor: Floor,
  ) {}

  /** Where the visitor is. */
  get place(): string | undefined {
    return this.buildings.at(-1)?.name;
  }

  has(name: string): boolean {
    return this.buildings.some((b) => b.name === name);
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
    const at = this.buildings.findIndex((b) => b.name === name);
    if (at < 0) return false;
    const [building] = this.buildings.splice(at, 1) as [Building];
    this.buildings.push(building);
    for (const { room } of this.buildings) room.visible = room === building.room;
    this.floor.wear(building.assets);
    this.uniforms.uLightScale.value.copy(building.assets.lightScale);
    const { lamps, ripples, sharp } = roomOf(name);
    this.uniforms.uLampTint.value.fromArray(lamps);
    this.uniforms.uRippled.value = ripples;
    this.uniforms.uSharp.value.fromArray(sharp);
    return true;
  }

  /** The camera may stand outside of the walls. Then it looks through the one before it. */
  seenFrom(eye: THREE.Vector3): void {
    const now = this.buildings.at(-1);
    if (now) openFront(now.room, eye);
  }

  /** A GPU that has lost its memory needs all pictures again. */
  async revive(): Promise<void> {
    await Promise.all(this.buildings.map(({ assets }) => assets.revive()));
  }

  /** Forgets the oldest ones, but never one that is wanted or the one where the visitor is. */
  tidy(wanted: ReadonlySet<string>): void {
    while (this.buildings.length > MOST) {
      const old = this.buildings.findIndex(({ name }) => name !== this.place && !wanted.has(name));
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
