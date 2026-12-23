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
links:
  - { label: Website, href: "https://studio3d.alandev.io.vn/" }
  - { label: Source, href: "https://github.com/nguyenbinhanltv/aaa-studio" }
steps:
  - name: One shared stage
    text: Characters, motion, effects and sound each have their own workspace. All seven stand on the same live 3D stage.
    parts: [body, table]
  - name: Every action is a command
    text: Anything the editor can do is one search away in a single palette. The main tasks work from the keyboard alone, and Axe reports no serious violations.
    parts: [body, trail]
  - name: Assets stay on the machine
    text: A local API keeps them in SQLite, and a worker checks each file. AI agents can read the store through MCP, but not change it.
    parts: [bones, table]
proof:
  - text: Axe finds no serious fault in eleven states of the editor
    href: https://github.com/nguyenbinhanltv/aaa-studio/blob/main/tests/lib/studio-ui-a11y.mjs
  - text: Agents get a client that can only read
    href: https://github.com/nguyenbinhanltv/aaa-studio/blob/main/apps/mcp/index.ts
  - text: An empty project works without the sample content
    href: https://github.com/nguyenbinhanltv/aaa-studio/blob/main/tests/independent.mjs
---
