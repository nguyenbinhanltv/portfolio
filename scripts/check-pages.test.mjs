import { expect, it } from "vitest";
import { faultsOf, linksOf, unusedIn } from "./check-pages.mjs";

const SITE = "https://example.com/a/";
const graph = [
  { "@type": "CreativeWork", name: "A", creator: { "@id": "#me" } },
  { "@type": "Person", "@id": "#me" },
];
const page = ({
  title = "A page",
  description = "x".repeat(100),
  address = SITE,
  data = graph,
  body = "",
} = {}) =>
  `<title>${title}</title><meta name="description" content="${description}">
   <link rel="canonical" href="${address}">
   <script type="application/ld+json">${JSON.stringify({ "@graph": data })}</script>
   <h1>A</h1>${body}`;

it("finds nothing wrong with a good page", () => {
  expect(faultsOf(page(), SITE)).toEqual([]);
  // An entity is one character to a reader.
  expect(faultsOf(page({ title: "&amp;".repeat(60) }), SITE)).toEqual([]);
});

it("finds what search engines would stumble over", () => {
  const faults = (changes) => faultsOf(page(changes), SITE).join();
  expect(faults({ title: "x".repeat(61) })).toContain("61 characters");
  expect(faults({ description: "Short." })).toContain("6 characters");
  expect(faults({ address: "https://example.com/b/" })).toContain("canonical");
  expect(faults({ body: "<h1>B</h1>" })).toContain("2 of <h1>");
  expect(faults({ body: '<img src="a.jpg">' })).toContain("alt");
  expect(faults({ data: [graph[0]] })).toContain("nothing here is called #me");
  expect(faultsOf(page().replace(/<script.*script>/s, ""), SITE).join()).toContain("0 of struct");
});

it("never lets an email address or a phone number out", () => {
  const faults = (value) =>
    faultsOf(page({ data: [...graph, { "@type": "Person", contact: value }] }), SITE);
  expect(faults("someone@example.com")).toHaveLength(1);
  expect(faults("+84 900 000 000")).toHaveLength(1);
  expect(faults("https://github.com/someone")).toEqual([]);
});

it("asks little of pages that stay out of search results, but no canonical address", () => {
  const hidden = '<title>Lost</title><meta name="robots" content="noindex"><h1>Lost</h1>';
  expect(faultsOf(hidden, SITE)).toEqual([]);
  expect(faultsOf(`${hidden}<link rel="canonical" href="${SITE}">`, SITE)).toHaveLength(1);
});

it("follows links on this site only", () => {
  const links =
    '<a class="x" href="/base/lab/#top">A</a><a href="https://b.c/">B</a><a href="#d">D</a>';
  expect(linksOf(links, "/base/")).toEqual(["lab/"]);
});

it("leaves out only the pictures that no page needs", () => {
  const pages = ['<meta content="https://a.b/share/home.jpg">', '<section data-form="walker">'];
  expect(unusedIn(["home.jpg", "walker.jpg", "gauge.jpg"], pages)).toEqual(["gauge.jpg"]);
});
