---
title: Whipcode
search: "Whipcode: a desktop overlay for coding agents"
tag: Desktop app
kind: tool
from: 2026
summary: A tiny desktop overlay where a dev cracks a whip. Its robots show which coding agents work, and which one waits for you.
role: Solo project
status: live
built: [TypeScript, Electron, GitHub Actions]
form: whip
featured: 2
published: true
rights: own
licence: Apache-2.0
credit: An unofficial fan project, not endorsed by the companies behind the agents.
links:
  - { label: Download, href: "https://github.com/nguyenbinhanltv/whipcode/releases/latest" }
  - { label: Source, href: "https://github.com/nguyenbinhanltv/whipcode" }
steps:
  - name: It says who waits
    text: Three sessions get a robot and a desk each. One that needs an answer asks in a bubble, and on macOS and Windows a click opens its app. A journal counts the waiting.
    parts: [robot]
    proof:
      - {
          text: How a click finds the right app,
          href: "https://github.com/nguyenbinhanltv/whipcode/blob/main/src/main/host-apps.ts",
        }
      - {
          text: What the journal notes down,
          href: "https://github.com/nguyenbinhanltv/whipcode/blob/main/src/main/journal.ts",
        }
  - name: It only watches
    text: The whip is for show. The app never sends a keystroke or a signal to a terminal. Of what an agent reports, it reads names, folders, ids and status, and ignores the rest.
    parts: [whip]
    proof:
      - {
          text: What it reads of each report,
          href: "https://github.com/nguyenbinhanltv/whipcode/blob/main/src/main/agent-hooks.ts",
        }
  - name: One port for seven agents
    text: Agents report to a small server that only listens on this computer. Claude Code and Codex are tested, and the other five follow their published formats. Any other command can have a robot, too.
    parts: [screen]
    proof:
      - {
          text: The server that refuses web pages,
          href: "https://github.com/nguyenbinhanltv/whipcode/blob/main/src/main/hook-server.ts",
        }
      - {
          text: A robot for any command,
          href: "https://github.com/nguyenbinhanltv/whipcode#any-command",
        }
  - name: One tag releases it
    text: A version tag starts the tests on macOS, Windows and Linux, builds five installers and updates the Homebrew and winget files. Then two Macs install Claude Whipper, as the app is called, and start it.
    parts: [dev]
    proof:
      - {
          text: From a tag to an installed app,
          href: "https://github.com/nguyenbinhanltv/whipcode/blob/main/.github/workflows/build.yml",
        }
      - {
          text: What changed in each version,
          href: "https://github.com/nguyenbinhanltv/whipcode/blob/main/CHANGELOG.md",
        }
clip:
  src: ./film.mp4
  poster: ./film.jpg
  alt: "The film, with sound: Claude Code waits for an answer, and one click opens the right window."
versions:
  - src: ./film-vi.mp4
    poster: ./film-vi.jpg
    alt: The same film in Vietnamese, upright for phones.
  - src: ./setup-vi.mp4
    poster: ./setup-vi.jpg
    alt: "The long film in Vietnamese: installing it, connecting the agents, the journal and the office cat."
pictures:
  - {
      file: ./ask.jpg,
      alt: "One robot waits with a question, Allow Bash, while the other one goes on editing.",
    }
  - {
      file: ./journal.jpg,
      alt: "The journal, with sample data: how long agents worked, and how long they waited for you.",
    }
look: ./look.png
---
