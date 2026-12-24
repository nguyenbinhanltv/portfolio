import type { SystemPage } from "./types";

/** Where a project uses something that it was built with. */
export interface Tool {
  name: string;
  /** The parts that light up. None, if what is made with it stands outside of the picture. */
  nodes: string[];
  /** One sentence with its name in it, which takes the place of the summary. */
  line: string;
}
type Use = [nodes: string, line: string];

/** Nothing here that the page or the public CV does not say. tools.test.ts compares it with the diagram. */
const uses: Record<string, Record<string, Use>> = {
  warranty: {
    React: ["portal", "Dealers and staff work in a portal made with React."],
    NestJS: ["api", "NestJS modules separate commands from queries in the claims API."],
    Prisma: ["api pg", "The claims API reads and writes PostgreSQL through Prisma."],
    PostgreSQL: ["api work pg", "The claims API and the workers write to PostgreSQL."],
    Redis: ["bull", "The job queue lives in Redis, so jobs wait there while workers are away."],
    BullMQ: [
      "bull work",
      "Exports and bulk jobs enter a BullMQ queue, and workers take them from it.",
    ],
    "Socket.IO": ["portal sock", "Dealers and staff discuss a case live over Socket.IO."],
    "AWS EKS": [
      "api sock work",
      "The services run on a high-availability AWS EKS cluster. ArgoCD delivers them.",
    ],
  },
  dashcam: {
    React: [
      "book crm",
      "Drivers, operators and partner shops use portals made with React and Angular.",
    ],
    Angular: [
      "book crm",
      "Drivers, operators and partner shops use portals made with React and Angular.",
    ],
    NestJS: ["api", "NestJS services share the work with Laravel, side by side."],
    Laravel: ["api", "Laravel services share the work with NestJS, side by side."],
    PostgreSQL: ["api db", "PostgreSQL and MySQL stand behind the two backends."],
    MySQL: ["api db", "PostgreSQL and MySQL stand behind the two backends."],
    Redis: [
      "slot lock",
      "A Redis lock guards every booking, so two drivers cannot take the same slot.",
    ],
    "self-hosted Kubernetes": [
      "api slot",
      "The team built and runs its own Kubernetes cluster on Sakura VPS.",
    ],
  },
  pinbus: {
    "Spring Boot": ["core", "A Spring Boot core runs every rental, from the scan to the refund."],
    MQTT: ["cab mqtt", "Battery cabinets send telemetry over 4G and MQTT."],
    RabbitMQ: ["rab ej", "Asynchronous work runs through RabbitMQ, outside the rider's request."],
    Redis: ["core redis", "Redis is the cache of the core service."],
    Vue: ["app", "A Vue web app starts a rental from a scan, with nothing to install."],
    Angular: ["cab", "Staff manage cabinets, transactions and reports in an Angular admin."],
    React: ["cab", "Engineers look after cabinets and batteries in a React app."],
    "AWS EKS": ["core ej", "The platform runs on AWS EKS."],
  },
  vitachain: {
    Flutter: ["app", "Members use a Flutter app with wallet sign-in."],
    "Next.js": ["web", "On the web, members use a Next.js portal with wallet sign-in."],
    React: ["", "React and Angular are in the internal tools, which are not in this picture."],
    Angular: ["", "React and Angular are in the internal tools, which are not in this picture."],
    "Spring Boot": ["core", "Spring Boot and Node.js services carry the everyday traffic."],
    "Node.js": [
      "core idx",
      "Node.js carries part of the everyday traffic, and the indexer that follows three chains.",
    ],
    "AWS SNS": ["core sns idx", "Services exchange events through AWS SNS."],
    Redis: ["core redis", "Redis keeps sessions and caches for the core services."],
    EKS: ["core idx", "The services run on AWS EKS. Bitbucket Pipelines and ArgoCD deliver them."],
  },
};

export const BUILT = "Built with";
/** In the order in which the facts name them. */
export function toolsOf({ slug, facts }: Pick<SystemPage, "slug" | "facts">): Tool[] {
  const listed = new Map(facts).get(BUILT)?.split(", ") ?? [];
  return listed.map((name) => {
    const [nodes, line] = uses[slug]![name]!;
    return { name, nodes: nodes.split(" ").filter(Boolean), line };
  });
}
