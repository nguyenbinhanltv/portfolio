---
title: Pawn Forge
search: "Pawn Forge: a war economy game in the browser"
tag: Economy sim
kind: game
from: 2026
summary: An economy game in 3D. You run the only forge between two armies, and a war that somebody wins is bad for business.
role: Solo project
status: live
built: [three.js, React, TypeScript, Blender]
form: scales
published: true
rights: own
licence: Apache-2.0
loads: 2
sideways: true
links:
  - { label: Play, href: "https://pawn-forge.alandev.io.vn/" }
  - { label: Source, href: "https://github.com/nguyenbinhanltv/pawn-forge-rpg" }
steps:
  - name: Both armies are customers
    text: Sell, lease or pawn weapons to either side, and set the terms. When one army wins, the market collapses and the shop goes with it.
    parts: [sides]
    proof:
      - {
          text: "The rules: three ways a campaign ends",
          href: "https://github.com/nguyenbinhanltv/pawn-forge-rpg/blob/HEAD/README.md#how-to-play",
        }
  - name: Unpaid weapons come back
    text: A leased blade stays on a chain. Stop paying, and the winch pulls it out of the fight. Taking one from a customer who pays costs a refund and trust.
    parts: [tethers]
    proof:
      - {
          text: "The test: taking back a weapon, and what it costs",
          href: "https://github.com/nguyenbinhanltv/pawn-forge-rpg/blob/HEAD/tests/simulation.test.ts",
        }
  - name: The books always balance
    text: Every sale, rent and refund goes through one ledger. A test adds it all up after a campaign has run, and no customer may owe less than nothing.
    parts: [stall]
    proof:
      - {
          text: "The ledger: contracts, debts and trust",
          href: "https://github.com/nguyenbinhanltv/pawn-forge-rpg/blob/HEAD/src/game/engine/EconomyEngine.ts",
        }
  - name: A script keeps shop first
    text: The same seed repeats a war exactly. A simple script plays 8 campaigns and has to win at least 5. A shop left alone may win 2 at most.
    parts: [beam]
    proof:
      - {
          text: "The test: work pays, neglect does not",
          href: "https://github.com/nguyenbinhanltv/pawn-forge-rpg/blob/HEAD/tests/simulation.test.ts",
        }
pictures:
  - {
      file: ./stall.jpg,
      alt: "The stall between both armies, with the ledger open: prices, terms and who owes what.",
    }
  - {
      file: ./tethers.jpg,
      alt: "Three shields fly back to the stall on chains, because nobody paid for them.",
    }
  - {
      file: ./faulty.jpg,
      alt: "A faulty blade blows up in the ranks of the army that was winning.",
    }
clip:
  src: ./play.mp4
  poster: ./play.jpg
  alt: The leading army gets faulty blades, then the winch takes back what is not paid for.
---
