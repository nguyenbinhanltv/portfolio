import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Cutter } from "./cutter";
import type { Cut, Order } from "./worker";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

function bench() {
  const log: string[] = [];
  const orders: { name: string; answer: () => void }[] = [];
  const cutter = new Cutter(
    ({ name }) => log.push(`got ${name}`),
    () => {
      log.push("start");
      const thread = {
        onmessage: null as ((e: MessageEvent<Cut>) => void) | null,
        postMessage: ({ name }: Order) =>
          orders.push({
            name,
            answer: () => thread.onmessage!({ data: { name } } as MessageEvent<Cut>),
          }),
        terminate: () => log.push("stop"),
      };
      return thread;
    },
  );
  return { log, orders, cutter };
}

it("starts a thread with the first order, and none before", () => {
  const { log, orders, cutter } = bench();
  expect(log).toEqual([]);
  cutter.order({ name: "walker" as Order["name"], count: 1 });
  expect(log).toEqual(["start"]);
  orders[0]!.answer();
  expect(log).toEqual(["start", "got walker"]);
});

it("lets the thread go once nothing is left to do, and starts another one later", () => {
  const { log, orders, cutter } = bench();
  const order = (name: string) => cutter.order({ name: name as Order["name"], count: 1 });
  order("a");
  order("b");
  orders[0]!.answer();
  vi.advanceTimersByTime(60_000);
  // One order is still open.
  expect(log).not.toContain("stop");
  orders[1]!.answer();
  vi.advanceTimersByTime(3000);
  order("c");
  vi.advanceTimersByTime(60_000);
  expect(log).not.toContain("stop");
  orders[2]!.answer();
  vi.advanceTimersByTime(60_000);
  expect(log.at(-1)).toBe("stop");
  order("d");
  expect(log.filter((l) => l === "start")).toHaveLength(2);
});
