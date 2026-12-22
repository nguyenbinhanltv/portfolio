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
    "three.js",
    "A browser editor for three.js scenes, with materials, lighting and post effects tuned live.",
  ],
  [
    "Multiplayer browser game",
    "WebGPU",
    "A solo-built online world on WebGPU with a server that replays every fight. 68 draw calls a frame.",
  ],
  [
    "FitSync 3D",
    "Body scans",
    "3D body scans next to heart rate, steps and weight from Apple, Android and Polar wearables.",
  ],
  [
    "AI document reading",
    "OCR",
    "Paper invoices photographed on a phone, read by OCR and matched in the accounting system, for Japanese companies.",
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
