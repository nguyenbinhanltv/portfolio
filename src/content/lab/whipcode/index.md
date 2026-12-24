---
title: Whipcode
search: "Whipcode: a desktop overlay for coding agents"
tag: Desktop app
kind: tool
from: 2026
summary: A tiny desktop overlay where a dev cracks a whip and a robot types. The robot shows what your coding agents are really doing.
role: Solo project
status: live
built: [TypeScript, Electron, GitHub Actions]
form: whip
featured: 2
published: true
rights: own
licence: MIT
links:
  - { label: Download, href: "https://github.com/nguyenbinhanltv/whipcode/releases/latest" }
  - { label: Source, href: "https://github.com/nguyenbinhanltv/whipcode" }
steps:
  - name: It only watches
    text: The whip is for show. The app never sends a keystroke or a signal to a terminal. Of what an agent reports, it reads names, ids and status, and ignores the rest.
    parts: [robot]
    proof:
      - {
          text: What it reads of each report,
          href: "https://github.com/nguyenbinhanltv/whipcode/blob/main/src/main/agent-hooks.ts",
        }
  - name: One port for four agents
    text: Agents report to a small server that only this computer can reach. Claude Code and Codex are tested. Grok Build and Antigravity follow their published formats.
    parts: [screen]
    proof:
      - {
          text: The server that refuses web pages,
          href: "https://github.com/nguyenbinhanltv/whipcode/blob/main/src/main/hook-server.ts",
        }
  - name: One tag releases it
    text: A version tag starts the tests on macOS and Windows, builds an installer on each, updates Homebrew and winget, and then installs the app the way a user would.
    parts: [dev, whip]
    proof:
      - {
          text: From a tag to an installed app,
          href: "https://github.com/nguyenbinhanltv/whipcode/blob/main/.github/workflows/build.yml",
        }
clip:
  src: ./play.mp4
  poster: ./play.jpg
  alt: A pixel-art dev at the left edge of a screen whips one of two robots that type at their desks.
pictures:
  - {
      file: ./ask.jpg,
      alt: "One robot waits with a question, Allow Bash, while the other one goes on editing.",
    }
  - {
      file: ./done.jpg,
      alt: "Four of four tasks are done, and both robots throw their arms up in confetti.",
    }
look: ./look.png
---
