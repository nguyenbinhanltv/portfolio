import type { NodeKind, SystemDef, SystemNode } from "./types";

const node = (
  id: string,
  kind: NodeKind,
  label: string,
  at: SystemNode["at"],
  capacity: number,
  min = 1,
  max = min,
): SystemNode => ({ id, kind, label, at, capacity, min, max });

const warranty: SystemDef = {
  slug: "warranty",
  title: "Used-car warranty platform",
  tag: "BullMQ",
  summary:
    "Contracts, repair claims and settlements for about 1,500 dealerships of a major Japanese automaker, with an approval step at every stage.",
  facts: [
    ["Role", "Technical manager and tech lead, team of 9"],
    ["Since", "January 2026"],
    ["Built with", "React, NestJS, PostgreSQL, Redis, BullMQ, Socket.IO, AWS EKS"],
  ],
  parts: [
    [
      "Claims API",
      "NestJS modules split into commands and queries. Claims move through intake, repair authorization and settlement.",
    ],
    ["Permissions", "One set of CASL rules decides what each role can see and do."],
    ["Background work", "Exports and other heavy jobs run in BullMQ workers, outside the request."],
    ["Live case chat", "Dealers and staff discuss a claim in real time over Socket.IO."],
    ["Operations", "AWS EKS, delivered with ArgoCD and watched in CloudWatch."],
  ],
  decisions: [],
  scenario: {
    text: "Take the workers down at six times the load. Claims keep going through while the jobs wait in the queue.",
    action: "Take the workers down",
    load: 6,
    drop: "work",
  },
  entry: { portal: 1 },
  nodes: [
    node("portal", "client", "Dealer portal", [-1.4, 0, 0.1], 20),
    node("api", "service", "Claims API", [-0.5, -0.38, 0.5], 2.2, 2, 5),
    node("sock", "service", "Live chat", [-0.5, 0.62, -0.5], 3, 1, 2),
    node("bull", "queue", "Job queue", [0.38, 0.38, 0.4], 20),
    node("work", "service", "Workers", [1.05, 0.72, -0.2], 1.2, 1, 4),
    node("pg", "store", "PostgreSQL", [0.72, -0.6, -0.5], 11),
    node("s3", "store", "File store", [1.5, -0.02, 0.4], 20),
  ],
  links: [
    { from: "portal", to: "api", share: 1 },
    { from: "portal", to: "sock", share: 0.3 },
    { from: "api", to: "pg", share: 0.7 },
    { from: "api", to: "bull", share: 0.4, async: true },
    { from: "bull", to: "work", share: 1, async: true },
    { from: "work", to: "s3", share: 0.6, async: true },
    { from: "work", to: "pg", share: 0.5, async: true },
  ],
};

const dashcam: SystemDef = {
  slug: "dashcam",
  title: "Dashcam booking and dispatch",
  tag: "Kubernetes",
  summary:
    "Drivers book an installation, partner shops confirm it, technicians get sent out. Over 100,000 users and 1,500+ partner stores across Japan.",
  facts: [
    ["Role", "Tech lead, team of 7"],
    ["Since", "February 2025"],
    [
      "Built with",
      "React, Angular, NestJS, Laravel, PostgreSQL, MySQL, Redis, self-hosted Kubernetes",
    ],
  ],
  parts: [
    [
      "Three front doors",
      "A booking portal for drivers, a dispatch console for operators and a CRM for partner shops.",
    ],
    ["Booking API", "NestJS and Laravel services working side by side."],
    [
      "Slot engine",
      "Matches vehicle models with free installation slots. Redis locks guard each booking.",
    ],
    [
      "Operations",
      "A self-hosted Kubernetes cluster on Sakura VPS, delivered with ArgoCD and watched in Grafana.",
    ],
  ],
  decisions: [],
  scenario: {
    text: "Jump to eight times the load. Responses slow down, new instances start, and bookings recover on their own.",
    action: "Send the rush",
    load: 8,
  },
  entry: { book: 0.65, crm: 0.35 },
  nodes: [
    node("book", "client", "Driver booking", [-1.4, -0.5, 0.3], 20),
    node("crm", "client", "Shop CRM", [-1.4, 0.5, -0.3], 20),
    node("api", "service", "Booking API", [-0.35, 0, 0.2], 2.2, 2, 5),
    node("slot", "service", "Slot engine", [0.5, -0.62, -0.3], 1.6, 1, 4),
    node("lock", "store", "Redis locks", [1.4, -0.5, 0.3], 14),
    node("db", "store", "SQL databases", [0.95, 0.5, 0], 11),
  ],
  links: [
    { from: "book", to: "api", share: 1 },
    { from: "crm", to: "api", share: 1 },
    { from: "api", to: "slot", share: 0.45 },
    { from: "slot", to: "lock", share: 1 },
    { from: "api", to: "db", share: 0.8 },
  ],
};

const pinbus: SystemDef = {
  slug: "pinbus",
  title: "Power bank rental network",
  tag: "MQTT",
  summary:
    "Scan a code, pay, and a cabinet across town releases a battery. Hardware on 4G, money through five or more payment gateways.",
  facts: [
    ["Role", "Senior full-stack engineer, core team of 8"],
    ["When", "June 2022 to February 2023"],
    ["Built with", "Spring Boot, MQTT, RabbitMQ, Redis, Vue, Angular, React, AWS EKS"],
  ],
  parts: [
    ["Cabinets", "4G battery cabinets report their state over MQTT."],
    ["Core service", "Spring Boot on AWS EKS runs rentals, with Redis for caching."],
    ["Payments", "ZaloPay, VNPay, MoMo, bank transfer and cards, with instant deposit refunds."],
    ["Background work", "RabbitMQ carries the asynchronous jobs."],
    [
      "Apps",
      "A rental web app with nothing to install, a partner portal and a field engineering app.",
    ],
  ],
  decisions: [],
  scenario: {
    text: "Take the release service down at four times the load. Rentals are still accepted, and the release commands wait their turn.",
    action: "Take release down",
    load: 4,
    drop: "ej",
  },
  entry: { app: 0.6, cab: 0.4 },
  nodes: [
    node("app", "client", "Rider app", [-1.4, -0.5, 0.3], 20),
    node("cab", "device", "4G cabinets", [-1.4, 0.5, -0.3], 20),
    node("mqtt", "queue", "MQTT", [-0.65, 0.55, 0.4], 20),
    node("core", "service", "Core service", [0, -0.1, 0], 2.4, 2, 5),
    node("redis", "store", "Redis", [0.72, -0.72, -0.3], 14),
    node("pay", "external", "Payments", [1.45, -0.25, 0.4], 4),
    node("rab", "queue", "RabbitMQ", [0.68, 0.4, 0.5], 20),
    node("ej", "service", "Release", [1.45, 0.7, -0.3], 1.4, 1, 3),
  ],
  links: [
    { from: "app", to: "core", share: 1 },
    { from: "cab", to: "mqtt", share: 1, async: true },
    { from: "mqtt", to: "core", share: 1, async: true },
    { from: "core", to: "redis", share: 0.9 },
    { from: "core", to: "pay", share: 0.3 },
    { from: "core", to: "rab", share: 0.35, async: true },
    { from: "rab", to: "ej", share: 1, async: true },
  ],
};

const vitachain: SystemDef = {
  slug: "vitachain",
  title: "VitaChain health platform",
  tag: "Multichain",
  summary:
    "A wellness app whose rewards live on three blockchains, with a conventional backend carrying the everyday traffic.",
  facts: [
    ["Role", "Technical manager and tech lead, team of 8"],
    ["Since", "August 2026"],
    ["Built with", "Flutter, Next.js, React, Angular, Spring Boot, Node.js, AWS SNS, Redis, EKS"],
  ],
  parts: [
    ["Apps", "A Flutter app, a Next.js portal with wallet sign-in, and two internal tools."],
    ["Core services", "Spring Boot and Node.js, with Redis for sessions and caching."],
    ["Chain indexer", "Reads contract activity from Ethereum, Solana and Polygon."],
    ["Events", "Services talk to each other through AWS SNS."],
    ["Operations", "AWS EKS behind CloudFront, delivered with Bitbucket Pipelines and ArgoCD."],
  ],
  decisions: [],
  scenario: {
    text: "Take the chain indexer down at five times the load. The app keeps working while chain events pile up.",
    action: "Take the indexer down",
    load: 5,
    drop: "idx",
  },
  entry: { app: 0.6, web: 0.25, chain: 0.15 },
  nodes: [
    node("app", "client", "Mobile app", [-1.4, -0.45, 0.3], 20),
    node("web", "client", "Web portal", [-1.4, 0.5, -0.3], 20),
    node("chain", "external", "3 blockchains", [1.5, 0.55, -0.2], 20),
    node("core", "service", "Core services", [-0.4, 0, 0.3], 2.2, 2, 5),
    node("redis", "store", "Redis", [0.35, -0.65, -0.3], 14),
    node("sns", "queue", "SNS events", [0.4, 0.5, 0.4], 20),
    node("idx", "service", "Chain indexer", [0.95, -0.05, -0.2], 1.5, 1, 4),
    node("led", "store", "Rewards ledger", [1.5, -0.6, 0.3], 12),
  ],
  links: [
    { from: "app", to: "core", share: 1 },
    { from: "web", to: "core", share: 1 },
    { from: "core", to: "redis", share: 0.8 },
    { from: "core", to: "sns", share: 0.35, async: true },
    { from: "sns", to: "idx", share: 1, async: true },
    { from: "chain", to: "idx", share: 1, async: true },
    { from: "idx", to: "led", share: 0.7, async: true },
  ],
};

export const systems: SystemDef[] = [warranty, dashcam, pinbus, vitachain];

export function findSystem(slug: string): SystemDef {
  const found = systems.find((s) => s.slug === slug);
  if (!found) throw new Error(`Unknown system: ${slug}`);
  return found;
}
