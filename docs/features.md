# Features

What a visitor can do on the site, one section each: where it is, which address starts it, and which files hold it.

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

## In plain words

Every text about how a project works comes twice: for whoever builds software, and for whoever does not. "In plain words" at its end changes all of them, also on the next project, and `#plain` is the address of it. The plain texts are in `src/content/plain.ts`, one for each step in `systems.ts`; its test turns down names of tools, words of the trade, and numbers that the technical text does not have. `src/app/words.ts` is the switch.

On phones the bar below says "2 of 6" and opens the parts of the page as a list (`src/app/contents.ts`).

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

## Pick a tool

`work/` starts with everything that the projects were built with. A press shows which of them used it and what for, puts those first, and lights the parts in the hall. `#tool=redis` is the address of it, also on the page of a project. `src/content/stack.ts` gathers it from the sentences in `src/content/tools.ts`, so there is nothing to keep up to date by hand. `src/app/stack.ts` is the code behind the buttons.

## Match a role

`work/match/` reads a job description and shows which of its skills the projects have. The text stays in the browser: the address gets the names of the skills only, `#skills=redis+kafka`.

- `src/content/skills.ts` lists what job descriptions ask for, and the ways people write it.
- `src/content/proofs.ts` searches the site for each of them while it is built. What it finds becomes a row, with the sentence that shows the skill. So a new project brings its skills along, and nothing is claimed that no page says. A skill that the search would find by accident has `look: false`.
- `src/app/match.ts` finds the skills in a text, and `src/app/matching.ts` picks the rows.

"Print or PDF" keeps the result as one page. It is the same page in print styles (`@media print` in
`match.astro`), with who it is about on top and the four projects below. The file is named after the result.

## Check your platform

`about/#check` asks five questions about the platform of the visitor, one for each way in which platforms fail. The result says what would hold, what to do about the rest, and where this site shows it. "Ask about it" writes the weak spots into the message in Contact. `#check=nnyuy` is a result that can be sent: `n` fails, `y` holds, `u` is not known. The questions are in `src/content/check.ts`, and `src/app/check.ts` asks them. The answers stay in the browser.

The first screen of the same page names what I am good at. Each name leads to the step of a project that shows it (`src/content/strengths.ts`), and a test checks that the step is there and says so.

## The career

`/about/career/` goes down the shaft with one storey for every job, the latest on top. `src/content/career.ts` holds them. The tests stop a gap between two jobs, a date that another page contradicts, and a project that belongs to no job. There is a storey for five jobs, so a sixth needs a look at the page first.

## One page about the person

`/about/summary/` has the role, the projects, own projects and strengths on one sheet, for the file of somebody who hires. "Print or PDF" fits it on one side of A4 or Letter, "Copy as text" gives the same as plain text, and phones can share it. The search finds it under "CV" and "resume".

- `src/content/summary.ts` makes it from the content of the other pages, so there is nothing to keep up to date. The tests check that it says nothing else, and that no email address or phone number is in it.
- `src/styles/paper.css` is what every printed page has in common. Give the section the class `paper`.

## Search, and the first message

A result of the search leads to the part of the page that says it, and the words that were typed are lit there. `says` in `src/content/places.ts` holds each line with the name of its part. A sentence about what a tool was used for goes before the list that only names it (`src/app/find.ts`).

Contact has a first message to send, so nobody has to begin with an empty field: about the project that was just read, a role, a project, or what the search did not find. "Copy, open LinkedIn" copies it and opens the profile, because LinkedIn takes no text from a link. It fits into the note of an invitation (`src/app/letter.ts`). Nothing that is written there is stored or sent anywhere.

"My card" beside it, on About and at `#card` shows a card (`src/app/card.ts`): "Save contact" saves `an-nguyen.vcf`, a contact with the links of this site and no private address (`src/content/vcard.ts`), and the code on it opens the same card on a phone. The code is made in the browser by `src/content/qr.ts`. Its tests hold the pictures of codes that a scanner has read.

Below it are three times for a call (`src/app/hours.ts`). They come from the time zone of the visitor's browser: a full hour on a working day for both, between 8:00 and 20:00 on both clocks, at least 18 hours from now, and never on a holiday with a fixed date. A press puts the time into the message, in the time of Ho Chi Minh City first, and a second press takes it out. If the hours do not suit you, change `MAY`, `BETTER` and `RESTS` there.

## The map

`/map/` shows the building in one picture, with every room, the project in it and something to try. `src/content/rooms.ts` lists the rooms. What there is to try in a project comes from its `scenario`, so the link starts the same drill as the button on its page. A new place in `src/hall/buildings.ts` needs an entry there and a cell in `src/pages/map.astro`; a test asks for the first. Rooms that somebody was in on this visit say "Seen" (`src/app/map.ts`). Nothing is stored for that.

"60-second visit" goes through six of the rooms by itself, and `/map/#visit` starts it for whoever gets that address. It opens the real pages one after the other (`src/app/visit.ts`) and hides their words, so "Stay here", Escape or scrolling leaves the visitor on the page of that room. What it says comes from the projects (`src/content/visit.ts`); a test holds it to the 60 seconds. Something only breaks once the room is there.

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

## Trying the projects of the Lab

On a computer, Play opens a game over the page (`src/app/arcade.ts`). The hall stops drawing and its sound rests
until the visitor comes back. It works for games on an address beside this site, such as
`soul-stealer.alandev.io.vn`, whose server names `https://alandev.io.vn` in `frame-ancestors`. A game can close
the frame itself with `parent.postMessage("leave-game", "https://alandev.io.vn")`. On phones and small windows
Play leads to the address of the game.

- **AAA Studio** stands as a person who walks, runs, sneaks or marches. `src/hall/forms/gaits.ts` holds what each way of moving adds to the walk in the shader; a test checks that the feet meet the ground. `#run` in the address starts with it. A form with `moves: true` gets the buttons.
- **Pose it** on the same page (`#pose`): a visitor drags the hands, the feet and the head into two poses, and the figure moves between them. `src/hall/forms/pose.ts` bends the joints and finds the ground, the shader in `motion.ts` does the same sums for every dot, and a test compares the two. `src/app/pose.ts` has the grips. `#pose=` with eighteen characters is a movement that somebody made.
- **From script to player** (`/lab/pipeline/`) sends a version of a game through its four checks: "Ship a bug" (`#bug`) sends one that fails a check, another one each time, and "Skip checks" (`#skip`) shows what the checks are for. `src/app/shipping.ts` is what happens, second by second, and `src/content/pipeline.ts` holds the words, the links to the proof and the table of games.
- **Whipcode** has a whip to hold (`#crack`): pull the orange dot back and flick it at the robot, or press "Crack it". `src/hall/forms/lash.ts` is the rope, in steps of its own so that it moves the same on every screen. A real whip takes years to learn, so a flick is carried the rest of the way; a slow hand is not. `src/app/whip.ts` counts the cracks in a row. With less motion only the result shows.
- **Pixel Character Craft** shows one sprite in three stages: the pose card, the drawing, and the pixels. `src/hall/forms/sprite.ts` holds the pixels of the sample character, as the skill itself read them.
- **Pawn Forge** is a balance (`src/hall/forms/scales.ts`) with a slider: "War balance". At both ends one side is dust, because a war that somebody wins leaves the merchant without customers. A knob can say where it rests with `rest`.
- **Memory Thief** has "Burn a memory" (`#burn`). Four memories go one after the other, and each takes something out of the hall: the colour, the reflection in the water, a blade, and an old man. "Remember" brings everything back, and so does leaving the page. `src/app/burn.ts` counts, `src/hall/forms/burns.ts` holds the names, and `inked` in `post.ts` is the fire that eats the colour.
- **Tools** and **Games** at the top of the list show only one kind. It is all CSS, with `:target`.
- **Pictures** open over the whole screen, see `src/app/viewer.ts`. Without a script their links lead to the files.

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
