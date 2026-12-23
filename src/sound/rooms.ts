import type { PlaceName } from "../hall/buildings";

/** What a place sounds like. Levels run from 0 to 1. */
export interface Room {
  /** Seconds until an echo has died away. */
  echo: number;
  /** How much of the high tones the walls throw back. */
  bright: number;
  /** How loud the echo is beside the sound itself. */
  wet: number;
  /** The lowest note of its lamps, in hertz. */
  root: number;
  /** Lapping at the rim of the basin. */
  water: number;
  /** Transformers and fans. */
  hum: number;
  wind: number;
  fire: number;
  /** Drops a second that fall into the water. */
  drops: number;
}

const HALL: Room = {
  echo: 3.4,
  bright: 0.55,
  wet: 0.55,
  root: 98,
  water: 0.8,
  hum: 0.25,
  wind: 0.12,
  fire: 0,
  drops: 0.22,
};

/** The roots belong to one scale, so the way from room to room is a melody and no accident. */
export const ROOMS: Record<PlaceName, Room> = {
  hall: HALL,
  // Paper swallows the high tones.
  archive: { ...HALL, echo: 1.1, bright: 0.25, wet: 0.3, root: 82.4, water: 0.6, wind: 0.04 },
  dispatch: { ...HALL, echo: 1.7, bright: 0.5, wet: 0.34, root: 110, water: 0.5, hum: 0.5 },
  // Steel doors all around, and chargers behind them.
  station: { ...HALL, echo: 2.3, bright: 0.85, wet: 0.45, root: 123.5, water: 0.5, hum: 0.9 },
  vault: { ...HALL, echo: 4.2, bright: 0.4, wet: 0.6, root: 73.4, water: 0.6, hum: 0.4 },
  // Timber: a short, warm echo, and the kiln.
  workshop: {
    ...HALL,
    echo: 0.7,
    bright: 0.4,
    wet: 0.24,
    water: 0.5,
    hum: 0.1,
    fire: 1,
    drops: 0.1,
  },
  // Under the basin, 31 m deep.
  shaft: {
    ...HALL,
    echo: 5.4,
    bright: 0.45,
    wet: 0.8,
    root: 65.4,
    water: 0.4,
    wind: 0.2,
    drops: 1.4,
  },
  // Nothing throws a sound back under the open sky.
  surface: { ...HALL, echo: 0.2, bright: 0.3, wet: 0.05, water: 0, hum: 0, wind: 1, drops: 0 },
};

/**
 * The services stand in one chord, however many there are: a missing one is heard, and never a wrong one.
 * Nothing but fifths and octaves, so it is neither glad nor sad, and fits under rain and under an outage.
 */
export const CHORD = [1, 3 / 2, 2, 9 / 4, 3, 4, 9 / 2, 6] as const;
