import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { expect, it } from "vitest";
import { systems } from "../src/content/systems.ts";
import { bareCopy } from "./bare-copy.mjs";

it("leaves the words of the systems out, and nothing that runs", async () => {
  const bare = bareCopy(readFileSync("src/content/systems.ts", "utf8"));
  const script = await import(
    `data:text/javascript,${encodeURIComponent(stripTypeScriptTypes(bare))}`
  );
  expect(script.systems).toEqual(
    systems.map(({ slug, title, work, breaks, scenario: { load, drop }, entry, nodes, links }) => ({
      slug,
      title,
      work,
      breaks,
      scenario: { load, drop },
      entry,
      nodes,
      links,
    })),
  );
  expect(script.findSystem("pinbus").slug).toBe("pinbus");
});
