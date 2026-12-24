# The hall

What a visitor sees and hears in the 3D hall, and how to change it. How the code is laid out is in [architecture.md](architecture.md).

## What the hall shows

A round concrete machine hall under an oculus, in real-time 3D, with a running system architecture over the water in the middle.

### Light

Projectors in the ring above light every service: brighter with more work, amber at the limit, out when it falls, and all the way down to the water to draw it up again. Hold the pointer or a finger in that light and it throws a shadow, in which the service comes apart. The titles of the page stand in the same light: red beside a fallen service, dark in a power cut, bright under the torch.

The light follows the visitor's clock: moon at night, sun by day. Add `?hour=18` to an address to see another time.

When the hall loses its light, in a power cut or on the page for wrong addresses, the pointer is a torch.

### The resting pulse, and the logo

While all is well the system has a resting pulse. Where a queue is left out the pulse stumbles: the collar on the bare connection glows amber while it is stuck there, what comes through is weaker, and one beat in three dies. It starts where most connections meet, runs through every service, and is quicker the higher the load. In an outage it stops.

The logo is the smallest picture of the system: its crossbar sags under too much load, falls with a service, and is back in place once all are up.

### Load, outages, and what stands in for a queue

Visitors raise the load, take a service down, or put a direct call, callers that back off or a circuit breaker in place of a queue, and watch what happens. A rate limit puts a gate before the first services, which turns away what they cannot take. Without a queue or a breaker, failed calls are tried again, pile up, and run the service over once it is back. If the callers back off, they wait twice as long after every try, come back a few at a time, and the service survives. Behind a breaker the caller can fall back on a store: nobody is turned away, but the answers grow older by the second, and the store works for it. Under a high load it cracks and gives way as well, unless a rate limit leaves it room.

When a queue carries an outage, the basin shows the same system without that queue, live, under the same load: its calls pile up, its light turns red, and it falls again when this one has long recovered. Click “Without the queue” to go down to the water and compare the two.

### Standbys

Every store has a standby that copies what is written. Above about six times the load it falls behind, and whoever lets it take over then sees how many seconds of data are missing. Near the end of the repair they come home: the lost writes rise from the water, fly into the standby, and the missing seconds count down.

### Press and hold

Press and hold a service to look inside. Press and hold a screen or a device to send a crowd of requests through it. Press and hold the hall itself, and around the hand it falls back into the drawing it was built from. Thin lines keep the place of a service that fell, and are drawn out from below until it is back. Press and hold it to help: its pieces stream out of the water into that outline, and it is back in a quarter of the time.

### Weather

High load brings rain through the roof, and lightning into a service that fails in it. The shapes stand in that rain: it splashes on their tops, runs down their glass and drips from their lower edges, for some seconds longer than it rains. For an instant the whole hall shows its drawing, which then draws in on the service that was hit. When it strikes a store, the lamps of the hall go out and come back one by one. A store that is down has a standby: click it once more, and a second copy climbs out of the water beside the first, takes over the traffic, and makes room when the first one is repaired.

In a downpour, whatever works at its limit draws a charge: sparks crawl over its glass, the dots on its top stand on end, and arcs reach for the pointer. That is where lightning strikes if it fails.

### After an outage

What is back after an outage hangs in the dark until all of it is up. Then a pulse runs from the first one along every connection and wakes the shapes in turn, and their lamps with them.

Once an outage is over, it can be replayed: time runs back, rain and all, and the service falls again in slow motion, seen from the other side. Drag the timeline above the controls to move time by hand: hold it still, and the rain, the lightning and the falling pieces hang in the air. Drag the hall itself, in a replay or while something is falling, and time stops: the rain turns into beads, and the camera walks around the moment until the hand lets go.

### Blueprint

“Blueprint” prints the scene as it stands: the whole hall turns into its drawing, and comes out as a sheet with a title block to save or send, with the address that opens the same scene.

### The rooms

At any other time, dragging walks around the system, on wide screens the whole circle, past the desk of whoever is on duty and the gate of the entrance. Behind the wall lie four corridors, one to each project, and the light in one of them comes up while its project is in view. All of them can be walked: to the archive, where the warranty system stands between three storeys of shelves, to the dispatch room, where the dashcam system stands over the model of a city, to the battery station, where the power bank network stands before a wall of three thousand small doors, and to the vault, where the VitaChain system stands before three chains of blocks. The camera takes the way over the water, under the system and out through the door, on a click or by scrolling to the next project, and back again. Each waiting job pulls one file out of the shelves and lights its label. In the city, cars fill the streets as the load grows, and the shops and the boards on the wall go dark, slot by slot. In the station a door opens whenever somebody rents a battery. While commands wait, whole cabinets stand amber, and without the core service only a red light is left on each. In the vault the chains slide into the floor step by step, each in its own rhythm, while new blocks are put on top. Without the indexer they stand still.

Under the basin a shaft goes down six storeys, which shows through the water from above. The page about the architect plays there, and the one about the career: the camera dives through the water, and every section is one storey further down, with an alcove of its own. The page for wrong addresses is the flooded bottom of that shaft, in the dark, with the light of the hall far above. The way home flies back up while the lamps come on around it.

The sky over the roof has stars, or the clouds of the hour. A visit begins up there: on the roof, which is a terrace on a mountainside, over the lights of a valley. A drop falls through the oculus, the camera falls after it, and where the drop hits the water the hall appears around it. A turn of the wheel, a click or a key makes that quick. Every page ends on the roof as well: from whatever room the visitor is in, the camera rises through the oculus into the open air.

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
