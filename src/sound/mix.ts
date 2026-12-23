import type { Heard } from "./heard";
import { ROOMS } from "./rooms";

/** How loud each layer is, as a factor for its signal, and what bends it. */
export interface Mix {
  water: number;
  rain: number;
  /** The heavy part of the rain, which is only there in a downpour. */
  pour: number;
  wind: number;
  /** Hertz: the faster the camera, the higher the wind. */
  gust: number;
  hum: number;
  fire: number;
  /** Drops a second. */
  drops: number;
  /** The highest tone that gets through, in hertz. Under water everything is dull. */
  through: number;
  /** How close the system sounds. It hangs far below somebody on the roof. */
  near: number;
  /** Factor for every pitch. Slow time sounds deep. */
  pitch: number;
}

const clamp = (x: number, low = 0, high = 1) => Math.min(high, Math.max(low, x));

/** At this speed, in metres a second, the wind of the flight is as loud as it gets. */
const FAST = 16;
const OPEN = 18000;
const MUFFLED = 420;

export function mixOf(heard: Heard, out: Mix): Mix {
  const room = ROOMS[heard.place];
  // What falls and flows does so in the time of the hall. Still water makes no sound.
  const flows = clamp(heard.pace);
  const rain = clamp(heard.rain) * flows;
  const outside = heard.place === "surface";
  const near = Math.exp(-Math.max(0, heard.above - 1) / 7);
  out.water = room.water * (0.35 + 0.65 * near) * flows;
  // Indoors it only rains through the oculus, and in the shaft it is heard from far above.
  out.rain = Math.pow(rain, 0.8) * (outside ? 1 : heard.place === "shaft" ? 0.15 : 0.7);
  out.pour = rain * rain * (outside ? 1 : 0.8);
  const flight = clamp(heard.speed / FAST);
  out.wind = clamp(room.wind * 0.55 + Math.pow(flight, 1.5) * 0.9) * (0.25 + 0.75 * flows);
  out.gust = 260 + 700 * flight + (outside ? 120 : 0);
  // They hang on the same mains as the lamps.
  out.hum = room.hum * clamp(heard.power);
  out.fire = room.fire * clamp(0.35 + heard.kiln * 0.65);
  out.drops = room.drops * flows * (heard.place === "shaft" ? 1 : 1 + 2 * rain);
  out.through = OPEN * Math.pow(MUFFLED / OPEN, clamp(heard.under));
  out.near = (outside ? 0.3 : 1) * (1 - 0.6 * clamp(heard.under));
  out.pitch = 0.55 + 0.45 * flows;
  return out;
}

/** How loud the note of one service is. It goes out with the lamp of that service, and with the mains. */
export function noteOf(heard: Heard, i: number): number {
  if (heard.system === undefined) return i < 2 ? 0.9 * clamp(heard.power) : 0;
  if (i >= heard.services) return 0;
  // The lowest ones carry the chord, but each has to be missed when it is gone.
  const level = 1 / (1 + i * 0.1);
  return level * heard.up[i]! * clamp(heard.power) * (0.75 + 0.25 * clamp(heard.strain[i]!));
}

/** Beats a second between the two halves of a note: calm at rest, a tremble at the limit. */
export function beatOf(strain: number): number {
  const over = clamp((strain - 0.7) / 0.6);
  return 0.18 + 5.4 * over * over;
}
