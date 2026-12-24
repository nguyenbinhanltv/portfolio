/** What the thief of memories.ts can lose, for the page and the shader as well. In this order. */
export const BURNS = ["Mountain Dusk", "Moonlit Pond", "Flash Cut", "Master's Name"] as const;
/** Bones: the memories that stay, the first that burns, the blade, and the master. */
export const BONES = { kept: 1, first: 2, blade: 6, master: 7 } as const;

/** Seven cards in a fan. */
const COUNT = 7;
export const FAN = { y: 2.22, z: -0.2, radius: 2.02, apart: (22.5 * Math.PI) / 180 } as const;
/** The middle of a card in the hall, counted from the left. */
export const placeOf = (i: number): [x: number, y: number, z: number] => {
  const a = (i - (COUNT - 1) / 2) * FAN.apart;
  return [Math.sin(a) * FAN.radius, FAN.y + Math.cos(a) * FAN.radius, FAN.z];
};
/** The first one that burns hangs in the middle. */
export const FIRST = placeOf((COUNT - 1) / 2);
