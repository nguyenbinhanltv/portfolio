/** Spreads the dots of a form away from the page: it takes longer than one frame. */
import { packed } from "../places";
import { seededRandom } from "../random";
import type { FormName } from "./registry";
import type { Form, FormInfo } from "./types";

export interface Order {
  name: FormName;
  count: number;
  /** What a visitor drew, for the form that can stand as it. */
  art?: string | undefined;
}
/** A form made of a given number of dots, ready for the GPU. */
export interface Cut {
  name: FormName;
  art?: string | undefined;
  info: FormInfo;
  /** Packed, see places.ts. */
  rest: Int16Array<ArrayBuffer>;
  facing: Int8Array;
}

/** Each form is a file of its own, so a page only loads the ones it shows, however many there are. */
export const LOAD: Record<FormName, () => Promise<Form>> = {
  walker: async () => (await import("./walker")).walker,
  pixels: async () => (await import("./pixels")).pixels,
  blades: async () => (await import("./blades")).blades,
  storm: async () => (await import("./storm")).storm,
  whip: async () => (await import("./whip")).whip,
  sprite: async () => (await import("./sprite")).sprite,
  gates: async () => (await import("./gates")).gates,
  scales: async () => (await import("./scales")).scales,
  memories: async () => (await import("./memories")).memories,
  gauge: async () => (await import("./gauge")).gauge,
  level: async () => (await import("./level")).level,
  screens: async () => (await import("./screens")).screens,
  lattice: async () => (await import("./lattice")).lattice,
};

export function cut(form: Form, { name, count, art }: Order): Cut {
  const { sample, ...info } = form;
  const rest = new Float32Array(count * 3);
  const facing = new Int8Array(count * 4);
  sample(seededRandom(11), rest, facing, art);
  return { name, art, info, rest: packed(rest), facing };
}

if (typeof window === "undefined" && typeof self !== "undefined") {
  // Answers leave in the order of the wishes, whichever file arrives first.
  let line = Promise.resolve();
  self.onmessage = ({ data }: MessageEvent<Order>) => {
    const form = LOAD[data.name]();
    const answer = async () => {
      const made = cut(await form, data);
      self.postMessage(made, { transfer: [made.rest.buffer, made.facing.buffer] });
    };
    // One file that does not arrive must not hold up the others.
    line = line.then(answer).catch(() => {});
  };
}
