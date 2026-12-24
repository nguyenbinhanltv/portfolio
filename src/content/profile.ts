export const profile = {
  name: "An Nguyen",
  role: "Solution Architect",
  /** The one sentence under the first title. A phone shows its first half, which fits into one line. */
  brief: ["Solution architect and tech lead", "for platforms with 100,000+ users"],
  /** The name on GitHub and X. */
  alsoKnownAs: "Alan Nguyen",
  city: "Ho Chi Minh City",
  country: "VN",
  summary:
    "Solution architect and tech lead for enterprise platforms: command and query separation, job queues, distributed locks and Kubernetes.",
  /** Only what the projects on this site show. */
  knows: [
    "solution architecture",
    "technical leadership",
    "CQRS",
    "message queues",
    "distributed locks",
    "MQTT",
    "Kubernetes",
    "GitOps",
    "NestJS",
    "Spring Boot",
    "three.js",
    "Model Context Protocol",
  ],
  links: [
    ["LinkedIn", "https://www.linkedin.com/in/an-nguyen-techm/"],
    ["GitHub", "https://github.com/nguyenbinhanltv"],
    ["X", "https://x.com/AlanNguyen1ns"],
  ] as [label: string, href: string][],
};

/** The person and the work on one page, see src/pages/about/summary.astro. */
export const SUMMARY = "about/summary/";

/** The parts of the page about the person, and the storeys of the shaft it goes down, from the top. */
export const storeys = {
  built: "What I have built",
  failure: "How I design for failure",
  runs: "Where it runs",
  own: "What I make myself",
  fit: "Where I fit best",
};

/** With the years it began, so it stays true. The page about the career says the months. */
export const years = "Building since 2020, leading since 2024";

export const education = {
  name: "B.S. in Information Technology",
  by: "Hoa Sen University",
};

export const credential = {
  name: "Fundamental Information Technology Engineer",
  by: "Information-technology Promotion Agency, Japan",
};

/** Where each platform runs, and how it gets there. The page of each project says the same. */
export const runs: Record<string, [where: string, how: string]> = {
  warranty: ["AWS EKS", "ArgoCD, CloudWatch"],
  dashcam: ["Own cluster", "Sakura VPS, ArgoCD, Grafana"],
  pinbus: ["AWS EKS", "Cabinets report over 4G and MQTT"],
  vitachain: ["AWS EKS", "Bitbucket Pipelines, ArgoCD"],
};

export const experience: [name: string, when: string, text: string][] = [
  [
    "MetaGRIT",
    "Since March 2023",
    "Technical manager and tech lead. Architecture and delivery for Japanese enterprise clients, on platforms with 100,000+ users and 1,500+ stores. Teams of up to 9 engineers.",
  ],
  [
    "OLEQIMA",
    "Co-founder and CTO",
    "Store, wholesale CRM and factory ERP for a Vietnamese food brand that sells at home and exports.",
  ],
  [
    "Clouds",
    "Where it runs",
    "AWS EKS, Google GKE, Azure and self-hosted Kubernetes, with GitOps delivery and live monitoring.",
  ],
  ["Certificate", "IPA, Japan", `${credential.name}.`],
];

const sentence = (list: string[]) => list.join(", ").replace(/^./, (first) => first.toUpperCase());

/** At a glance, on the page about the person: what somebody who hires asks first. */
export const facts: [term: string, detail: string][] = [
  ["Now", "Technical manager and tech lead at MetaGRIT, since March 2023"],
  ["Experience", years],
  ["Teams", "Up to 9 engineers, for 100,000+ users"],
  ["Based in", `${profile.city}, Vietnam`],
];
/** What comes after it, further down that page and on the summary. */
export const more: [term: string, detail: string][] = [
  ["Also", "Co-founder and CTO of OLEQIMA"],
  ["Education", `${education.name}, ${education.by}`],
  ["Certificate", `${credential.name}, IPA Japan`],
  ["Strengths", sentence(profile.knows)],
];
