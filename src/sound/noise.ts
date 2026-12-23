import { seededRandom } from "../hall/random";
import type { Room } from "./rooms";

/** White noise that can be repeated without a click: its end runs into its beginning. */
export function hiss(samples: number, seed = 7): Float32Array<ArrayBuffer> {
  const random = seededRandom(seed);
  const out = new Float32Array(samples);
  for (let i = 0; i < samples; i++) out[i] = random() * 2 - 1;
  return out;
}

/**
 * The echo of a room in one ear: noise that dies away, the high tones first. Walls and air take more
 * of those with every turn, which is what tells stone from timber.
 */
export function echoOf(
  { echo, bright }: Pick<Room, "echo" | "bright">,
  rate: number,
  seed: number,
): Float32Array<ArrayBuffer> {
  const random = seededRandom(seed);
  const out = new Float32Array(Math.ceil(echo * rate));
  // The first wall is a few metres away, except for the smallest rooms.
  const first = Math.floor(Math.min(0.018, echo * 0.02) * rate * (1 + 0.3 * random()));
  let low = 0;
  let energy = 0;
  for (let i = first; i < out.length; i++) {
    const t = (i - first) / rate / echo;
    // One pole that closes as time goes on.
    const open = 0.04 + 0.86 * bright * Math.exp(-3.2 * t);
    low += (random() * 2 - 1 - low) * open;
    // Down to a thousandth at the end, and to nothing at the last sample.
    const x = (low / Math.sqrt(open)) * Math.exp(-6.9 * t) * (1 - t);
    out[i] = x;
    energy += x * x;
  }
  // The same loudness for every room, whatever its size.
  const scale = 1 / Math.sqrt(energy || 1);
  for (let i = 0; i < out.length; i++) out[i]! *= scale;
  return out;
}

/** Crackling wood: short pops at random moments, most of them small. It can be repeated. */
export function crackle(seconds: number, rate: number, seed = 11): Float32Array<ArrayBuffer> {
  const random = seededRandom(seed);
  const out = new Float32Array(Math.floor(seconds * rate));
  for (let n = 0; n < seconds * 9; n++) {
    const at = Math.floor(random() * out.length);
    const size = 0.08 + 0.92 * random() ** 6;
    const long = (0.0015 + 0.007 * random()) * rate;
    let low = 0;
    const open = 0.25 + 0.6 * random();
    for (let i = 0; i < long * 6; i++) {
      low += (random() * 2 - 1 - low) * open;
      out[(at + i) % out.length]! += low * size * Math.exp(-i / long);
    }
  }
  return out;
}
