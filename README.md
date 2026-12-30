# An Nguyen: portfolio

**[alandev.io.vn](https://alandev.io.vn)** · [LinkedIn](https://www.linkedin.com/in/an-nguyen-techm/) · [X](https://x.com/AlanNguyen1ns) · [Apache License 2.0](LICENSE)

The portfolio of An Nguyen, solution architect and tech lead in Ho Chi Minh City. Four platforms stand in a 3D machine hall as running systems. Raise the load, take a service down, leave out a queue, and see who notices.

[![The hall: seven parts of a system, drawn in light over a round basin](public/share/home.jpg)](https://alandev.io.vn)

## Try it

| Open                                                                                     | What happens                                                      |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| [The tour](https://alandev.io.vn/#tour)                                                  | 40 seconds: an outage, what it costs without the queue, and after |
| [Workers down at 6× load](https://alandev.io.vn/#load=6&down=workers)                    | Claims keep going through while the jobs wait                     |
| [With and without a queue](https://alandev.io.vn/work/problems/#service-outages=without) | The same outage twice, with what it costs visitors                |
| [The incident report](https://alandev.io.vn/#report)                                     | Written while the outage goes on                                  |
| [Six interview questions](https://alandev.io.vn/#interview)                              | Each answer plays in the hall                                     |
| [The map](https://alandev.io.vn/map/)                                                    | Every room, and what there is to try in it                        |

The numbers come from a simulation that runs in the browser. They are not measurements of the real platforms.

## The projects in it

| Work                                                                | Role                       | About                                    | Shows             |
| ------------------------------------------------------------------- | -------------------------- | ---------------------------------------- | ----------------- |
| [Warranty claims platform](https://alandev.io.vn/work/warranty/)    | Tech lead, team of 9       | Claims for about 1,500 dealerships       | CQRS, job queues  |
| [Dashcam dispatch platform](https://alandev.io.vn/work/dashcam/)    | Tech lead, team of 7       | Bookings for more than 100,000 drivers   | Distributed locks |
| [IoT power bank network](https://alandev.io.vn/work/pinbus/)        | Senior engineer, team of 8 | A nationwide network of battery cabinets | MQTT, RabbitMQ    |
| [VitaChain rewards platform](https://alandev.io.vn/work/vitachain/) | Tech lead, team of 8       | Rewards on Ethereum, Solana and Polygon  | Multichain        |

The code of these four platforms is not in this repository.

| Lab                                                                       | What it is                                                         | Links                                                                                                                          |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| [AAA Studio](https://alandev.io.vn/lab/aaa-studio/)                       | A browser editor for 3D characters, motion and effects             | [Website](https://studio3d.alandev.io.vn/), [source](https://github.com/nguyenbinhanltv/aaa-studio)                            |
| [Whipcode](https://alandev.io.vn/lab/whipcode/)                           | A desktop overlay that shows what coding agents are doing          | [Download](https://github.com/nguyenbinhanltv/whipcode/releases/latest), [source](https://github.com/nguyenbinhanltv/whipcode) |
| [Pixel Character Craft](https://alandev.io.vn/lab/pixel-character-craft/) | A skill that turns a drawing by an image model into a sprite sheet | [Source](https://github.com/nguyenbinhanltv/pixel-character-craft)                                                             |
| [Pixel Kiln](https://alandev.io.vn/lab/pixel-kiln/)                       | AI agents draw pixel art, and a person decides                     |                                                                                                                                |
| [Soul Stealer](https://alandev.io.vn/lab/soul-stealer/)                   | A 3D action RPG in the browser                                     | [Play](https://soul-stealer.alandev.io.vn/), [source](https://github.com/nguyenbinhanltv/soul-stealer-rpg)                     |
| [Against Heaven](https://alandev.io.vn/lab/against-heaven/)               | A fan study of a game trailer, as an action RPG in the browser     | [Play](https://huang-tian.alandev.io.vn/), [source](https://github.com/nguyenbinhanltv/huang-tian-against-heaven)              |
| [Pawn Forge](https://alandev.io.vn/lab/pawn-forge/)                       | An economy game between two armies, in 3D                          | [Play](https://pawn-forge.alandev.io.vn/), [source](https://github.com/nguyenbinhanltv/pawn-forge-rpg)                         |
| [Memory Thief](https://alandev.io.vn/lab/memory-thief/)                   | A 3D action game without a health bar                              | [Play](https://memory-thief.alandev.io.vn/), [source](https://github.com/nguyenbinhanltv/memory-thief-rpg)                     |

[From script to player](https://alandev.io.vn/lab/pipeline/) shows how the games ship: send a bug to the players and see which check stops it.

## How it is made

[Astro](https://astro.build) builds static HTML, [three.js](https://threejs.org) draws the hall with WebGL2, and everything is TypeScript. There is no framework in the browser and no server behind it.

- **The text never waits for 3D.** Without WebGL the words, the controls and the numbers still work.
- **The copy is tested.** What a page promises about a system is checked against the simulation.
- **The rooms are code.** Blender scripts model them and bake their light.
- **It adapts to the machine.** If frames get slow, shadows, reflections and resolution give way, in that order.
- **Words stay with the visitor.** A job description or a message that somebody types never leaves the browser.

## Run it

Needs Node 22.12 or newer and pnpm 10.

```bash
pnpm install
pnpm dev       # http://localhost:4321
```

| Command          | What it does                                        |
| ---------------- | --------------------------------------------------- |
| `pnpm test`      | Tests: simulation, words, shapes, quality           |
| `pnpm check`     | Types                                               |
| `pnpm build`     | The static site in `dist/`, with every page checked |
| `pnpm format`    | Formats the code                                    |
| `pnpm lab:new`   | Starts a Lab project                                |
| `pnpm lab:check` | Dead links, heavy pictures and drafts in the Lab    |
| `pnpm pictures`  | Link previews, photographed in the hall             |
| `pnpm icons`     | Icons of every size, from `art/mark.svg`            |

## Documents

| Document                                     | What is in it                                                     |
| -------------------------------------------- | ----------------------------------------------------------------- |
| [docs/architecture.md](docs/architecture.md) | The folders, how the parts fit together, what search engines read |
| [docs/content.md](docs/content.md)           | Add a system, a Lab project or a note                             |
| [docs/features.md](docs/features.md)         | Everything a visitor can do, and the files behind it              |
| [docs/hall.md](docs/hall.md)                 | What the hall shows, and how to change its rooms and its sound    |
| [docs/deploy.md](docs/deploy.md)             | How the site gets to alandev.io.vn, and how to use another domain |

## License

The code is under the [Apache License 2.0](LICENSE), © 2026 An Nguyen. three.js and Astro are under the MIT License, and the typeface [Archivo](https://github.com/Omnibus-Type/Archivo) is under the SIL Open Font License 1.1. Their notices are in [public/licenses.txt](public/licenses.txt), which the site serves too.

If you build your own portfolio on this, please put your own name, words, logo and projects in it. Start in `src/content`.

## Contact

[LinkedIn](https://www.linkedin.com/in/an-nguyen-techm/) is the quickest way. [The site](https://alandev.io.vn/#contact) has a first message ready to send. Something broken? Open an [issue](https://github.com/nguyenbinhanltv/portfolio/issues).
