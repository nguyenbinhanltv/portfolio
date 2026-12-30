---
title: Memory Thief
search: "Memory Thief: action without a health bar"
tag: Action RPG
kind: game
from: 2026
summary: A 3D action game without a health bar. When a blow would kill you, you burn a memory, and the world loses what it held.
role: Solo project
status: live
built: [three.js, React, TypeScript, Blender]
form: memories
published: true
rights: own
licence: Apache-2.0
loads: 2
sideways: true
links:
  - { label: Play, href: "https://memory-thief.alandev.io.vn/" }
  - { label: Source, href: "https://github.com/nguyenbinhanltv/memory-thief-rpg" }
steps:
  - name: Death asks for a price
    text: A killing blow stops the game and asks which memory to burn. The screen shows what it will cost, worked out by the same rules that then take it.
    parts: [memories]
    proof:
      - {
          text: "The code that names the price",
          href: "https://github.com/nguyenbinhanltv/memory-thief-rpg/blob/HEAD/src/game/narrative/consequences.ts",
        }
  - name: Each loss changes the game
    text: Burn the dusk and the sky turns to ink. Burn a skill and it is gone. Burn his name, and your old master turns against you.
    parts: [master]
    proof:
      - {
          text: "The rules: what each memory takes with it",
          href: "https://github.com/nguyenbinhanltv/memory-thief-rpg/blob/HEAD/README.md#rules",
        }
  - name: Moves are stolen
    text: Parry at the right moment and take the move. It becomes a memory of yours, and that enemy never uses it again.
    parts: [blade]
    proof:
      - {
          text: "The test: a stolen move is gone for good",
          href: "https://github.com/nguyenbinhanltv/memory-thief-rpg/blob/HEAD/tests/combat.test.ts",
        }
  - name: Bots finish it first
    text: In the tests the same seed repeats a run exactly. A careful bot has to survive every run, and one that never parries at least half of them.
    parts: [thief]
    proof:
      - {
          text: "The runs that bots play to the end",
          href: "https://github.com/nguyenbinhanltv/memory-thief-rpg/blob/HEAD/tests/combat.test.ts",
        }
pictures:
  - {
      file: ./choose.jpg,
      alt: "Burn a memory to live: seven cards, and what each would take away.",
    }
  - {
      file: ./combat.jpg,
      alt: "After a parry the thief can steal the move of the Name Eater. The master watches with his lantern.",
    }
  - {
      file: ./burned.jpg,
      alt: "The same fight after Mountain Dusk burned: the sky, the gate and the pond are ink on paper.",
    }
clip:
  src: ./play.mp4
  poster: ./play.jpg
  alt: The thief fights the Name Eater, burns a memory, and the world loses its colour.
---
