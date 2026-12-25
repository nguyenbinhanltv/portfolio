# Content

How to add a system, a project of the Lab, or a note. All copy is in `src/content`.

## Add a system

Add an entry to `src/content/systems.ts`. On the home page it shows `tag`, the one technical word over the title, and `brief`, one line with the role, the size of the team and the scale. `work` is what goes through the system, in the plural ("claims"), and `breaks` is what the button breaks. The rest of the copy shows on the project page. `steps` walk through the architecture, and each step names the nodes the hall lights while it is read. It also names what its button breaks, `breaks`, and what that button says, `action`. The table "What if it fails?" is measured, not written: `src/content/losses.ts` takes down every part once while the site is built. List nodes upstream first, let `entry` shares add up to 1, and stay within 8 nodes and 10 links. The page, the 3D shape and most tests follow from that entry. Give it a camera position in `src/hall/shots.ts` too, or it gets the opening one. Give it a drawing in `src/content/diagram.ts` as well, or the tests fail.

`decisions` is empty for every project on purpose. The section appears on a project page once real decisions are written there.

## Add a Lab project

```bash
pnpm lab:new my-tool          # or: pnpm lab:new my-game game
```

That writes a draft at `src/content/lab/my-tool/index.md`. Fill it in and set `published: true`. No code changes. `src/content/project.ts` holds the rules: words over the budget, a wrong field or a missing credit stop the build, and the message says which.

How much it shows depends on how much you write:

| You write                              | The visitor gets                                                        |
| -------------------------------------- | ----------------------------------------------------------------------- |
| Title, summary, links                  | A line in the list that opens in place                                  |
| and `steps`                            | A page of its own, told step by step                                    |
| and `proof` in a step                  | A test, a measurement or the code, right under what it proves           |
| and `pictures`, `clip`                 | What it looks like when it runs                                         |
| and `look`                             | Its picture in the list, where its clip or first picture say too little |
| and `featured: 1` to `3` (needs steps) | A place on the home page                                                |
| and `madeWith`                         | A link to the project that helped, and one back from there              |

The list shows the first sentence of the summary, so let that one say what the project is. A link with the label `Play` becomes a button in the list and on the page. `loads` says how many megabytes it downloads, and `sideways: true` asks phones to turn first. Pictures from the project stand small on its first screen, and large with their alt text as a caption under "Inside".

The dust gathers into the default shape of its `kind`. Name another one with `form`, and light its `parts` in a step. The names are in `src/hall/forms`. Pictures live beside `index.md`.

The list of the Lab shows a small picture of each project: `look`, the poster of its clip, or its first picture. On a wide screen it also says when the project was last changed: `src/content/updated.ts` asks GitHub for the last commit while the site is built. Without an answer within five seconds the line stays away, and the build goes on.

A `clip` puts "Watch" on the page and in the list: 6 to 12 seconds of the project running, or a short film about it, for whoever does not play it. It opens over the whole screen, before the pictures, and is only loaded then. It starts without sound, also when it has some: its own controls turn that on, and the hall falls silent for as long. `versions` are up to two more films, such as the same one in another language. They come after the pictures. A small one (an MP4 with H.264, under 3 MB) lies beside `index.md` as `./play.mp4`. A larger one belongs somewhere else, and `src` is its address. Nothing in it may flash more than three times a second: `python3 scripts/flashes.py <clip>` counts. The clips of the two games show their own test bots: the games were stepped one picture at a time, so the clips are smooth. The one of Against Heaven runs 13% slower than the game, to stay under that limit. In the film of Whipcode two seconds blend each picture with the one before, for the same reason.

Before publishing:

```bash
pnpm build && pnpm lab:check
```

### Give it a shape of its own

Add a file to `src/hall/forms` that fills two arrays with places and directions, using the solids and wires in `pieces.ts`, and list it in `registry.ts` and `worker.ts`. Visitors only load the shapes a page shows. The tests check its size, its parts, and that it fits every phone. A form may bring one `knob`, which then stands on the project page. Take its picture with `pnpm pictures <form>`; the tests ask for it.

A form with `draws: true` can stand as a picture that a visitor draws. `src/layouts/Board.astro` and `src/app/board.ts` are the board, and `src/hall/forms/art.ts` writes the picture into the address: `/lab/pixel-kiln/#art=...` shows one, and `#draw` opens the board.

A form with `cracks: true` brings the whip of Whipcode, see [Trying the projects of the Lab](features.md#trying-the-projects-of-the-lab).

"Review sprites" stands beside the board of Pixel Kiln (`/lab/pixel-kiln/#review`): four sprites to approve or to send back, two of them with a fault. `src/content/sprites.ts` has the pictures and the check, which finds a colour that touches the outside and single missing pixels, and names their row and column. The tests make sure that the four have the faults they should have, and no others.

## Write a note

A note answers one question, with an experiment that runs beside the text. Each is a Markdown file in `src/content/notes`, and `src/content/note.ts` explains the fields at its top. It stays a draft until it says `published: true`. The menu shows Notes once there is one.

Link to an experiment as in `[Stop the workers](/#load=6&down=workers)`, see [Send someone a scene](features.md#send-someone-a-scene). On a large screen it plays next to the text. On a phone it opens the hall.

## Not done yet

- AAA Studio has no pictures or clip of the real editor yet.
- Pixel Kiln has no source link yet.
