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
    text: Characters, motion, effects and sound each have their own workspace on the same live 3D stage. Every action is a command, and the main tasks work from the keyboard alone.
    parts: [body, table]
    proof:
      - { text: "Try it: pose the figure", href: "#pose" }
      - {
          text: "The test: Axe in eleven states of the editor",
          href: "https://github.com/nguyenbinhanltv/aaa-studio/blob/main/tests/lib/studio-ui-a11y.mjs",
        }
  - name: Effects hold on to the hand
    text: An effect belongs to a character, a clip and the frame where it begins. From there it follows the hand with the weapon, and a link leads others to that very frame.
    parts: [body, trail]
    proof:
      - {
          text: "How an effect is put on a character",
          href: "https://github.com/nguyenbinhanltv/aaa-studio/blob/main/docs/studio/agents.md",
        }
  - name: Agents work in it, too
    text: Over MCP, Claude Code and Codex may look at a project. They change it only where I allow it, every change has an Undo, and they never publish or approve.
    parts: [bones, table]
    proof:
      - {
          text: "The test: what agents may see, change and undo",
          href: "https://github.com/nguyenbinhanltv/aaa-studio/blob/main/tests/mcp.mjs",
        }
  - name: Two game heroes were finished here
    text: The heroes of Soul Stealer and Against Heaven began as rough meshes from Tripo. They were put together, checked and finished in the Studio before their games got them.
    parts: [body, bones]
    proof:
      - {
          text: "How the ronin of Soul Stealer was made",
          href: "https://github.com/nguyenbinhanltv/soul-stealer-rpg/blob/main/docs/rebuild-plan.md",
        }
      - {
          text: "How the hero of Against Heaven was rebuilt",
          href: "https://github.com/nguyenbinhanltv/huang-tian-against-heaven/blob/main/docs/rebuild-plan.md",
        }
pictures:
  - {
      file: ./timeline.jpg,
      alt: "A sword move of my avatar HIYUKI, with its hits marked on the timeline.",
    }
  - {
      file: ./effect.jpg,
      alt: "The effects of another move, with the strength of its shader on a slider.",
    }
  - { file: ./sound.jpg, alt: "The sound of a parry, with its waveform, spectrum and loudness." }
clip:
  src: ./play.mp4
  poster: ./play.jpg
  alt: The hero of Soul Stealer runs and strikes in the editor, then two rooms for effects.
---
