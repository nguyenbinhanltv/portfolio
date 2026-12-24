import type { NodeKind, SystemDef, SystemLink } from "./types";

/**
 * The plain drawing of each system, as an architect would put it on a whiteboard: where every part stands,
 * on wide and on upright screens, and what it is made with. The page of a project has its drawing in the
 * HTML, with that of the next one, which stands at its end.
 */

/** Column and row, counted from the upper left. */
type Cell = readonly [column: number, row: number];
/** How a line turns on its way: across then down, down then across, or across, down and across again. */
export type Route = "hv" | "vh" | "hvh";

export interface Plan {
  at: Record<string, Cell>;
  /** Lines between two parts that share no row and no column, by the ids of both. */
  ways: Record<string, Route>;
}
export interface Diagram {
  wide: Plan;
  tall: Plan;
  /** What the page says about a part, in a word or two. See diagram.test.ts, which looks it up there. */
  with: Record<string, string>;
}

/** All that a browser needs to draw it. */
export interface Drawing extends Diagram {
  kinds: Record<string, NodeKind>;
  links: Pick<SystemLink, "from" | "to" | "async">[];
}

export const drawingOf = ({ slug, nodes, links }: SystemDef): Drawing => ({
  ...diagrams[slug]!,
  kinds: Object.fromEntries(nodes.map(({ id, kind }) => [id, kind])),
  links: links.map(({ from, to, async }) => ({ from, to, async })),
});

export const diagrams: Record<string, Diagram> = {
  warranty: {
    wide: {
      at: {
        portal: [0, 1],
        api: [1, 1],
        sock: [1, 2],
        bull: [2, 1],
        work: [3, 1],
        pg: [3, 0],
        s3: [3, 2],
      },
      ways: { "portal>sock": "vh", "api>pg": "vh" },
    },
    tall: {
      at: {
        portal: [1, 0],
        sock: [0, 1],
        api: [1, 1],
        pg: [2, 1],
        bull: [1, 2],
        s3: [0, 3],
        work: [1, 3],
      },
      ways: { "portal>sock": "hv", "work>pg": "hv" },
    },
    with: {
      portal: "1,500 dealerships",
      api: "NestJS",
      sock: "Socket.IO",
      bull: "BullMQ on Redis",
      work: "Exports, bulk jobs",
      s3: "S3",
    },
  },
  dashcam: {
    wide: {
      at: {
        book: [0, 0.5],
        crm: [0, 1.5],
        api: [1, 1],
        slot: [2, 0],
        lock: [3, 0],
        db: [2, 2],
      },
      ways: { "book>api": "hvh", "crm>api": "hvh", "api>slot": "vh", "api>db": "vh" },
    },
    tall: {
      at: { book: [0, 0], crm: [2, 0], api: [1, 1], slot: [0, 2], lock: [0, 3], db: [2, 2] },
      ways: { "book>api": "hv", "crm>api": "hv", "api>slot": "hv", "api>db": "hv" },
    },
    with: {
      crm: "Partner shops",
      api: "NestJS, Laravel",
      slot: "Installation slot",
      db: "PostgreSQL, MySQL",
    },
  },
  pinbus: {
    wide: {
      at: {
        app: [0, 1],
        cab: [0, 2],
        mqtt: [1, 2],
        core: [1, 1],
        redis: [1, 0],
        pay: [2, 0],
        rab: [2, 1],
        ej: [3, 1],
      },
      ways: { "core>pay": "hvh" },
    },
    tall: {
      at: {
        cab: [0, 0],
        app: [1, 0],
        pay: [2, 0],
        mqtt: [0, 1],
        core: [1, 1],
        redis: [2, 1],
        rab: [1, 2],
        ej: [1, 3],
      },
      ways: { "core>pay": "hvh" },
    },
    with: {
      app: "Vue",
      mqtt: "Telemetry",
      core: "Spring Boot",
      redis: "Cache",
      pay: "Cards, MoMo, VNPay",
      rab: "Jobs",
    },
  },
  vitachain: {
    wide: {
      at: {
        app: [0, 0.5],
        web: [0, 1.5],
        core: [1, 1],
        redis: [1, 0],
        sns: [2, 1],
        idx: [3, 1],
        led: [3, 0],
        chain: [3, 2],
      },
      ways: { "app>core": "hvh", "web>core": "hvh" },
    },
    tall: {
      at: {
        app: [0, 0],
        web: [2, 0],
        redis: [0, 1],
        core: [1, 1],
        sns: [1, 2],
        chain: [0, 3],
        idx: [1, 3],
        led: [2, 3],
      },
      ways: { "app>core": "hv", "web>core": "hv" },
    },
    with: {
      app: "Flutter",
      web: "Next.js",
      core: "Spring Boot, Node.js",
      redis: "Sessions, caching",
      sns: "AWS SNS",
      idx: "Node.js",
      led: "Rewards, staking",
      chain: "Ethereum, Solana, Polygon",
    },
  },
};
