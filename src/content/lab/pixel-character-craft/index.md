---
title: Pixel Character Craft
search: "Pixel Character Craft: sprite sheets from AI art"
tag: Agent skill
kind: tool
from: 2026
summary: A skill for Claude Code and Codex. An image model draws the character, and the skill turns the picture into real pixels.
role: Solo project
status: live
built: [Python, NumPy, Agent skills]
form: sprite
published: true
rights: reuse
credit: Rig and walk data from nb3-pixel-character-craft (MIT). The character here is its sample (CC0).
licence: Apache-2.0
links:
  - { label: Source, href: "https://github.com/nguyenbinhanltv/pixel-character-craft" }
steps:
  - name: Code sets the pose
    text: A script draws a grey body for every direction and every frame. The image model gets it with the prompt, so feet and proportions stay in place.
    parts: [figure, card]
    proof:
      - {
          text: The code that draws the cards,
          href: "https://github.com/nguyenbinhanltv/pixel-character-craft/blob/main/skills/pixel-character-sprites/scripts/pxc/cards.py",
        }
  - name: The model only draws
    text: What comes back looks like pixel art, but its squares are uneven and blurred. The skill finds the grid and reads every pixel once.
    parts: [figure, bag]
    proof:
      - {
          text: "A model's picture, read back in a test",
          href: "https://github.com/nguyenbinhanltv/pixel-character-craft/blob/main/tests/test_pipeline.py",
        }
  - name: Every frame is checked
    text: Missing frames, wrong size, wrong direction and repeated poses are found by code. A picture that fails is drawn again, and the agent hears why.
    parts: [figure, grid]
    proof:
      - {
          text: All the checks,
          href: "https://github.com/nguyenbinhanltv/pixel-character-craft/blob/main/skills/pixel-character-sprites/scripts/pxc/qc.py",
        }
  - name: Ready for the game
    text: It writes the finished sheet as PNG, with data for Aseprite and a resource that Godot can load.
    parts: [figure, bag, grid]
    proof:
      - {
          text: The three exports,
          href: "https://github.com/nguyenbinhanltv/pixel-character-craft/blob/main/skills/pixel-character-sprites/scripts/pxc/sheet.py",
        }
pictures:
  - {
      file: ./stages.jpg,
      alt: "The same character three times: a grey pose card, the picture of an image model, and true pixels.",
    }
  - {
      file: ./close.jpg,
      alt: "The face read closely: blurred and uneven squares on the left, even pixels on the right.",
    }
  - {
      file: ./cards.jpg,
      alt: "Five grey bodies, each turned a little further, as the skill draws them for the model.",
    }
look: ./look.png
---
