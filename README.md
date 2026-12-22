# Portfolio

An Nguyen, Solution Architect. A round concrete machine hall under an oculus, in real-time 3D, with a running system architecture over the water in the middle. Visitors raise the load, take a service down, and watch it recover.

## Run it

Needs Node 22.12 or newer and pnpm 10.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm test      # simulation, quality governor, particle shapes
pnpm check     # types
pnpm build     # static site in dist/
```

`dist/` is plain static files, so any static host works. Set `SITE_URL` when building, for example `SITE_URL=https://example.com`, so links and canonical addresses match where the site lives.

## Publish

The site runs on a k3s cluster behind https://alandev.io.vn. Save the cluster's kubeconfig as `.secrets/kubeconfig.yaml` (Git ignores it), commit, then:

```bash
sh deploy.sh
```

It tests and builds, commits the result to the `release` branch, and rolls out two pods that download exactly that release. If the new pods fail, the old ones keep serving. Cloudflare handles HTTPS in front.

## How it fits together

| Folder                     | What it does                                                                      |
| -------------------------- | --------------------------------------------------------------------------------- |
| `src/content`              | All copy and the system definitions. Start here to change the site.               |
| `src/content/lab`          | One folder per Lab project. `project.ts` holds the rules each one must meet.      |
| `src/sim`                  | The queueing model. Pure TypeScript, no DOM, no randomness.                       |
| `src/hall`                 | The 3D hall: room, wet floor, particles, air, post effects, quality tiers.        |
| `src/hall/forms`           | The shapes the particles take in the Lab, one file each, listed in `registry.ts`. |
| `art`                      | Blender scripts that model the hall and bake its light into `public/hall`.        |
| `k8s`                      | What runs on the cluster: nginx settings, two pods, a service and the ingress.    |
| `src/app/main.ts`          | Joins the page, the simulation and the hall.                                      |
| `src/pages`, `src/layouts` | Static HTML built by Astro.                                                       |

- **The text never waits for 3D.** Pages are static HTML. The hall loads afterwards, and if WebGL is missing the text, controls and numbers still work.
- **One hall for every page.** The canvas survives page changes (`transition:persist`), so opening a project morphs the particles instead of reloading.
- **The site keeps its promises.** Each scenario's outcome ("claims keep going through while the jobs wait") is a test in `src/sim/engine.test.ts`. Change a capacity and the copy must still be true.
- **It adapts to the machine.** A tier is picked from the GPU name. If frames stay under 45 fps, the shadows in the moon beam go first, then reflection rate, then resolution. Particles are never cut.
- **It rests.** Nothing is drawn while solid sections cover the screen.

## Change the hall

The room is code. `art/build.py` models it, `art/plants.py` plants it, `art/lights.py` lights it, then Cycles bakes the light. This rebuilds everything in about four minutes on an M4, and needs Blender 5.3 and `cwebp`:

```bash
sh art/make.sh
```

Pass a folder, a size and a sample count for a rough draft in under a minute: `sh art/make.sh art/out 256 8`.

Moonlight, lamps and the glow of the system are baked into three separate grey images. The site colours and dims each one live, which is how the lamps come on at the start and how the whole room turns red in an outage.

## Add a system

Add an entry to `src/content/systems.ts`. `tag` is the one technical word beside the title on the home page. The rest of the copy shows on the project page. `steps` walk through the architecture, and each step names the nodes the hall lights while it is read. List nodes upstream first, let `entry` shares add up to 1, and stay within 8 nodes and 10 links. The page, the 3D shape and most tests follow from that entry. Give it a camera position in `src/hall/shots.ts` too, or it gets the opening one.

`decisions` is empty for every project on purpose. The section appears on a project page once real decisions are written there.

## Not done yet

- It has not been tested on physical phones.
- No share image yet.
