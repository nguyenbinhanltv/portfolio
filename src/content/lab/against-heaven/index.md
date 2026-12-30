---
title: Against Heaven
search: "Against Heaven: an action RPG in the browser"
tag: Action RPG
kind: game
from: 2026
summary: A browser action RPG that studies the camera, cadence and effects of a game trailer, down to 167 measured numbers.
role: Solo project
status: live
built: [three.js, React, TypeScript, Blender]
form: storm
published: true
rights: reuse
licence: Apache-2.0
loads: 17
sideways: true
madeWith: { project: aaa-studio, what: the hero }
credit: "Fan study of the Huang Tian: Against Heaven trailer, without its footage, art or audio"
links:
  - { label: Play, href: "https://huang-tian.alandev.io.vn/" }
  - { label: Source, href: "https://github.com/nguyenbinhanltv/huang-tian-against-heaven" }
steps:
  - name: The trailer is the specification
    text: Framing and timing are measured in the trailers. A script stages the same moments in the game and checks 167 numbers against them.
    parts: [bolt]
    proof:
      - {
          text: "The numbers: the game beside the trailer",
          href: "https://github.com/nguyenbinhanltv/huang-tian-against-heaven/blob/main/docs/parity.json",
        }
  - name: Models are code
    text: Blender scripts build the enemies, the weapons and every place they fight in. Only the hero's body began as a generated mesh, joined and painted in AAA Studio.
    parts: [weapons]
    proof:
      - {
          text: "The code: Blender scripts behind the models",
          href: "https://github.com/nguyenbinhanltv/huang-tian-against-heaven/tree/main/scripts/blender",
        }
  - name: Combat never waits for React
    text: The interface mounts once, and the game writes to it directly. A test fights for four seconds and fails if React renders even once.
    parts: [seal]
    proof:
      - {
          text: "The test: a fight that counts renders",
          href: "https://github.com/nguyenbinhanltv/huang-tian-against-heaven/blob/main/scripts/verify/verify.mjs",
        }
  - name: A bot plays to the end
    text: It has to win whole runs through the same input a player uses. Another test starts over eight times and fails if graphics memory grows.
    proof:
      - {
          text: "The test: whole runs, then eight restarts",
          href: "https://github.com/nguyenbinhanltv/huang-tian-against-heaven/blob/main/scripts/verify/verify.mjs",
        }
pictures:
  - {
      file: ./swords.jpg,
      alt: "The hero raises both arms, and three hundred swords stand around his enemies.",
    }
  - {
      file: ./summit.jpg,
      alt: "The hero kneels on a black summit between spires of rock, under a storm.",
    }
  - { file: ./duel.jpg, alt: "The duel with the last boss on a flooded plain, in the rain." }
clip:
  src: ./play.mp4
  poster: ./play.jpg
  alt: The bot that tests the game calls three hundred swords around his enemies.
---
