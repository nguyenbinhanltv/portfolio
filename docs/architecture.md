# Architecture

How the pages, the simulation and the 3D hall fit together.

## The parts

| Folder                     | What it does                                                                      |
| -------------------------- | --------------------------------------------------------------------------------- |
| `src/content`              | All copy and the system definitions. Start here to change the site.               |
| `src/content/lab`          | One folder per Lab project. `project.ts` holds the rules each one must meet.      |
| `src/sim`                  | The queueing model. Pure TypeScript, no DOM, no randomness.                       |
| `src/hall`                 | The 3D hall: room, wet floor, particles, air, post effects, quality tiers.        |
| `src/sound`                | What the hall sounds like, made in the browser. No file is loaded.                |
| `src/hall/forms`           | The shapes the particles take in the Lab, one file each, listed in `registry.ts`. |
| `art`                      | Blender scripts that model the hall and bake its light into `public/hall`.        |
| `k8s`                      | What runs on the cluster: nginx settings, two pods, a service and the ingress.    |
| `src/app/main.ts`          | Joins the page, the simulation and the hall.                                      |
| `src/pages`, `src/layouts` | Static HTML built by Astro.                                                       |

- **The text never waits for 3D.** Pages are static HTML. The hall loads afterwards, and if WebGL is missing the text, controls and numbers still work. A first visit begins with the lines of the room, while the browser still builds the other shaders and loads the pictures.
- **One hall for every page.** The canvas survives page changes (`transition:persist`), so opening a project morphs the particles instead of reloading.
- **The site keeps its promises.** Each scenario's outcome ("claims keep going through while the jobs wait") is a test in `src/sim/engine.test.ts`. Change a capacity and the copy must still be true.
- **Load balancing can be seen.** Before a service with several instances the stream of calls splits, and each call goes into one of them. The request that the camera follows lights up the instance it is in. `src/hall/balance.ts` decides which one, for the shader and for the camera alike. Click such a service and it loses only the instance under the pointer: that layer falls, the calls that were on their way to it are lost, the others share the rest, and a new one climbs into the gap (`src/hall/gap.ts`, `loseOne` in `src/sim/engine.ts`). Click once more to take the rest down.
- **It adapts to the machine.** A tier is picked from the GPU name. If frames stay under 45 fps, the shadows in the moon beam go first, then reflection rate, then resolution. Particles are never cut. What is lost comes back once the machine has been calm for a while, or if giving it up did not help.
- **It fetches ahead, but not for everyone.** The room behind the next link is fetched before the click, once the visitor has moved the pointer, touched the page or pressed a key.
- **It rests.** Nothing is drawn while solid sections cover the screen.

## What search engines and AI assistants read

- `src/content/schema.ts` describes every page in the vocabulary of schema.org, from the same content the page shows. It never holds an email address or a phone number.
- `search` in `systems.ts` and in a Lab project is the title in search results. The heading on the page can stay short.
- The build reads every finished page and stops at a missing or long title, a wrong canonical address, a dead link, or broken data. See `scripts/check-pages.mjs`.
- The dates in `sitemap.xml` come from Git, so they only change when the words do.
