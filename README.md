# Portfolio

An Nguyen, Solution Architect. A dark machine hall in real-time 3D, with a running system architecture in the middle. Visitors raise the load, take a service down, and watch it recover.

## Run it

Needs Node 22.12 or newer and pnpm 10.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm test      # simulation and quality governor
pnpm check     # types
pnpm build     # static site in dist/
```

Set `SITE_URL=https://your.domain` when building to add canonical links. `dist/` is plain static files, so any static host works.

## How it fits together

| Folder                     | What it does                                                               |
| -------------------------- | -------------------------------------------------------------------------- |
| `src/content`              | All copy and the system definitions. Start here to change the site.        |
| `src/sim`                  | The queueing model. Pure TypeScript, no DOM, no randomness.                |
| `src/hall`                 | The 3D hall: room, wet floor, particles, air, post effects, quality tiers. |
| `src/app/main.ts`          | Joins the page, the simulation and the hall.                               |
| `src/pages`, `src/layouts` | Static HTML built by Astro.                                                |

- **The text never waits for 3D.** Pages are static HTML. The hall loads afterwards, and if WebGL is missing the text, controls and numbers still work.
- **One hall for every page.** The canvas survives page changes (`transition:persist`), so opening a project morphs the particles instead of reloading.
- **The site keeps its promises.** Each scenario's outcome ("claims keep going through while the jobs wait") is a test in `src/sim/engine.test.ts`. Change a capacity and the copy must still be true.
- **It adapts to the machine.** A tier is picked from the GPU name. If frames stay under 45 fps, light rays go first, then reflection rate, then resolution. Particles are never cut.
- **It rests.** Nothing is drawn while solid sections cover the screen.

## Add a system

Add an entry to `src/content/systems.ts`. List nodes upstream first, let `entry` shares add up to 1, and stay within 8 nodes and 10 links. The page, the 3D shape and most tests follow from that entry.

`decisions` is empty for every project on purpose. The section appears on a project page once real decisions are written there.

## Not done yet

- Lighting is computed in the shaders. Baking it in Blender is the biggest visual step left.
- It has not been tested on physical phones.
- No share image, domain or deployment yet.
