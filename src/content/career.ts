/** Every job since the first one, the latest on top. The page about it goes down one storey for each. */
import { nameOf } from "../app/scene";
import { systems } from "./systems";

export interface Stage {
  name: string;
  /** From when until when, as one would say it, and the years of it. */
  when: string;
  short: string;
  role: string;
  text: string;
  /** What it was built with, if no project below says so. */
  built?: string;
  /** Projects of this site that come from there. */
  projects?: string[];
  link?: [label: string, href: string];
}

export const CAREER = "about/career/";

export const career: Stage[] = [
  {
    name: "MetaGRIT",
    when: "Since March 2023",
    short: "2023 to now",
    role: "Technical manager and tech lead",
    text: "I came as a senior engineer, for mobile apps, services and admin tools. Since August 2024 I lead teams of up to 9 engineers, from the architecture to the delivery.",
    projects: ["warranty", "dashcam", "vitachain"],
  },
  {
    name: "OLEQIMA",
    when: "Beside MetaGRIT",
    short: "Beside it",
    role: "Co-founder and CTO",
    text: "A Vietnamese food brand that sells at home and exports. I look after the online shop, the CRM for wholesale and the ERP of the factory.",
    link: ["oleqima.com", "https://oleqima.com"],
  },
  {
    name: "Pinbus",
    when: "June 2022 to February 2023",
    short: "2022 to 2023",
    role: "Senior full-stack engineer",
    text: "In the core team of 8, I worked on the platform behind the cabinets, the payments, and the portals for riders, partners and field engineers.",
    projects: ["pinbus"],
  },
  {
    name: "INOTEK",
    when: "July 2021 to June 2022",
    short: "2021 to 2022",
    role: "Full-stack engineer",
    text: "A job marketplace for Japan, and a shop for building materials with wholesale orders, QR codes and vouchers. Both for the web and for phones.",
    built: "Laravel, Angular, Ionic, Flutter",
  },
  {
    name: "First job",
    when: "January 2020 to July 2021",
    short: "2020 to 2021",
    role: "Junior full-stack engineer",
    text: "Modules for the Odoo ERP: sales, stock, approvals in several steps, and reports as PDF and Excel files.",
    built: "Python, Odoo, PostgreSQL",
  },
];

export const idOf = ({ name }: Stage) => nameOf(name);

/** The jobs that no project of this site tells about. */
export const earlier = career.filter(({ built }) => built);

export const projectsOf = ({ projects = [] }: Stage) =>
  projects.map((slug) => systems.find((s) => s.slug === slug)!);
