export const profile = {
  name: "An Nguyen",
  role: "Solution Architect",
  links: [
    ["LinkedIn", "https://www.linkedin.com/in/an-nguyen-techm/"],
    ["GitHub", "https://github.com/nguyenbinhanltv"],
    ["X", "https://x.com/AlanNguyen1ns"],
  ] as [label: string, href: string][],
};

export const lab: [name: string, tag: string, text: string][] = [
  [
    "AAA Studio",
    "3D authoring",
    "A browser editor for 3D characters, motion, effects and sound, built on three.js. Seven workspaces share one live stage, backed by a local SQLite asset store.",
  ],
  [
    "FitSync 3D",
    "Health data",
    "3D body scans beside heart rate, steps and weight from HealthKit, Health Connect and Polar. Flutter, NestJS and PostgreSQL, delivered to Google GKE with ArgoCD.",
  ],
];

export const experience: [name: string, when: string, text: string][] = [
  [
    "MetaGRIT",
    "Since August 2024",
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
  ["Certificate", "IPA, Japan", "Fundamental Information Technology Engineer."],
];
