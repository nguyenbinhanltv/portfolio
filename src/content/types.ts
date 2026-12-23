export type NodeKind = "client" | "device" | "service" | "queue" | "store" | "external";

export interface SystemNode {
  id: string;
  kind: NodeKind;
  label: string;
  /** Layout position: x runs with the flow (-1.5 to 1.5), y is down, z is toward the visitor. */
  at: [x: number, y: number, z: number];
  /** Work one instance finishes per second, in the same unit as load. */
  capacity: number;
  min: number;
  max: number;
}

export interface SystemLink {
  from: string;
  to: string;
  /** Share of the finished work that continues along this link. */
  share: number;
  /** Async links do not make the visitor wait. */
  async?: boolean;
}

/** A failure the visitor can replay. Its outcome is checked in sim/systems.test.ts. */
export interface Scenario {
  name: string;
  text: string;
  action: string;
  load: number;
  drop?: string;
}

/** One stop on the walk through a system. The hall lights its nodes while it is read. */
export interface Step {
  name: string;
  text: string;
  /** Empty lights the whole system. */
  nodes: string[];
}

export interface Decision {
  chose: string;
  over: string;
  because: string;
  cost: string;
}

export interface SystemDef {
  slug: string;
  title: string;
  /** The title in search results, where nothing around it says what is inside. */
  search: string;
  /** The one technical word shown next to the title on the home page. */
  tag: string;
  summary: string;
  facts: [term: string, detail: string][];
  /** How the system works, in reading order. Facts only, taken from the public CV. */
  steps: Step[];
  /** Shown on the project page once filled in. Leave empty rather than guess. */
  decisions: Decision[];
  scenario: Scenario;
  /** Share of incoming traffic that enters at each node. */
  entry: Record<string, number>;
  /** Listed upstream first: the simulation walks this order. */
  nodes: SystemNode[];
  links: SystemLink[];
}
