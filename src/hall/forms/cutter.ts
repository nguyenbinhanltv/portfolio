import type { Cut, Order } from "./worker";

/** Milliseconds without work after which the other thread goes home. */
const IDLE = 6000;

type Thread = Pick<Worker, "postMessage" | "terminate"> & {
  onmessage: ((e: MessageEvent<Cut>) => void) | null;
};

const start = (): Thread => new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });

/**
 * Has forms cut on another thread. Most pages show none, and the others need it for a moment, so the
 * thread only exists while there is work: it takes several megabytes even when it does nothing.
 */
export class Cutter {
  private thread: Thread | undefined;
  private open = 0;
  private rest: ReturnType<typeof setTimeout> | undefined;

  constructor(
    private readonly deliver: (cut: Cut) => void,
    private readonly begin: () => Thread = start,
  ) {}

  order(order: Order): void {
    clearTimeout(this.rest);
    this.open++;
    if (!this.thread) {
      this.thread = this.begin();
      this.thread.onmessage = ({ data }) => {
        if (--this.open === 0) this.rest = setTimeout(() => this.stop(), IDLE);
        this.deliver(data);
      };
    }
    this.thread.postMessage(order);
  }

  private stop(): void {
    this.thread?.terminate();
    this.thread = undefined;
  }
}
