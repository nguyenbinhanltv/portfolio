import { describe, expect, it } from "vitest";
import { placesOf } from "../content/places";
import { problemPlaces } from "../content/problems";
import { almost, cut, find, type Piece } from "./find";
import { TRIES } from "./tries";

const places = placesOf([], []).flatMap((g) => g.places);
const look = (typed: string) => find(places, typed).found;
const names = (typed: string) => look(typed).map(({ place }) => place.to);
const said = (line: Piece[]) => line.map(([text]) => text).join("");
const asked = (line: Piece[]) => line.filter(([, hit]) => hit).map(([text]) => text);
const [warranty, dashcam, pinbus, vitachain] = [
  "work/warranty/",
  "work/dashcam/",
  "work/pinbus/",
  "work/vitachain/",
];

describe("the search", () => {
  it("finds a skill in every project that used it, and shows the line that says so", () => {
    const found = look("redis");
    expect(found.map((f) => f.place.to)).toEqual([warranty, dashcam, pinbus, vitachain]);
    for (const f of found) expect(asked(f.line)).toContain("Redis");
    expect(names("mysql")).toEqual([dashcam]);
    expect(names("rabbitmq")).toEqual([pinbus]);
  });

  it("prefers the sentence about what it was used for, and leads there", () => {
    const [first, second] = look("redis");
    expect(first!.to).toBe(`${warranty}#heavy-work-leaves-the-request`);
    expect(second!.to).toBe(`${dashcam}#a-lock-on-every-slot`);
    // Nothing but the list names it there.
    const [listed] = look("angular");
    expect([said(listed!.where), listed!.to]).toEqual(["Built with", `${dashcam}#facts`]);
  });

  it("leads to the part that says the line, wherever there is one", () => {
    const typed = ["redis", "team", "aws", "japan", "lock", "cqrs", "oleqima", "certificate"];
    for (const f of typed.flatMap(look)) {
      const [page, part] = f.to.split("#");
      const lines = f.place.says.filter(([where]) => where === said(f.where));
      expect(page).toBe(f.place.to.split("#")[0]);
      if (part && !f.place.to.includes("#")) expect(lines.map(([, , at]) => at)).toContain(part);
    }
  });

  it("does not lead to the same part twice", () => {
    const all = [...places, ...problemPlaces];
    for (const typed of ["redis", "redis lock", "double booking", "kubernetes"]) {
      const to = find(all, typed).found.map((f) => f.to);
      expect(new Set(to).size, typed).toBe(to.length);
    }
  });

  it("only ever shows words of the page", () => {
    for (const typed of ["redis", "team", "aws", "payments", "japan", "lock", "kubernets", "cqrs"])
      for (const f of look(typed)) {
        const shown = said(f.line).replace(/^… | …$/g, "");
        const at = f.place.says.filter(([where]) => where === said(f.where));
        expect(
          at.some(([, text]) => text.includes(shown)),
          shown,
        ).toBe(true);
        expect(said(f.title)).toBe(f.place.title);
        expect(said(f.tag)).toBe(f.place.tag);
        // Something in each answer is what was asked for.
        expect([f.title, f.tag, f.where, f.line].some((p) => asked(p).length)).toBe(true);
      }
  });

  it("has good examples to begin with", () => {
    for (const word of TRIES) {
      expect(find(places, word).close).toBe(false);
      expect(names(word).length, word).toBeGreaterThan(2);
    }
  });

  it("knows other words for the same thing", () => {
    // Three of the four run on EKS, one on servers of its own, and all of them are Kubernetes.
    for (const typed of ["kubernetes", "k8s"])
      for (const to of [warranty, dashcam, pinbus, vitachain]) expect(names(typed)).toContain(to);
    expect(names("aws")).not.toContain(dashcam);
    expect(names("node.js")).toContain(vitachain);
    expect(names("nodejs")).toEqual(names("Node.js"));
    expect(names("reactjs")).toEqual(names("React"));
    expect(names("java")).toEqual([pinbus, vitachain, "about/"]);
    expect(names("queues")).toEqual(expect.arrayContaining([warranty, pinbus]));
    expect(names("hire")).toEqual(["#contact"]);
  });

  it("needs all of the words, and skips those that say nothing", () => {
    expect(names("spring boot")).toEqual([pinbus, vitachain, "about/"]);
    expect(names("redis mysql")).toEqual([dashcam]);
    expect(names("experience with mqtt")).toEqual(names("mqtt"));
    expect(names("tech lead").slice(0, 3)).toEqual([warranty, dashcam, vitachain]);
    expect(names("tech lead")).not.toContain(pinbus);
  });

  it("puts a title first", () => {
    expect(names("dashcam")[0]).toBe(dashcam);
    expect(names("claims")[0]).toBe(warranty);
    expect(names("about")[0]).toBe("about/");
  });

  it("forgives one wrong letter, but only if nothing is right", () => {
    for (const typed of ["kubernets", "kuberentes", "kubernettes", "kubarnetes"])
      expect(names(typed)).toContain(dashcam);
    expect(almost("postgress", "postgresql")).toBe(true);
    expect(almost("redis", "react")).toBe(false);
    expect(almost("rust", "trust")).toBe(false);
  });

  it("says nothing where the site says nothing", () => {
    for (const typed of ["kafka", "cobol", "salesforce", "terraform", "", "   ", "?!"])
      expect(names(typed), typed).toEqual([]);
  });

  it("does not take a word apart that belongs together", () => {
    expect(asked(look("socket.io")[0]!.line)).toEqual(["Socket.IO"]);
    // One letter is not the beginning of a word that somebody looks for.
    expect(names("e")).toEqual([]);
  });

  it("does not take the language Go for a word", () => {
    expect(names("go")).toEqual([]);
    expect(names("c")).toEqual([]);
    // Somebody who is still typing gets an answer after two letters.
    expect(names("re").length).toBeGreaterThan(2);
  });

  it("shows one sentence of a long text, and the part of a long list around the hit", () => {
    expect(said(look("cloudwatch")[0]!.line)).toBe("CloudWatch monitors it.");
    expect(said(look("two drivers")[0]!.line)).toMatch(/^A Redis lock guards the booking/);
    const list =
      "one two three four five six seven eight nine ten eleven twelve thirteen fourteen ";
    const short = said(
      cut([
        [list, false],
        ["Redis", true],
        [` ${list}${list}`, false],
      ]),
    );
    expect(short).toMatch(/^… .*fourteen Redis one two.*\w …$/);
    expect(short.length).toBeLessThan(150);
    expect(cut([[list + list, false]])).toEqual([[list + list, false]]);
  });

  it("says when nothing has all of it", () => {
    expect(find(places, "aws").close).toBe(false);
    const { found, close } = find(places, "aws lambda");
    expect(close).toBe(true);
    expect(found.map(({ place }) => place.to)).toEqual(names("aws"));
    expect(find(places, "event driven architecture")).toMatchObject({ close: true });
    expect(find(places, "kafka lambda terraform").found).toEqual([]);
  });
});
