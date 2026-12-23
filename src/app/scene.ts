/**
 * What a visitor did to a system, as the end of an address: `#pinbus&load=6&down=core-service`. It stands
 * after the `#`, because the page router takes an address with another `?` for another page.
 */
export interface Scene {
  /** Id of the section it happened in. The top of a page needs none. */
  section: string;
  load: number;
  autoscale: boolean;
  /** Whether a rate limit guards the way in. */
  limit: boolean;
  /** Names of the queues that are left out. */
  bypass: string[];
  /** The most jobs that may wait for another try where a queue is left out. 0 means no limit. */
  budget: number;
  /** The same, with callers that wait longer after every failed try. */
  backoff: string[];
  /** Names of the queues with a direct call and a circuit breaker in their place. */
  breaker: string[];
  /** The same, with a store to fall back on. */
  fallback: string[];
  /** Names of the services that were taken down. */
  down: string[];
  /** Names of the stores that were taken down, and whose standby took over. */
  standby: string[];
}

/** What an address calls a service: the name on its label, as in `job-queue`. */
export const nameOf = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** How every system starts. An address says only what differs from it. */
export const STANDARD: Scene = {
  section: "",
  load: 2,
  autoscale: true,
  limit: false,
  bypass: [],
  budget: 0,
  backoff: [],
  breaker: [],
  fallback: [],
  down: [],
  standby: [],
};

/** Seconds for which a store lies there before its standby is called. A visitor sees it fall. */
export const SEEN_FALLING = 2.4;

/** The same range and steps as the slider. */
const loadOf = (text: string | null) => {
  const load = Math.round(Number.parseFloat(text ?? "") * 2) / 2;
  return Number.isNaN(load) ? STANDARD.load : Math.min(10, Math.max(1, load));
};
const listOf = (text: string | null) => text?.split(",").filter(Boolean) ?? [];

/** Returns nothing for an address that only names a section, or nothing at all. */
export function readScene(hash: string): Scene | undefined {
  const said = new URLSearchParams(hash.replace(/^#/, ""));
  if (
    ![
      "load",
      "autoscale",
      "limit",
      "bypass",
      "budget",
      "backoff",
      "breaker",
      "fallback",
      "down",
      "standby",
    ].some((key) => said.has(key))
  )
    return undefined;
  const [first] = said;
  return {
    section: first && !first[1] ? first[0] : "",
    load: loadOf(said.get("load")),
    autoscale: said.get("autoscale") !== "off",
    limit: said.get("limit") === "on",
    bypass: listOf(said.get("bypass")),
    budget: Math.min(999, Math.max(0, Math.round(Number(said.get("budget")) || 0))),
    backoff: listOf(said.get("backoff")),
    breaker: listOf(said.get("breaker")),
    fallback: listOf(said.get("fallback")),
    down: listOf(said.get("down")),
    standby: listOf(said.get("standby")),
  };
}

/** The reverse. Empty when everything is as it was. */
export function writeScene(scene: Scene): string {
  const { section, load, autoscale, limit, bypass, budget } = scene;
  const { backoff, breaker, fallback, down, standby } = scene;
  const parts = [
    load !== STANDARD.load && `load=${load}`,
    !autoscale && "autoscale=off",
    limit && "limit=on",
    bypass.length > 0 && `bypass=${bypass.join(",")}`,
    budget > 0 && `budget=${budget}`,
    backoff.length > 0 && `backoff=${backoff.join(",")}`,
    breaker.length > 0 && `breaker=${breaker.join(",")}`,
    fallback.length > 0 && `fallback=${fallback.join(",")}`,
    down.length > 0 && `down=${down.join(",")}`,
    standby.length > 0 && `standby=${standby.join(",")}`,
  ].filter(Boolean);
  return parts.length ? `#${[section, ...parts].filter(Boolean).join("&")}` : "";
}
