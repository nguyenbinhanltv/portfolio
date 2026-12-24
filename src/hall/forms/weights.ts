/**
 * The balance of scales.ts in metres and radians, for the shader as well: how high its beam is, how long
 * each arm, where the fighters stand, the size of a pan, and how far it leans when one side has won.
 */
export const SCALES = { high: 3.8, arm: 1.7, floor: 1.96, pan: 0.7, tilt: 0.3 } as const;
/** What moves. Each side has four: its pan, its people, their weapons, and the tethers to the stall. */
export const BONES = { beam: 1, left: 2, right: 6 } as const;
