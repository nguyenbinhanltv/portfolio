/**
 * What a page is about, in the vocabulary of schema.org, for search engines and AI assistants. All of
 * it is made from the content of the site, so it never says more than a reader can see.
 */
import { CAREER } from "./career";
import { credential, education, experience, profile } from "./profile";
import type { Note } from "./note";
import { LICENCES, type Project } from "./project";
import type { SystemPage } from "./types";

type Thing = Record<string, unknown> & { "@type": string };

/** The site as the graph sees it: the address of its first page. */
export type Home = URL;

const id = (home: Home, name: string) => `${home}#${name}`;
const listed = (facts: [string, string][], term: string) =>
  facts.find(([name]) => name === term)?.[1].split(", ") ?? [];

/** Enough to know who it is. The rest is on the first page and the one about the person. */
const author = (home: Home): Thing => ({
  "@type": "Person",
  "@id": id(home, "person"),
  name: profile.name,
  jobTitle: profile.role,
  url: `${home}about/`,
});

/** No address and no phone: those are for people who write first. */
export const person = (home: Home): Thing => ({
  ...author(home),
  alternateName: profile.alsoKnownAs,
  description: profile.summary,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.city,
    addressCountry: profile.country,
  },
  worksFor: { "@type": "Organization", name: experience[0]![0] },
  affiliation: { "@type": "Organization", name: experience[1]![0] },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.by },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: credential.name,
    recognizedBy: { "@type": "Organization", name: credential.by },
  },
  knowsAbout: profile.knows,
  sameAs: profile.links.map(([, href]) => href),
});

const website = (home: Home): Thing => ({
  "@type": "WebSite",
  "@id": id(home, "website"),
  url: String(home),
  name: profile.name,
  inLanguage: "en",
  publisher: { "@id": id(home, "person") },
});

/** The way back to the first page. The last one is the page itself. */
const trail = (home: Home, ...stops: [name: string, path: string][]): Thing => ({
  "@type": "BreadcrumbList",
  itemListElement: [[profile.name, ""] as [string, string], ...stops].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${home}${path}`,
  })),
});

export const homePage = (home: Home): Thing[] => [website(home), person(home)];

export const profilePage = (home: Home, changed?: string): Thing[] => [
  {
    "@type": "ProfilePage",
    url: `${home}about/`,
    ...(changed && { dateModified: changed }),
    mainEntity: { "@id": id(home, "person") },
  },
  person(home),
  trail(home, ["About", "about/"]),
];

export const careerPage = (home: Home): Thing[] => [
  {
    "@type": "WebPage",
    url: home + CAREER,
    name: `Career of ${profile.name}`,
    inLanguage: "en",
    about: { "@id": id(home, "person") },
  },
  person(home),
  trail(home, ["About", "about/"], ["Career", CAREER]),
];

export const systemPage = (home: Home, system: SystemPage): Thing[] => [
  {
    "@type": "CreativeWork",
    url: `${home}work/${system.slug}/`,
    name: system.title,
    description: system.summary,
    image: `${home}share/${system.slug}.jpg`,
    keywords: [system.tag, ...listed(system.facts, "Built with")],
    inLanguage: "en",
    creator: { "@id": id(home, "person") },
  },
  author(home),
  trail(home, ["Work", "work/"], [system.title, `work/${system.slug}/`]),
];

/** A project whose code is public is a repository. Any other is a work. */
export function projectPage(home: Home, slug: string, project: Project, picture: string): Thing[] {
  const code = project.links.find(({ href }) => /^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(href));
  return [
    {
      "@type": code ? "SoftwareSourceCode" : "CreativeWork",
      url: `${home}lab/${slug}/`,
      name: project.title,
      description: project.summary,
      image: `${home}share/${picture}.jpg`,
      keywords: [project.tag, ...project.built],
      dateCreated: String(project.from),
      inLanguage: "en",
      ...(code && { codeRepository: code.href }),
      ...(project.licence && { license: LICENCES[project.licence] }),
      creator: { "@id": id(home, "person") },
    },
    author(home),
    trail(home, ["Lab", "lab/"], [project.title, `lab/${slug}/`]),
  ];
}

const day = (date: Date) => date.toISOString().slice(0, 10);

export const notePage = (home: Home, { id: slug, data }: Note, changed?: string): Thing[] => [
  {
    "@type": "TechArticle",
    url: `${home}notes/${slug}/`,
    headline: data.title,
    description: data.description,
    image: `${home}share/${data.system}.jpg`,
    datePublished: day(data.date),
    // A date of change before the first day would only say that it was drafted earlier.
    dateModified: changed && changed > day(data.date) ? changed : day(data.date),
    inLanguage: "en",
    author: { "@id": id(home, "person") },
  },
  author(home),
  trail(home, ["Notes", "notes/"], [data.title, `notes/${slug}/`]),
];

/** A page that lists others, in the order a reader finds them. */
export const listPage = (
  home: Home,
  name: string,
  path: string,
  items: [name: string, path: string][],
): Thing[] => [
  {
    "@type": "CollectionPage",
    url: `${home}${path}`,
    name,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map(([title, to], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: title,
        url: `${home}${to}`,
      })),
    },
  },
  trail(home, [name, path]),
];

/** Safe inside a script element, whatever the texts say. */
export const written = (graph: Thing[]): string =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
