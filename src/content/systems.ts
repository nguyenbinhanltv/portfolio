import type { NodeKind, SystemDef, SystemNode, SystemPage } from "./types";

const node = (
  id: string,
  kind: NodeKind,
  label: string,
  at: SystemNode["at"],
  capacity: number,
  min = 1,
  max = min,
): SystemNode => ({ id, kind, label, at, capacity, min, max });

const warranty: SystemPage = {
  slug: "warranty",
  title: "Warranty claims platform",
  search: "Warranty claims platform: CQRS and job queues",
  tag: "CQRS",
  brief: "Tech lead, team of 9. Claims for about 1,500 dealerships.",
  summary:
    "Used-car warranties for a major Japanese automaker: hundreds of thousands of contracts, with repair claims and settlements across about 1,500 dealerships.",
  facts: [
    ["Role", "Technical manager and tech lead, team of 9"],
    ["Since", "January 2026"],
    ["Built with", "React, NestJS, Prisma, PostgreSQL, Redis, BullMQ, Socket.IO, AWS EKS"],
  ],
  steps: [
    {
      name: "Writes and reads, apart",
      text: "NestJS modules separate commands from queries. Approvals move a claim from intake through repair authorization to settlement.",
      nodes: ["portal", "api", "pg"],
      breaks: ["standby", "pg"],
      action: "Take PostgreSQL down",
    },
    {
      name: "Heavy work leaves the request",
      text: "Exports and bulk jobs enter a BullMQ queue on Redis. Workers run them in the background and keep documents in S3, so a long export does not hold up a claim.",
      nodes: ["bull", "work", "s3"],
      breaks: ["all", "work"],
      action: "Take workers down",
    },
    {
      name: "One rulebook for every role",
      text: "A single set of CASL rules decides what each role can see and do. Dealers and staff discuss a case live over Socket.IO.",
      nodes: ["portal", "sock", "api"],
      breaks: ["all", "sock"],
      action: "Take chat down",
    },
    {
      name: "Delivered through GitOps",
      text: "ArgoCD deploys to a high-availability AWS EKS cluster behind CloudFront. CloudWatch monitors it.",
      nodes: [],
      breaks: ["one", "api"],
      action: "Lose one instance",
    },
  ],
  decisions: [],
  work: "claims",
  breaks: [
    ["all", "work"],
    ["one", "api"],
    ["standby", "pg"],
  ],
  scenario: {
    name: "Drill: worker outage at 6× load",
    text: "Claims keep completing while jobs wait in the queue. When the workers return, the backlog drains.",
    action: "Take workers down",
    load: 6,
    drop: "work",
  },
  entry: { portal: 1 },
  nodes: [
    node("portal", "client", "Dealer portal", [-1.4, 0, 0.1], 20),
    node("api", "service", "Claims API", [-0.5, -0.38, 0.5], 2.2, 2, 5),
    node("sock", "service", "Live chat", [-0.5, 0.62, -0.5], 3, 1, 2),
    node("bull", "queue", "Job queue", [0.34, 0.38, 0.4], 20),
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

const dashcam: SystemPage = {
  slug: "dashcam",
  title: "Dashcam dispatch platform",
  search: "Dashcam dispatch: Redis slot locks, Kubernetes",
  tag: "Distributed locks",
  brief: "Tech lead, team of 7. Bookings for more than 100,000 drivers.",
  summary:
    "Installation booking and technician dispatch across Japan, for more than 100,000 drivers and 1,500 partner stores.",
  facts: [
    ["Role", "Tech lead, team of 7"],
    ["Since", "February 2025"],
    [
      "Built with",
      "React, Angular, NestJS, Laravel, PostgreSQL, MySQL, Redis, self-hosted Kubernetes",
    ],
  ],
  steps: [
    {
      name: "Three portals, one operation",
      text: "Drivers book online. Operators dispatch technicians from a console. Partner shops confirm the work in their own CRM.",
      nodes: ["book", "crm", "api"],
      breaks: ["all", "api"],
      action: "Take API down",
    },
    {
      name: "A lock on every slot",
      text: "The slot engine matches each vehicle model with a free installation slot. A Redis lock guards the booking, so two drivers cannot take the same one.",
      nodes: ["slot", "lock"],
      breaks: ["standby", "lock"],
      action: "Take Redis down",
    },
    {
      name: "Two backends, side by side",
      text: "NestJS and Laravel services share the work, backed by PostgreSQL and MySQL.",
      nodes: ["api", "db"],
      breaks: ["standby", "db"],
      action: "Take SQL down",
    },
    {
      name: "Kubernetes without a cloud provider",
      text: "The team built and runs its own cluster on Sakura VPS. Bitbucket Pipelines and ArgoCD deliver to it, and a Grafana stack monitors it.",
      nodes: [],
      breaks: ["one", "api"],
      action: "Lose one instance",
    },
  ],
  decisions: [],
  work: "bookings",
  breaks: [
    ["standby", "lock"],
    ["one", "api"],
  ],
  scenario: {
    name: "Drill: booking rush at 8× load",
    text: "Responses slow down, autoscaling adds instances, and response times recover on their own.",
    action: "Send the rush",
    load: 8,
  },
  entry: { book: 0.65, crm: 0.35 },
  nodes: [
    node("book", "client", "Driver booking", [-1.4, -0.62, 0.3], 20),
    node("crm", "client", "Shop CRM", [-1.4, 0.62, -0.3], 20),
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

const pinbus: SystemPage = {
  slug: "pinbus",
  title: "IoT power bank network",
  search: "IoT power bank rental: MQTT and RabbitMQ",
  tag: "MQTT",
  brief: "Senior engineer, team of 8. A nationwide network of battery cabinets.",
  summary:
    "Rent anywhere, return anywhere: a nationwide network of 4G battery cabinets, with five ways to pay.",
  facts: [
    ["Role", "Senior full-stack engineer, core team of 8"],
    ["When", "June 2022 to February 2023"],
    ["Built with", "Spring Boot, MQTT, RabbitMQ, Redis, Vue, Angular, React, AWS EKS"],
  ],
  steps: [
    {
      name: "Cabinets that report in",
      text: "Battery cabinets send telemetry over 4G and MQTT. Riders rent at one station and return at another.",
      nodes: ["cab", "mqtt", "core"],
      breaks: ["all", "core"],
      action: "Take core down",
    },
    {
      name: "Rent from a QR code",
      text: "A Vue web app starts a rental from a scan, with nothing to install. A Spring Boot core runs it, with Redis as the cache.",
      nodes: ["app", "core", "redis"],
      breaks: ["standby", "redis"],
      action: "Take Redis down",
    },
    {
      name: "Payments and instant refunds",
      text: "ZaloPay, VNPay, MoMo, bank transfer and cards all connect to the core service. Deposits come back at once.",
      nodes: ["core", "pay"],
      breaks: ["all", "pay"],
      action: "Take payments down",
    },
    {
      name: "Background jobs on RabbitMQ",
      text: "Asynchronous work runs through RabbitMQ, outside the rider's request. The platform runs on AWS EKS.",
      nodes: ["rab", "ej"],
      breaks: ["all", "ej"],
      action: "Take release down",
    },
  ],
  decisions: [],
  work: "rentals",
  breaks: [
    ["all", "ej"],
    ["standby", "redis"],
  ],
  scenario: {
    name: "Drill: release outage at 4× load",
    text: "Rentals are still accepted while release commands wait in RabbitMQ. When the service returns, they go out.",
    action: "Take release down",
    load: 4,
    drop: "ej",
  },
  entry: { app: 0.6, cab: 0.4 },
  nodes: [
    node("app", "client", "Rider app", [-1.4, -0.5, 0.3], 20),
    node("cab", "device", "4G cabinets", [-1.4, 0.5, -0.3], 20),
    node("mqtt", "queue", "MQTT", [-0.5, 0.57, 0.4], 20),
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

const vitachain: SystemPage = {
  slug: "vitachain",
  title: "VitaChain rewards platform",
  search: "One indexer for three blockchains",
  tag: "Multichain",
  brief: "Tech lead, team of 8. Rewards on Ethereum, Solana and Polygon.",
  summary:
    "A health and wellness platform whose rewards and staking live on Ethereum, Solana and Polygon.",
  facts: [
    ["Role", "Technical manager and tech lead, team of 8"],
    ["Since", "August 2026"],
    ["Built with", "Flutter, Next.js, React, Angular, Spring Boot, Node.js, AWS SNS, Redis, EKS"],
  ],
  steps: [
    {
      name: "Everyday apps, wallet sign-in",
      text: "Members use a Flutter app or a Next.js portal with wallet sign-in. Internal tools in React and Angular manage assets and operations.",
      nodes: ["app", "web", "core"],
      breaks: ["one", "core"],
      action: "Lose one instance",
    },
    {
      name: "A conventional core",
      text: "Spring Boot and Node.js services carry the everyday traffic, with Redis for sessions and caching.",
      nodes: ["core", "redis"],
      breaks: ["standby", "redis"],
      action: "Take Redis down",
    },
    {
      name: "One indexer, three chains",
      text: "A Node.js indexer follows contracts on Ethereum, Solana and Polygon, and writes to one rewards and staking ledger.",
      nodes: ["chain", "idx", "led"],
      breaks: ["standby", "led"],
      action: "Take ledger down",
    },
    {
      name: "Events between services",
      text: "Services exchange events through AWS SNS. Bitbucket Pipelines and ArgoCD deliver them to AWS EKS.",
      nodes: ["core", "sns", "idx"],
      breaks: ["all", "idx"],
      action: "Take indexer down",
    },
  ],
  decisions: [],
  work: "requests",
  breaks: [
    ["all", "idx"],
    ["standby", "redis"],
  ],
  scenario: {
    name: "Drill: indexer outage at 5× load",
    text: "The apps keep working while chain events queue up. When the indexer returns, it catches up.",
    action: "Take indexer down",
    load: 5,
    drop: "idx",
  },
  entry: { app: 0.6, web: 0.25, chain: 0.15 },
  nodes: [
    node("app", "client", "Mobile app", [-1.4, -0.56, 0.3], 20),
    node("web", "client", "Web portal", [-1.4, 0.6, -0.3], 20),
    node("chain", "external", "3 blockchains", [1.5, 0.55, -0.2], 20),
    node("core", "service", "Core services", [-0.4, 0, 0.3], 2.2, 2, 5),
    node("redis", "store", "Redis", [0.35, -0.65, -0.3], 14),
    node("sns", "queue", "SNS events", [0.34, 0.52, 0.4], 20),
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

export const systems: SystemPage[] = [warranty, dashcam, pinbus, vitachain];

/** Without the words of the pages, because a script in the browser does not have them. */
export function findSystem(slug: string): SystemDef {
  const found = systems.find((s) => s.slug === slug);
  if (!found) throw new Error(`Unknown system: ${slug}`);
  return found;
}
