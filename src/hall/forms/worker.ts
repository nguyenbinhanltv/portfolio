/** Spreads the dots of a form away from the page: it takes longer than one frame. */
import { packed } from "../places";
import { seededRandom } from "../random";
import { FORMS, type FormName } from "./registry";
import type { FormInfo } from "./types";

export interface Order {
  name: FormName;
  count: number;
}
/** A form made of a given number of dots, ready for the GPU. */
export interface Cut {
  name: FormName;
  info: FormInfo;
  /** Packed, see places.ts. */
  rest: Int16Array<ArrayBuffer>;
  facing: Int8Array;
}

export function cut({ name, count }: Order): Cut {
  const { sample, ...info } = FORMS[name];
  const rest = new Float32Array(count * 3);
  const facing = new Int8Array(count * 4);
  sample(seededRandom(11), rest, facing);
  return { name, info, rest: packed(rest), facing };
}

if (typeof window === "undefined" && typeof self !== "undefined")
  self.onmessage = ({ data }: MessageEvent<Order>) => {
    const made = cut(data);
    self.postMessage(made, { transfer: [made.rest.buffer, made.facing.buffer] });
  };
