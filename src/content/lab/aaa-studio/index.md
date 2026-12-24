---
title: AAA Studio
search: "AAA Studio: 3D character editor in the browser"
tag: 3D authoring
kind: tool
from: 2026
summary: A browser editor for 3D characters, motion, effects and sound, built on three.js.
role: Solo project
status: building
built: [three.js, TypeScript, SQLite, MCP]
form: walker
featured: 1
published: true
rights: own
licence: AGPL-3.0
links:
  - { label: Website, href: "https://studio3d.alandev.io.vn/" }
  - { label: Source, href: "https://github.com/nguyenbinhanltv/aaa-studio" }
look: ./look.jpg
steps:
  - name: One shared stage
    text: Characters, motion, effects and sound each have their own workspace. All seven stand on the same live 3D stage.
    parts: [body, table]
    proof:
      - { text: "Try it: pose the figure", href: "#pose" }
      - {
          text: "The test: an empty project, from launcher to timeline",
          href: "https://github.com/nguyenbinhanltv/aaa-studio/blob/main/tests/independent.mjs",
        }
  - name: Every action is a command
    text: Anything the editor can do is one search away in a single palette. The main tasks work from the keyboard alone, and Axe reports no serious violations.
    parts: [body, trail]
    proof:
      - {
          text: "The test: Axe in eleven states of the editor",
          href: "https://github.com/nguyenbinhanltv/aaa-studio/blob/main/tests/lib/studio-ui-a11y.mjs",
        }
  - name: Assets stay on the machine
    text: A local API keeps them in SQLite, and a worker checks each file. Over MCP, AI agents change only projects that are open to them, and never publish or approve.
    parts: [bones, table]
    proof:
      - {
          text: "The test: what agents may see, change and undo",
          href: "https://github.com/nguyenbinhanltv/aaa-studio/blob/main/tests/mcp.mjs",
        }
---
