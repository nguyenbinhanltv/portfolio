import { describe, expect, it } from "vitest";
import { inBoth, listed, type Pair, pick, readPair, writePair } from "./pair";

const known = ["warranty", "dashcam", "pinbus", "vitachain"];
const usual: Pair = ["warranty", "dashcam"];
const read = (hash: string) => readPair(hash, known, usual);

describe("the address of a comparison", () => {
  it("names both projects, and comes back the same", () => {
    expect(read("#pinbus+vitachain")).toEqual(["pinbus", "vitachain"]);
    for (const a of known)
      for (const b of known) if (a !== b) expect(read(writePair([a, b]))).toEqual([a, b]);
  });
  it("needs only one of them", () => {
    expect(read("#pinbus")).toEqual(["pinbus", "warranty"]);
    expect(read("#warranty")).toEqual(["warranty", "dashcam"]);
    expect(read("#dashcam+dashcam")).toEqual(["dashcam", "warranty"]);
  });
  it("falls back when it says nothing that is known", () => {
    for (const hash of ["", "#", "#contact", "#load=6", "#+"]) expect(read(hash)).toEqual(usual);
    expect(read("#nobody+pinbus")).toEqual(["pinbus", "warranty"]);
  });
});

describe("a pick", () => {
  it("changes one side", () => {
    expect(pick(usual, 0, "pinbus")).toEqual(["pinbus", "dashcam"]);
    expect(pick(usual, 1, "pinbus")).toEqual(["warranty", "pinbus"]);
  });
  it("never leaves the same project on both sides", () => {
    expect(pick(usual, 0, "dashcam")).toEqual(["dashcam", "warranty"]);
    expect(pick(usual, 1, "warranty")).toEqual(["dashcam", "warranty"]);
  });
});

it("finds and lists what two projects share", () => {
  expect(inBoth(["React", "Redis", "Vue"], ["Vue", "React"])).toEqual(["React", "Vue"]);
  expect(listed(["React"])).toBe("React");
  expect(listed(["React", "Redis", "Vue"])).toBe("React, Redis and Vue");
  expect(listed([])).toBe("");
});
