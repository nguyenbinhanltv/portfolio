/**
 * What job descriptions ask for, and how people write it. Whether this site shows a skill is not said here:
 * the search decides, see proofs.ts.
 */
export interface Skill {
  /** Short, and the same in every address that was ever sent. */
  id: string;
  name: string;
  written: RegExp;
  /** What to search the site for. Without it nothing on the site can show the skill. */
  look: string | undefined;
}
interface More {
  /** How it is written, if there are more ways than its name. */
  as?: string;
  /** Its name is a common word too, so capitals count. */
  exact?: true;
  look?: string | false;
}

const known: [name: string, more?: More][] = [
  [
    "Solution architecture",
    {
      look: "architecture delivery",
      as: "(?:solutions?|systems?|software|technical|enterprise) archite\\w+",
    },
  ],
  [
    "Technical leadership",
    {
      look: "tech lead",
      as: "tech(?:nical)?[ -]lead(?:er|ership)?|team[ -]lead(?:er|ership)?|lead(?:ing)? (?:an? |the )?(?:\\w+ )?(?:teams?|engineers|developers)|(?:engineering|technical) manager",
    },
  ],
  [
    "Distributed systems",
    { look: "redis lock", as: "distributed (?:\\w+ )?(?:systems?|computing|locks?)" },
  ],
  ["Microservices", { look: "services", as: "micro[ -]?services?" }],
  ["Event-driven systems", { look: "events", as: "event[ -](?:driven|based)|pub[ /-]?sub" }],
  [
    "Message queues",
    { look: "queue", as: "(?:message|job|task) (?:queues?|brokers?)|messaging|queu(?:es?|e?ing)" },
  ],
  ["CQRS", { look: "commands from queries" }],
  [
    "High availability",
    {
      look: "high-availability",
      as: "high(?:ly)?[ -]availab\\w+|fault[ -]toleran\\w+|resilien\\w+|reliability",
    },
  ],
  [
    "Scaling",
    {
      look: "autoscaling",
      as: "(?:auto)?scal(?:able|ability|ing)|high[ -](?:traffic|load|throughput)",
    },
  ],
  ["Access control", { look: "casl", as: "RBAC|access control|authori[sz]ation|permissions?" }],
  ["Caching", { as: "cach(?:e|es|ing)" }],
  [
    "Automated tests",
    {
      look: "actions tests",
      as: "(?:unit|automated|integration|end-to-end) test(?:s|ing)|TDD|test automation",
    },
  ],
  ["Full-stack development", { look: "full-stack", as: "full[ -]?stack" }],
  [
    "Mobile apps",
    { look: "flutter app", as: "mobile (?:apps?|applications?|development)|iOS|android" },
  ],
  ["Payments", { as: "payments?" }],
  ["E-commerce", { look: "wholesale", as: "e-?commerce" }],
  ["ERP"],
  ["Odoo"],
  ["CRM"],
  ["IoT", { look: "telemetry", as: "IoT|internet of things|telemetry" }],
  ["Blockchain", { look: "ethereum", as: "blockchains?|web3|ethereum|solana|polygon" }],
  [
    "AI agents",
    { look: "agents mcp", as: "(?:AI|LLM)[ -]?agents?|agentic|MCP|model context protocol" },
  ],
  ["Kubernetes", { as: "kubernetes|k8s|EKS|GKE|AKS" }],
  ["Docker", { look: "builds image", as: "docker|containers?|containeri[sz]\\w+" }],
  ["AWS", { as: "AWS|amazon web services" }],
  ["Google Cloud", { look: "gke", as: "GCP|google cloud(?: platform)?" }],
  ["Azure"],
  ["GitOps", { look: "argocd", as: "gitops|argo ?cd|flux ?cd" }],
  [
    "CI/CD",
    {
      look: "pipelines",
      as: "CI ?/ ?CD|continuous (?:integration|delivery|deployment)|(?:deployment|delivery|build) pipelines?",
    },
  ],
  [
    "Monitoring",
    { look: "monitors", as: "monitoring|observability|grafana|prometheus|cloudwatch" },
  ],
  ["TypeScript"],
  ["JavaScript", { look: "typescript", as: "javascript|ES6" }],
  ["Node.js", { as: "node(?:\\.?js)?" }],
  ["NestJS", { as: "nest\\.?js" }],
  ["React", { as: "React(?:\\.?js)?(?! [Nn]ative)", exact: true }],
  ["Next.js", { as: "next\\.?js" }],
  ["Angular", { as: "angular(?:\\.?js)?" }],
  ["Vue", { as: "vue(?:\\.?js)?" }],
  ["Flutter"],
  ["Ionic"],
  ["Spring Boot", { as: "spring[ -]?boot|spring framework" }],
  ["Laravel"],
  ["PostgreSQL", { as: "postgres(?:ql)?" }],
  ["MySQL"],
  ["SQL", { look: "postgresql", as: "SQL(?! server)" }],
  ["Redis"],
  ["RabbitMQ", { as: "rabbit ?mq" }],
  ["BullMQ", { as: "bull ?mq" }],
  ["Prisma"],
  ["MQTT"],
  ["WebSockets", { look: "socket.io", as: "web ?sockets?|socket\\.?io" }],
  ["three.js", { as: "three\\.?js|webgl" }],
  // Often asked for. If a project shows one of them some day, the page notices by itself.
  ["Java", { as: "java" }],
  ["Kotlin"],
  ["Python"],
  [
    "Go",
    {
      as: "Golang|Go(?=\\s*[,/;)\\n]|\\s+(?:or|and|developers?|engineers?|services?)\\b|\\.?$)",
      exact: true,
    },
  ],
  ["Rust", { exact: true }],
  [".NET", { as: "C#|\\.NET(?: Core)?|ASP\\.NET", look: false }],
  ["C++", { look: false }],
  ["Ruby", { as: "ruby(?: on rails)?" }],
  ["PHP", { look: "laravel" }],
  ["Scala", { exact: true, look: false }],
  ["Django"],
  ["FastAPI"],
  ["Svelte"],
  ["React Native"],
  ["Swift", { exact: true }],
  ["Kafka"],
  ["GraphQL"],
  ["REST APIs", { as: "REST(?:ful)?(?: APIs?)?", exact: true, look: false }],
  ["OAuth", { as: "OAuth ?2?(?:\\.0)?|OpenID(?: Connect)?|SAML|Keycloak" }],
  ["NoSQL", { look: false }],
  ["gRPC"],
  ["MongoDB", { as: "mongo ?(?:db)?" }],
  ["Elasticsearch", { as: "elastic ?search|opensearch" }],
  ["Cassandra"],
  ["DynamoDB", { as: "dynamo ?db" }],
  ["Oracle", { exact: true }],
  ["SQL Server", { as: "SQL server|MSSQL", look: false }],
  ["Snowflake"],
  ["Spark", { exact: true }],
  ["Airflow"],
  ["Terraform"],
  ["Ansible"],
  ["Helm"],
  ["Istio", { as: "istio|service mesh" }],
  ["Jenkins"],
  ["Serverless", { as: "serverless|(?:AWS )?lambda" }],
  ["Domain-driven design", { as: "domain[ -]driven(?: design)?|DDD", look: false }],
  ["Event sourcing", { look: false }],
  ["TOGAF"],
  ["Machine learning", { as: "machine learning|ML|deep learning", look: false }],
  ["Salesforce"],
  ["SAP", { exact: true }],
  ["Mentoring", { as: "mentor(?:ing|ship)?", look: false }],
  ["Scrum", { as: "scrum|agile|kanban" }],
  // The projects are for clients in Japan. That says nothing about the language.
  ["Japanese", { as: "japanese|JLPT", look: false }],
];

const idOf = (name: string) =>
  name
    .toLowerCase()
    .replace("++", "pp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const skills: Skill[] = known.map(([name, { as, exact, look } = {}]) => ({
  id: idOf(name),
  name,
  // Letters and digits end a word, so that "CI/CD" and "C++" can stand in one too.
  written: new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${as ?? name.replace(/[^\p{L}\p{N} ]/gu, "\\$&")})(?![\\p{L}\\p{N}])`,
    exact ? "u" : "iu",
  ),
  look: look === false ? undefined : (look ?? name),
}));
