---
title: AAA Studio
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
  - { label: Source, href: "https://github.com/nguyenbinhanltv/aaa-studio" }
steps:
  - name: One shared stage
    text: Characters, motion, effects and sound each have their own workspace. All seven stand on the same live 3D stage.
  - name: Every action is a command
    text: Anything the editor can do is one search away in a single palette. The main tasks work from the keyboard alone, and Axe reports no serious violations.
  - name: Assets stay on the machine
    text: A local API keeps them in SQLite, and a worker checks each file. AI agents can read the store through MCP, but not change it.
---
