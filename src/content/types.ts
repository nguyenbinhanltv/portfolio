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
export interface Drill {
  load: number;
  drop?: string;
}
/** All of a node falls, or one instance of it, or a store whose standby then takes over. */
export type Break = readonly [way: "all" | "one" | "standby", id: string];
export interface Scenario extends Drill {
  name: string;
  text: string;
  action: string;
}

/** One stop on the walk through a system. The hall lights its nodes while it is read. */
export interface Step {
  name: string;
  text: string;
  /** Empty lights the whole system. */
  nodes: string[];
}

/** A step on the page of a system has a button that breaks what it speaks of. */
export interface SystemStep extends Step {
  breaks: Break;
  /** What the button says, in three words at most. */
  action: string;
}

export interface Decision {
  chose: string;
  over: string;
  because: string;
  cost: string;
}

/** What runs, and its name. The scripts in a browser get no more than this, see scripts/bare-copy.mjs. */
export interface SystemDef {
  slug: string;
  title: string;
  /** What its visitors come with, in the plural. */
  work: string;
  /** What "Break it" on the home page does, one after another: each shows another way to go on. */
  breaks: Break[];
  scenario: Drill;
  /** Share of incoming traffic that enters at each node. */
  entry: Record<string, number>;
  /** Listed upstream first: the simulation walks this order. */
  nodes: SystemNode[];
  links: SystemLink[];
}

/** A system with the words of its page, which are in the HTML. */
export interface SystemPage extends SystemDef {
  /** The title in search results, where nothing around it says what is inside. */
  search: string;
  /** The one technical word shown next to the title on the home page. */
  tag: string;
  /** What I did there and for how many, in one line on the home page. Nothing that the facts do not say. */
  brief: string;
  summary: string;
  facts: [term: string, detail: string][];
  /** How the system works, in reading order. Facts only, taken from the public CV. */
  steps: SystemStep[];
  /** Shown on the project page once filled in. Leave empty rather than guess. */
  decisions: Decision[];
  scenario: Scenario;
}
