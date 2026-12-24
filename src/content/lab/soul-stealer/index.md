---
title: Soul Stealer
search: "Soul Stealer: a 3D action RPG in the browser"
tag: Action RPG
kind: game
from: 2026
summary: A 3D action RPG in the browser. A lone ronin fights on a lantern pond with a fan of blades that devour souls.
role: Solo project
status: live
built: [three.js, React, TypeScript, Argo CD]
form: blades
featured: 3
published: true
rights: own
links:
  - { label: Play, href: "https://soul-stealer.alandev.io.vn/" }
  - { label: Source, href: "https://github.com/nguyenbinhanltv/soul-stealer-rpg" }
steps:
  - name: The rules know no graphics
    text: Movement, blades and enemies run 60 ticks a second, apart from rendering, sound and interface. The same seed and the same input repeat a run exactly.
    parts: [ronin]
  - name: Bots play it first
    text: One plays to win, and shows how hard each zone is. Another mashes every key at random, and no rule may break.
    parts: [blades]
  - name: No sound is downloaded
    text: The game makes 35 effects and instruments while it loads. Souls climb the scale of the season, so hits and music never clash.
    parts: [souls]
  - name: A push is a release
    text: GitHub Actions tests the game and builds its image. Argo CD starts the new pod before it stops the old one, so a broken version never meets a player.
    parts: [pond]
pictures:
  - {
      file: ./volley.jpg,
      alt: "The ronin throws his blades at a crowd that climbs out of a lantern pond.",
    }
  - {
      file: ./warden.jpg,
      alt: "The warden of the autumn pond marks the ground in red before he strikes.",
    }
  - {
      file: ./winter.jpg,
      alt: "The same pond in winter, under ice, while the blades fly back to the ronin.",
    }
clip:
  src: ./play.mp4
  poster: ./play.jpg
  alt: The bot from the tests of the game plays wave nine and turns its blades into a wheel.
proof:
  - text: The same seed and input repeat a run, down to the last digit
    href: https://github.com/nguyenbinhanltv/soul-stealer-rpg/blob/main/tests/determinism.test.ts
  - text: Random keys at random moments never break a rule
    href: https://github.com/nguyenbinhanltv/soul-stealer-rpg/blob/main/tests/chaos.test.ts
  - text: What is done, and what nobody has verified yet
    href: https://github.com/nguyenbinhanltv/soul-stealer-rpg/blob/main/docs/STATUS.md
---
