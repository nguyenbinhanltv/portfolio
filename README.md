# Portfolio

An Nguyen, Solution Architect. A round concrete machine hall under an oculus, in real-time 3D, with a running system architecture over the water in the middle. Projectors in the ring above light every service: brighter with more work, amber at the limit, out when it falls, and all the way down to the water to draw it up again. Hold the pointer or a finger in that light and it throws a shadow, in which the service comes apart. The titles of the page stand in the same light: red beside a fallen service, dark in a power cut, bright under the torch. While all is well the system has a resting pulse. Where a queue is left out the pulse stumbles: the collar on the bare connection glows amber while it is stuck there, what comes through is weaker, and one beat in three dies. It starts where most connections meet, runs through every service, and is quicker the higher the load. In an outage it stops. The logo is the smallest picture of the system: its crossbar sags under too much load, falls with a service, and is back in place once all are up. Visitors raise the load, take a service down, or put a direct call, callers that back off or a circuit breaker in place of a queue, and watch what happens. A rate limit puts a gate before the first services, which turns away what they cannot take. Without a queue or a breaker, failed calls are tried again, pile up, and run the service over once it is back. If the callers back off, they wait twice as long after every try, come back a few at a time, and the service survives. Behind a breaker the caller can fall back on a store: nobody is turned away, but the answers grow older by the second, and the store works for it. Under a high load it cracks and gives way as well, unless a rate limit leaves it room. Press and hold a service to look inside. Press and hold a screen or a device to send a crowd of requests through it. Press and hold the hall itself, and around the hand it falls back into the drawing it was built from. Thin lines keep the place of a service that fell, and are drawn out from below until it is back. Press and hold it to help: its pieces stream out of the water into that outline, and it is back in a quarter of the time. “Blueprint” prints the scene as it stands: the whole hall turns into its drawing, and comes out as a sheet with a title block to save or send, with the address that opens the same scene. High load brings rain through the roof, and lightning into a service that fails in it. The shapes stand in that rain: it splashes on their tops, runs down their glass and drips from their lower edges, for some seconds longer than it rains. For an instant the whole hall shows its drawing, which then draws in on the service that was hit. When it strikes a store, the lamps of the hall go out and come back one by one. A store that is down has a standby: click it once more, and a second copy climbs out of the water beside the first, takes over the traffic, and makes room when the first one is repaired. The light follows the visitor's clock: moon at night, sun by day. Add `?hour=18` to an address to see another time. In a downpour, whatever works at its limit draws a charge: sparks crawl over its glass, the dots on its top stand on end, and arcs reach for the pointer. That is where lightning strikes if it fails. What is back after an outage hangs in the dark until all of it is up. Then a pulse runs from the first one along every connection and wakes the shapes in turn, and their lamps with them. Once an outage is over, it can be replayed: time runs back, rain and all, and the service falls again in slow motion, seen from the other side. Drag the timeline above the controls to move time by hand: hold it still, and the rain, the lightning and the falling pieces hang in the air. Drag the hall itself, in a replay or while something is falling, and time stops: the rain turns into beads, and the camera walks around the moment until the hand lets go. At any other time, dragging walks around the system, on wide screens the whole circle, past the desk of whoever is on duty and the gate of the entrance. Behind the wall lie four corridors, one to each project, and the light in one of them comes up while its project is in view. All of them can be walked: to the archive, where the warranty system stands between three storeys of shelves, to the dispatch room, where the dashcam system stands over the model of a city, to the battery station, where the power bank network stands before a wall of three thousand small doors, and to the vault, where the VitaChain system stands before three chains of blocks. The camera takes the way over the water, under the system and out through the door, on a click or by scrolling to the next project, and back again. Each waiting job pulls one file out of the shelves and lights its label. In the city, cars fill the streets as the load grows, and the shops and the boards on the wall go dark, slot by slot. In the station a door opens whenever somebody rents a battery. While commands wait, whole cabinets stand amber, and without the core service only a red light is left on each. In the vault the chains slide into the floor step by step, each in its own rhythm, while new blocks are put on top. Without the indexer they stand still. Under the basin a shaft goes down six storeys, one for each year of work, which shows through the water from above. The page about the architect plays there: the camera dives through the water, and every section is one storey further down, with an alcove of its own. The page for wrong addresses is the flooded bottom of that shaft, in the dark, with the light of the hall far above. The way home flies back up while the lamps come on around it. The sky over the roof has stars, or the clouds of the hour. A visit begins up there: on the roof, which is a terrace on a mountainside, over the lights of a valley. A drop falls through the oculus, the camera falls after it, and where the drop hits the water the hall appears around it. A turn of the wheel, a click or a key makes that quick. Every page ends on the roof as well: from whatever room the visitor is in, the camera rises through the oculus into the open air. When the hall loses its light, in a power cut or on the page for wrong addresses, the pointer is a torch. When a queue carries an outage, the basin shows the same system without that queue, live, under the same load: its calls pile up, its light turns red, and it falls again when this one has long recovered. Click “Without the queue” to go down to the water and compare the two. Every store has a standby that copies what is written. Above about six times the load it falls behind, and whoever lets it take over then sees how many seconds of data are missing. Near the end of the repair they come home: the lost writes rise from the water, fly into the standby, and the missing seconds count down.

## Run it

Needs Node 22.12 or newer and pnpm 10.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm test      # simulation, quality governor, particle shapes
pnpm check     # types
pnpm build     # static site in dist/
pnpm lab:new   # start a Lab project
pnpm lab:check # dead links, heavy pictures and drafts in the Lab
pnpm pictures  # link previews, photographed in the hall
pnpm icons     # icons of every size, from art/mark.svg
```

`dist/` is plain static files, so any static host works. Set `SITE_URL` when building, for example `SITE_URL=https://example.com`, so links and canonical addresses match where the site lives.

## Publish

The site runs on a k3s cluster behind https://alandev.io.vn. Save the cluster's kubeconfig as `.secrets/kubeconfig.yaml` (Git ignores it), commit, then:

```bash
sh deploy.sh
```

It tests and builds, commits the result to the `release` branch, and rolls out two pods that download exactly that release. If the new pods fail, the old ones keep serving. Cloudflare handles HTTPS in front.

Then it tells Bing and other search engines, through [IndexNow](https://www.indexnow.org), which pages have new words.

## What search engines and AI assistants read

- `src/content/schema.ts` describes every page in the vocabulary of schema.org, from the same content the page shows. It never holds an email address or a phone number.
- `search` in `systems.ts` and in a Lab project is the title in search results. The heading on the page can stay short.
- The build reads every finished page and stops at a missing or long title, a wrong canonical address, a dead link, or broken data. See `scripts/check-pages.mjs`.
- The dates in `sitemap.xml` come from Git, so they only change when the words do.

## How it fits together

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

## Change the hall

The rooms are code. `art/build.py` models the hall and `art/plants.py` plants it, `art/archive.py` models the archive, `art/dispatch.py` the dispatch room, `art/station.py` the battery station, `art/vault.py` the vault, `art/workshop.py` the workshop of the Lab, `art/shaft.py` the shaft and `art/surface.py` the roof, all from the pieces in `art/kit.py`. `art/lights.py` lights them, then Cycles bakes the light. This rebuilds the hall in about four minutes on an M4, and needs Blender 5.3 and `cwebp`:

```bash
sh art/make.sh
```

Name another place to rebuild that one: `sh art/make.sh archive`, `dispatch`, `station`, `vault`, `workshop`, `shaft` or `surface`. Add a folder, a size and a sample count for a rough draft in under a minute: `sh art/make.sh hall art/out 256 8`.

Moonlight, lamps and the glow of the system are baked into three separate grey images. The site colours and dims each one live, which is how the lamps come on at the start and how the whole room turns red in an outage.

The walls can change while the system stays: basin, lamp ring and system stand still in the middle, and `src/hall/surroundings.ts` puts another building around them. The list in that file says what a building has to keep for that. `src/hall/buildings.ts` says which project has a room of its own and which door leads there, and each room has its files in a folder in `public/hall`. The page starts in the room of its first section and fetches the next one once it stands. `src/hall/trip.ts` is the way between two of them: the building changes at the dark end of a corridor, or under the water on the way into the shaft. No system stands in the shaft, so what belongs to one is on a layer that its camera does not see. The workshop has none either: every project of the Lab stands there as a small figure on a plinth of its own, and the dust of the one in view gathers in the middle. A new project gets the next free plinth by itself, see `src/hall/plinths.ts`. The roof is no building but lies on all of them, and shows while the camera is high enough to see it. `src/hall/outside.ts` draws it with the valley and the mountains, and `src/hall/fall.ts` is the way in from there. It plays on the front page, unless the address asks for something else first, or the visitor for less motion or less data. If the roof takes too long to load, the visit begins in the hall. Without motion, or when a room is not there yet, it changes in a short blink of darkness.

## Change the sound

The hall is silent until somebody presses the loudspeaker in the menu, and only then its code is loaded. `src/sound/rooms.ts` says how each place sounds: its echo, its lowest note, and how much water, wind, hum or fire there is. `src/sound/mix.ts` turns what happens in the hall into levels, and `src/sound/sound.ts` plays them. Every service holds one note of a chord, sinks with it when it falls, and rings when it is back. The numbers in `LEVEL` were set by rendering each scene with an `OfflineAudioContext` and measuring it: about -33 dBFS for the calm hall, -23 for a downpour, and no peak over -3. Measure once more behind a high-pass at 420 Hz, which is about what a phone plays: every note has to stay above the water there, too.

## The menu and the search

One panel does both. On a phone it opens from the two lines in the bar, elsewhere from Search, ⌘K or Ctrl K. `src/content/places.ts` collects what the pages say from the same content they show, so a new project, note or system is in the menu and in the search without another step. `/find.json` holds those words. A visitor loads it, and the code that searches, only on reaching for the panel.

What can be done on the site, such as the tour, a clip or the drawing board, is listed in `src/content/acts.ts`. The search shows those with "Try it", and the menu has the ones with a `menu` name in its last row. A clip or a Play link of a project gets there by itself.

Each result shows the sentence that answers. Other words for the same thing, such as k8s for Kubernetes, are in `ALSO` in `src/app/find.ts`. The words to begin with are in `src/app/tries.ts`, and a test makes sure that each one finds at least three places.

## Project pages: how far, and where next

The bar in `src/layouts/Stops.astro` stands on every project page, for Work and Lab. It has one line for
each part of the page, the way on, and on phones a link back to the list. The way on is `src/app/through.ts`:
"Next" leads to the next part, and after the last one to the next project. Without scripts it is a plain link to
the next project. Each part has an
address of its own, made from its heading, for example `work/warranty/#heavy-work-leaves-the-request`.
Change a heading and its address changes too.

The About page has the same bar, with its own parts and a way to the work.

The lines themselves are `src/layouts/Lines.astro`, and the front page has them too: one for each of its sections, with "Next" leading further down. On phones they are only a thin row along the upper edge there.

## What a project was built with

On a project page each tool under "Built with" is a button. A press lights the parts of the system that use it,
in the hall and in the diagram, and a sentence with its name takes the place of the summary. Another press
brings the summary back.

- `src/content/tools.ts` says which parts use a tool, and has the sentence. The order comes from the facts in
  `src/content/systems.ts`.
- `src/content/tools.test.ts` fails if a tool of the facts has no sentence, if a sentence does not name it, or
  if the diagram gives a part another tool than this file does.
- `src/app/tools.ts` and `src/layouts/Tools.astro` are loaded by project pages only.

## The map

`/map/` shows the building in one picture, with every room, the project in it and something to try. `src/content/rooms.ts` lists the rooms. What there is to try in a project comes from its `scenario`, so the link starts the same drill as the button on its page. A new place in `src/hall/buildings.ts` needs an entry there and a cell in `src/pages/map.astro`; a test asks for the first. Rooms that somebody was in on this visit say "Seen" (`src/app/map.ts`). Nothing is stored for that.

"60-second visit" goes through six of the rooms by itself, and `/map/#visit` starts it for whoever gets that address. It opens the real pages one after the other (`src/app/visit.ts`) and hides their words, so "Stay here", Escape or scrolling leaves the visitor on the page of that room. What it says comes from the projects (`src/content/visit.ts`); a test holds it to the 60 seconds. Something only breaks once the room is there.

## The work, by problem

`work/problems/` lists what the platforms had to cope with, and what solved it. `src/content/problems.ts`
names the project and the step for each. The problem in hand lights the parts that solve it, and the hall says
their names. Its button leads to the step, or plays the drill of the project if it names no step. The search
finds problems too. `src/content/problems.test.ts` fails if an answer says something that the step does not.

A problem with a `trial` has two buttons, for example "Without RabbitMQ" and "With RabbitMQ". Each plays the
same trouble in the hall for 14 seconds, on a system that nobody has touched, and counts along. The numbers on
the buttons come from the same simulation when the site is built, so they are what the hall arrives at. Only
one thing may differ between the two, a queue that is left out or the autoscaling, and a test holds them to it.
`/work/problems/#traffic-peaks` opens a problem, and `#traffic-peaks=without` or `=with` also plays it.

## Two projects side by side

`work/compare/#dashcam+pinbus` compares any two systems. `src/content/compare.ts` takes everything from
what the pages say already, so a new system appears there by itself. It needs a "Role" fact that ends in
"team of 7", and "Since" or "When". `src/content/compare.test.ts` checks this.

## Trying the projects of the Lab

- **AAA Studio** stands as a person who walks, runs, sneaks or marches. `src/hall/forms/gaits.ts` holds what each way of moving adds to the walk in the shader; a test checks that the feet meet the ground. `#run` in the address starts with it. A form with `moves: true` gets the buttons.
- **Pose it** on the same page (`#pose`): a visitor drags the hands, the feet and the head into two poses, and the figure moves between them. `src/hall/forms/pose.ts` bends the joints and finds the ground, the shader in `motion.ts` does the same sums for every dot, and a test compares the two. `src/app/pose.ts` has the grips. `#pose=` with eighteen characters is a movement that somebody made.
- **Pictures** open over the whole screen, see `src/app/viewer.ts`. Without a script their links lead to the files.

## One page about the person

`/about/summary/` has the role, the projects, own projects and strengths on one sheet, for the file of somebody who hires. "Print or PDF" fits it on one side of A4 or Letter, "Copy as text" gives the same as plain text, and phones can share it. The search finds it under "CV" and "resume".

- `src/content/summary.ts` makes it from the content of the other pages, so there is nothing to keep up to date. The tests check that it says nothing else, and that no email address or phone number is in it.
- `src/styles/paper.css` is what every printed page has in common. Give the section the class `paper`.

## Follow a claim

The first button of every project page follows one piece of work through the system: a claim, a booking, a
rental or a reward. Six sentences say what each part does with it, the parts light up one after the other,
and a light goes from one to the next. `/work/warranty/#follow` starts it.

- `src/content/follow.ts` holds the ways and the sentences. `follow.test.ts` keeps every way on the lines of
  the system, and every name to what the page says.
- `src/app/follow.ts` turns the pages. It lights the hall through the section, as the tools do.
- `src/content/skim.ts` lists the names of tools that stand out in the sentences of a page.

## The diagram

"See the diagram" on a project page turns the hall into a plain drawing: boxes, lines, what each part is made with, and which lines a visitor waits for. The boxes are the same buttons that name the shapes in the hall, so a press does the same in both, and the boxes say how the running system is doing. Without WebGL the page starts with it. `/work/warranty/#diagram` opens it.

- `src/content/diagram.ts` holds a cell for every part, for wide and for upright screens, and how the lines turn. A new system needs an entry. `with` says what a part is made with, in words that stand on its page.
- `src/app/wires.ts` picks the arrangement that fits and draws the lines, without a page. The tests in `src/content/diagram.test.ts` go through five sizes and fail if a line runs through a box or crosses another line.
- `src/app/diagram.ts` and `diagram.css` lay it over the hall. Only project pages load them.

## Break it, and what the hall says

Whoever has never looked inside a system sees shapes fall and numbers change. The button over the controls breaks something for them, and the words beside it tell what happens, who notices, and how it ended: "Workers are down. Claims still go through, and jobs wait in the queue." Then the button says "Bring it back". The same words follow a click on a shape, the controls, and the connections behind a queue.

- `src/app/teller.ts` is the button and the place for the words. `src/app/story.ts` finds the words, and is loaded only once a visitor has touched anything.
- Every sentence comes from the simulation, never from a script. `src/app/story.test.ts` takes down each part of each system at two loads and compares what is said with what happens. It also makes sure that a line can be read before the next one comes, and fits beside the button on a phone.
- `breaks` in `src/content/systems.ts` lists what the button breaks, in order. The first one must do no harm, and a test checks that.
- On a phone the words need the whole width, so on project pages they lie over the end of the page while there is something to say.

The line on the water ("Without the queue 60%") looks for a free place between the names, the words and the controls (`src/app/room.ts`).

On phones the first screen has two rows in place of the controls: the work, and the one-page summary. The slider, the switches and the numbers come in with the first thing that happens, because before that they say nothing to a stranger (`.told` in `src/pages/index.astro`).

## The numbers, and the report of an outage

`src/app/log.ts` writes down four times a second what the numbers over the hall say, and what is down. Each number shows its last 20 seconds as a line, with a red mark below it while something was down.

"Read the report" appears as soon as something falls. The report is written while the outage goes on and finished once all is as before: what it cost the visitors, two charts, a timeline, what held and what to do next. `src/app/incident.ts` takes every figure from the log. Only "without the queue" is another run of the simulation, with the same outage and no queue. `log.test.ts` compares the report with the words over the controls, for every system at three loads. `#report` breaks the first system and opens its report.

## What if it fails?

Every project page has a table of its parts: what catches the loss of each, and what share of the work is lost. A press on a row shows it in the hall.

- `src/content/losses.ts` runs the simulation for each row while the site is built, at the load that every visitor finds, and reads the result from the same `Story` that speaks in the hall. So the table and the words agree.
- `src/app/parts.ts` is the code behind the rows, the drill, and the button of each step. It asks the page with an event called `break`, and `src/app/main.ts` does it.
- On upright phones the camera steps back for the table. A section asks for that with `data-view="warranty+table"`.

## Ask a part

Point at a shape in the hall, or tap its name on a phone, and it says what it is made with, what happens when it fails, and what a press does. `src/content/introductions.ts` takes this from the diagram and from the simulation (`src/content/losses.ts`), and `parts.json` brings it to the browser with the first move of a hand. `src/app/meet.ts` shows the card and keeps it off the words of the page. A part in trouble has no card: its name says what is wrong.

## Check your platform

`about/#check` asks five questions about the platform of the visitor, one for each way in which platforms fail. The result says what would hold, what to do about the rest, and where this site shows it. "Ask about it" writes the weak spots into the message in Contact. `#check=nnyuy` is a result that can be sent: `n` fails, `y` holds, `u` is not known. The questions are in `src/content/check.ts`, and `src/app/check.ts` asks them. The answers stay in the browser.

The first screen of the same page names what I am good at. Each name leads to the step of a project that shows it (`src/content/strengths.ts`), and a test checks that the step is there and says so.

## In plain words

Every text about how a project works comes twice: for whoever builds software, and for whoever does not. "In plain words" at its end changes all of them, also on the next project, and `#plain` is the address of it. The plain texts are in `src/content/plain.ts`, one for each step in `systems.ts`; its test turns down names of tools, words of the trade, and numbers that the technical text does not have. `src/app/words.ts` is the switch.

On phones the bar below says "2 of 6" and opens the parts of the page as a list (`src/app/contents.ts`).

## Pick a tool

`work/` starts with everything that the projects were built with. A press shows which of them used it and what for, puts those first, and lights the parts in the hall. `#tool=redis` is the address of it, also on the page of a project. `src/content/stack.ts` gathers it from the sentences in `src/content/tools.ts`, so there is nothing to keep up to date by hand. `src/app/stack.ts` is the code behind the buttons.

## Match a role

`work/match/` reads a job description and shows which of its skills the projects have. The text stays in the browser: the address gets the names of the skills only, `#skills=redis+kafka`.

- `src/content/skills.ts` lists what job descriptions ask for, and the ways people write it.
- `src/content/proofs.ts` searches the site for each of them while it is built. What it finds becomes a row, with the sentence that shows the skill. So a new project brings its skills along, and nothing is claimed that no page says. A skill that the search would find by accident has `look: false`.
- `src/app/match.ts` finds the skills in a text, and `src/app/matching.ts` picks the rows.

"Print or PDF" keeps the result as one page. It is the same page in print styles (`@media print` in
`match.astro`), with who it is about on top and the four projects below. The file is named after the result.

## Search, and the first message

A result of the search leads to the part of the page that says it, and the words that were typed are lit there. `says` in `src/content/places.ts` holds each line with the name of its part. A sentence about what a tool was used for goes before the list that only names it (`src/app/find.ts`).

Contact has a first message to send, so nobody has to begin with an empty field: about the project that was just read, a role, a project, or what the search did not find. "Copy, open LinkedIn" copies it and opens the profile, because LinkedIn takes no text from a link. It fits into the note of an invitation (`src/app/letter.ts`). Nothing that is written there is stored or sent anywhere.

"My card" beside it, on About and at `#card` shows a card (`src/app/card.ts`): "Save contact" saves `an-nguyen.vcf`, a contact with the links of this site and no private address (`src/content/vcard.ts`), and the code on it opens the same card on a phone. The code is made in the browser by `src/content/qr.ts`. Its tests hold the pictures of codes that a scanner has read.

Below it are three times for a call (`src/app/hours.ts`). They come from the time zone of the visitor's browser: a full hour on a working day for both, between 8:00 and 20:00 on both clocks, at least 18 hours from now, and never on a holiday with a fixed date. A press puts the time into the message, in the time of Ho Chi Minh City first, and a second press takes it out. If the hours do not suit you, change `MAY`, `BETTER` and `RESTS` there.

## The tour

"40-second tour" beside "Break it" shows an outage to whoever would rather watch than press: a calm
system, three times the load, the workers fail, what that costs without the queue, and the way back.
`src/app/tour.ts` holds the stops and their sentences, and is loaded with the click. Nothing in it is
played back: it drives the same simulation, reads its numbers from there, and `tour.test.ts` checks
every sentence against it, also for somebody who presses "Next" all the time. It can be paused, and it
ends with Escape, a scroll, or a hand on the system. [`/#tour`](https://alandev.io.vn/#tour) starts it.

## The interview

"Interview me" on the first screen has six questions that every architect gets. One press, and the answer
stands in place of the title while the hall becomes the system it is about: the service fails, or four times
the load comes in. `src/content/interview.ts` holds the questions, and `interview.test.ts` checks every answer
against the simulation and against what the site says elsewhere. "Ask your own" leads to a message that has
begun already. [`/#interview`](https://alandev.io.vn/#interview) starts it, and
[`/#interview=booking`](https://alandev.io.vn/#interview=booking) goes straight to an answer.

## The challenge

"3-hit challenge" in the menu asks the opposite question of the tour: can you make claims fail? The load is the
same for everybody, there are three hits and thirty seconds from the first one, and the page counts the
claims that fail. One hit does very little, wherever it lands. Two on the same part, or on a service
whose queue is gone, do a lot.

`src/app/round.ts` holds the rules and is plain code on top of the simulation: `round.test.ts` plays it
with real hits and checks what the words promise. `src/app/challenge.ts` puts it on the page, and is
loaded with the click. A result can be sent as a link: [`/#challenge=412`](https://alandev.io.vn/#challenge=412)
starts with "Somebody made 412 claims fail".

## Send someone a scene

What a visitor does to a system goes into the address, so copying it shows the same to someone else. Whoever opens an address with an outage starts close to the service it is about, sees it fall, and the camera backs off to the whole system. If a store is about to give way as well, it swings over to that one first. Close to a service the lens opens its iris, so that only this one is sharp (`src/hall/iris.ts`). In the rain, drops gather on the lens as well and run down it (`src/hall/drops.ts`). It can be written by hand too:

```
https://alandev.io.vn/#load=6&down=workers
https://alandev.io.vn/#pinbus&load=4&bypass=mqtt&down=core-service
https://alandev.io.vn/work/vitachain/#bypass=sns-events&down=chain-indexer
```

| Part                      | Meaning                                                                    |
| ------------------------- | -------------------------------------------------------------------------- |
| `pinbus`                  | On the home page: the system to go to. Without it, the one at the top      |
| `load=6`                  | 1 to 10                                                                    |
| `autoscale=off`           | On if not named                                                            |
| `limit=on`                | Off if not named                                                           |
| `bypass=job-queue`        | Queues to leave out                                                        |
| `budget=24`               | Lets no more than 24 of its callers wait for another try                   |
| `backoff=job-queue`       | The same, with callers that wait longer after every failed try             |
| `breaker=job-queue`       | The same, with a circuit breaker on the direct call                        |
| `fallback=job-queue`      | The same, and a store gives the last answers while the breaker is open     |
| `down=workers,claims-api` | Services that fail once the hall has opened, and come back after 9 seconds |
| `standby=file-store`      | Stores that fail as well, and whose standby takes over                     |

Services go by the names on their labels, in lower case with hyphens. `?hour=18` before the `#` sets the time of day.

## Add a system

Add an entry to `src/content/systems.ts`. On the home page it shows `tag`, the one technical word over the title, and `brief`, one line with the role, the size of the team and the scale. `work` is what goes through the system, in the plural ("claims"), and `breaks` is what the button breaks. The rest of the copy shows on the project page. `steps` walk through the architecture, and each step names the nodes the hall lights while it is read. It also names what its button breaks, `breaks`, and what that button says, `action`. The table "What if it fails?" is measured, not written: `src/content/losses.ts` takes down every part once while the site is built. List nodes upstream first, let `entry` shares add up to 1, and stay within 8 nodes and 10 links. The page, the 3D shape and most tests follow from that entry. Give it a camera position in `src/hall/shots.ts` too, or it gets the opening one. Give it a drawing in `src/content/diagram.ts` as well, or the tests fail.

`decisions` is empty for every project on purpose. The section appears on a project page once real decisions are written there.

## Add a Lab project

```bash
pnpm lab:new my-tool          # or: pnpm lab:new my-game game
```

That writes a draft at `src/content/lab/my-tool/index.md`. Fill it in and set `published: true`. No code changes. `src/content/project.ts` holds the rules: words over the budget, a wrong field or a missing credit stop the build, and the message says which.

How much it shows depends on how much you write:

| You write                              | The visitor gets                                                     |
| -------------------------------------- | -------------------------------------------------------------------- |
| Title, summary, links                  | A line in the list that opens in place                               |
| and `steps`                            | A page of its own, told step by step                                 |
| and `proof` in a step                  | A test, a measurement or the code, right under what it proves        |
| and `pictures`, `clip`                 | What it looks like when it runs                                      |
| and `look`                             | Its picture in the list, while there is neither a clip nor a picture |
| and `featured: 1` to `3` (needs steps) | A place on the home page                                             |

The list shows the first sentence of the summary, so let that one say what the project is. A link with the label `Play` becomes a button in the list and on the page. Pictures from the project stand small on its first screen, and large with their alt text as a caption under "Inside".

The dust gathers into the default shape of its `kind`. Name another one with `form`, and light its `parts` in a step. The names are in `src/hall/forms`. Pictures live beside `index.md`.

The list of the Lab shows a small picture of each project: the poster of its clip, its first picture, or `look`.

A `clip` puts "Watch" on the page and in the list: 6 to 12 silent seconds of the project running, for whoever does not play it. It opens over the whole screen, before the pictures, and is only loaded then. A small one (an MP4 with H.264, under 2 MB) lies beside `index.md` as `./play.mp4`. A larger one belongs somewhere else, and `src` is its address. Nothing in it may flash more than three times a second. The clips of the two games show their own test bots: the games were stepped one picture at a time, so the clips are smooth.

Before publishing:

```bash
pnpm build && pnpm lab:check
```

### Give it a shape of its own

Add a file to `src/hall/forms` that fills two arrays with places and directions, using the solids and wires in `pieces.ts`, and list it in `registry.ts` and `worker.ts`. Visitors only load the shapes a page shows. The tests check its size, its parts, and that it fits every phone. A form may bring one `knob`, which then stands on the project page. Take its picture with `pnpm pictures <form>`; the tests ask for it.

A form with `draws: true` can stand as a picture that a visitor draws. `src/layouts/Board.astro` and `src/app/board.ts` are the board, and `src/hall/forms/art.ts` writes the picture into the address: `/lab/pixel-kiln/#art=...` shows one, and `#draw` opens the board.

"Review sprites" stands beside it (`/lab/pixel-kiln/#review`): four sprites to approve or to send back, two of them with a fault. `src/content/sprites.ts` has the pictures and the check, which finds a colour that touches the outside and single missing pixels, and names their row and column. The tests make sure that the four have the faults they should have, and no others.

## Write a note

A note answers one question, with an experiment that runs beside the text. Each is a Markdown file in `src/content/notes`, and `src/content/note.ts` explains the fields at its top. It stays a draft until it says `published: true`. The menu shows Notes once there is one.

Link to an experiment as in `[Stop the workers](/#load=6&down=workers)`, see "Send someone a scene". On a large screen it plays next to the text. On a phone it opens the hall.

## Not done yet

- AAA Studio has no pictures or clip of the real editor yet.
- Pixel Kiln has no source link yet.
