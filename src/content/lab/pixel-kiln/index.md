---
title: Pixel Kiln
search: "Pixel Kiln: pixel art by AI agents, over MCP"
tag: AI tooling
kind: tool
from: 2026
summary: A local workshop where AI agents draw pixel art for games, and a person decides what is good.
role: Solo project
status: building
built: [Node.js, MCP]
form: pixels
featured: 2
published: true
rights: own
steps:
  - name: One file describes the game
    text: Palette, frame sizes, outline and naming live in one project file. The tool holds no game of its own. It reads yours.
    parts: [grid]
  - name: Agents make, people decide
    text: Agents work through 27 MCP tools. None of them can approve, publish or delete, and tests prove it at every permission level.
    parts: [outline, fill]
  - name: Every frame is checked
    text: Colours, transparency, outline, size and names are tested on each frame. A fault comes back with its pixel coordinates.
    parts: [outline, flame]
    proof:
      - { text: "Try it: find the faults in four sprites", href: "#review" }
---
