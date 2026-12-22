/**
 * What a visitor did to a system, as the end of an address: `#pinbus&load=6&down=core-service`. It stands
 * after the `#`, because the page router takes an address with another `?` for another page.
 */
export interface Scene {
  /** Id of the section it happened in. The top of a page needs none. */
  section: string;
  load: number;
  autoscale: boolean;
  /** Names of the queues that are left out. */
  bypass: string[];
  /** Names of the queues with a direct call and a circuit breaker in their place. */
  breaker: string[];
  /** Names of the services that were taken down. */
  down: string[];
}

/** What an address calls a service: the name on its label, as in `job-queue`. */
export const nameOf = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** How every system starts. An address says only what differs from it. */
export const STANDARD: Scene = {
  section: "",
  load: 2,
  autoscale: true,
  bypass: [],
  breaker: [],
  down: [],
};

/** The same range and steps as the slider. */
const loadOf = (text: string | null) => {
  const load = Math.round(Number.parseFloat(text ?? "") * 2) / 2;
  return Number.isNaN(load) ? STANDARD.load : Math.min(10, Math.max(1, load));
};
const listOf = (text: string | null) => text?.split(",").filter(Boolean) ?? [];

/** Returns nothing for an address that only names a section, or nothing at all. */
export function readScene(hash: string): Scene | undefined {
  const said = new URLSearchParams(hash.replace(/^#/, ""));
  if (!["load", "autoscale", "bypass", "breaker", "down"].some((key) => said.has(key)))
    return undefined;
  const [first] = said;
  return {
    section: first && !first[1] ? first[0] : "",
    load: loadOf(said.get("load")),
    autoscale: said.get("autoscale") !== "off",
    bypass: listOf(said.get("bypass")),
    breaker: listOf(said.get("breaker")),
    down: listOf(said.get("down")),
  };
}

/** The reverse. Empty when everything is as it was. */
export function writeScene({ section, load, autoscale, bypass, breaker, down }: Scene): string {
  const parts = [
    load !== STANDARD.load && `load=${load}`,
    !autoscale && "autoscale=off",
    bypass.length > 0 && `bypass=${bypass.join(",")}`,
    breaker.length > 0 && `breaker=${breaker.join(",")}`,
    down.length > 0 && `down=${down.join(",")}`,
  ].filter(Boolean);
  return parts.length ? `#${[section, ...parts].filter(Boolean).join("&")}` : "";
}
