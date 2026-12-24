/** Where things stand on the way from a script to a player. The shader, the page and the shape share it. */

/** Metres from the middle to each of the four checks. */
export const CHECKS = [-1.3, -0.58, 0.14, 0.86] as const;
/** Half the width of a check, and its height over the belt. */
export const [HALF, TALL] = [0.25, 0.92];
/** Height of the belt, where a version starts, and where the belt ends. */
export const [BELT, START, END] = [0.84, -2.06, 1.32];
/** Half a box. */
export const BOX = 0.15;
/** The middle of a box on the belt. */
export const LIES = BELT + BOX + 0.03;
/** Over the heads of the players: the version that they have. */
export const THEIRS = [1.84, 2.12] as const;
/** Metres that a gate falls. */
export const FALLS = 0.62;
/** Numbers for the shader: the box, the gates, the lamps, the players. Four each. */
export const NUMBERS = 16;
