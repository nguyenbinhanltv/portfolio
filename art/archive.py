"""Builds the archive: three storeys of shelves around the basin, full of files. The place of the warranty system.

Run: blender -b --factory-startup --python-exit-code 1 -P art/archive.py -- <out folder>
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

PIERS = range(-117, 118, STEP)
BAYS = range(-108, 109, STEP)
EXIT, LIFT = 18, 3.4                   # the way on, clear of the system as the camera sees it
STOREYS = (0.30, 3.80, 7.30)           # lowest shelf of each
SHELVES, GAP = 5, 0.65                 # on each storey, and metres from one to the next
FACE, BACK = 12.75, 13.35              # front and back of the shelves, at the middle of a bay
WALK_IN, WALK_OUT = 11.55, 12.72       # the walks in front of the upper storeys
rng = random.Random(23)

# --- Structure -----------------------------------------------------------------------------------
room = Builder()
for deg in PIERS:
    side = polar(1, deg + 90) * 0.21
    profile = [(12.50, 0), (15.3, 0), (15.3, H), (11.2, H), (11.2, 11.45), (12.50, 10.6)]
    room.prism([polar(r, deg, z) - side for r, z in profile], [polar(r, deg, z) + side for r, z in profile])
    room.box(polar(12.35, deg, 0.17), (0.86, 0.62, 0.34), deg)
    if (deg - 9) % 36 == 0:
        beam_to_oculus(room, 11.4, deg)
for z in (3.52, 7.02):                                # the walks, with a kerb
    room.arc(WALK_IN, WALK_OUT, z, z + 0.14, -126, 126, 6)
    room.arc(WALK_IN, WALK_IN + 0.07, z + 0.14, z + 0.24, -126, 126, 6)
room.arc(12.3, 15.4, 10.72, 11.05, -126, 126, 9)      # cornice
room.arc(12.6, 13.4, 0, 0.26, -126, EXIT - 9, 9)      # plinth
room.arc(12.6, 13.4, 0, 0.26, EXIT + 9, 126, 9)
corridor(room, EXIT, LIFT)
ceiling(room)
basin(room)

# The side of the entrance, a part of its own as in the hall, and as flat.
entrance = Builder()
FRONT_BAYS = range(126, 235, STEP)
for deg in FRONT_BAYS:
    half = STEP / 2
    entrance.face([polar(R, deg - half, 0), polar(R, deg + half, 0), polar(R, deg + half, H), polar(R, deg - half, H)][::-1])
for deg in range(135, 226, STEP):
    entrance.box(polar(14.4, deg, H / 2), (0.42, 1.7, H), deg)
    entrance.box(polar(13.75, deg, 0.17), (0.86, 0.5, 0.34), deg)
entrance.arc(13.4, 15, 10.72, 11.05, 126, 234, 9)
for x in (-1.95, 1.95):                               # frame of the door
    entrance.box((x, -14.1, 1.8), (0.4, 1.0, 3.6))
entrance.box((0, -14.1, 3.6), (4.3, 1.0, 0.4))

# --- Shelves: boards, uprights and a dark sheet behind them -------------------------------------------
racks = Builder()
files = []                                            # place, size, direction, colour


def board(deg, face, back, x0, x1, z0, z1):
    t, out = polar(1, deg + 90), polar(1, deg)
    ring = [out * back + t * x0, out * back + t * x1, out * face + t * x1, out * face + t * x0]
    ring = [ring[3], ring[2], ring[1], ring[0]]
    racks.prism([p + Vector((0, 0, z0)) for p in ring], [p + Vector((0, 0, z1)) for p in ring])


# Card, leather and cloth, darkest first. The site knows these colours by number, see src/hall/filing.ts.
CARD, GREY, RED, GREEN, BLUE, PALE_CARD = range(6)
MOODS = ((CARD, 9), (GREY, 5), (PALE_CARD, 4), (GREEN, 2), (RED, 2), (BLUE, 2))


def fill(deg, face, x0, x1, z, roomy):
    """One compartment. Whoever filled it did one kind of thing at a time."""
    mood = rng.choices([m for m, _ in MOODS], [w for _, w in MOODS])[0]
    kind = rng.random()
    x, end = x0 + 0.02, x1 - 0.02
    if kind > 0.90:                                   # half of it is still empty
        end = x0 + (x1 - x0) * rng.uniform(0.25, 0.7)
    wide = (0.27, 0.36) if kind < 0.66 or roomy else (0.13, 0.20)
    if roomy:
        wide = (0.42, 0.55)
    height = rng.uniform(0.36, 0.50)
    while x + wide[0] < end:
        w = min(rng.uniform(*wide), end - x)
        if end - x - w < wide[0] * 0.5:
            w = min(end - x, wide[1] * 1.15)
        h = min(0.55, height * rng.uniform(0.94, 1.06))
        if rng.random() < 0.035:                      # somebody took this one
            x += w
            continue
        colour = mood if rng.random() < 0.86 else rng.randrange(6)
        deep = rng.uniform(0.38, 0.42)
        ahead = face + 0.03 + rng.random() ** 3 * 0.10
        at = polar(1, deg) * ahead + polar(1, deg + 90) * (x + w / 2)
        files.append((at.x, at.y, z, w - 0.012, h, deep, deg, colour))
        x += w


for deg in BAYS:
    for s, z0 in enumerate(STOREYS):
        if deg == EXIT and s == 0:
            continue
        for k in range(SHELVES + 1):
            z = z0 + k * GAP
            top = k == SHELVES
            if not (top and s == 2):
                board(deg, FACE, BACK, -1.86, 1.86, z - 0.035, z)
            if not top:
                for a, b in ((-1.81, -0.62), (-0.60, 0.60), (0.62, 1.81)):
                    fill(deg, FACE, a, b, z, False)
        for x in (-0.61, 0.61):
            board(deg, FACE + 0.01, BACK, x - 0.012, x + 0.012, z0, z0 + SHELVES * GAP)
        t, out = polar(1, deg + 90), polar(1, deg)
        q = [out * BACK - t * 2.1, out * BACK + t * 2.1]
        racks.face([q[1] + Vector((0, 0, z0 - 0.3)), q[0] + Vector((0, 0, z0 - 0.3)), q[0] + Vector((0, 0, z0 + 3.25)), q[1] + Vector((0, 0, z0 + 3.25))])
for deg in FRONT_BAYS:
    for s, z0 in enumerate(STOREYS):
        if deg == 180 and s == 0:
            continue
        for k in range(SHELVES + 1):
            z = z0 + k * GAP
            board(deg, 13.75, 14.3, -2.0, 2.0, z - 0.035, z)
            if k < SHELVES:
                for a, b in ((-1.93, -0.02), (0.02, 1.93)):
                    fill(deg, 13.75, a, b, z, True)
        board(deg, 13.76, 14.3, -0.012, 0.012, z0, z0 + SHELVES * GAP)

# --- Rails and ladders: thin, so they get light per vertex -----------------------------------------------
metal = Builder()
UP1, UP2 = (27, 41), (-37, -51)                       # stairs: where they begin and arrive


def rail(z, gap):
    at = [a for a in range(-117, 118, 6)]
    for dz, r in ((1.02, 0.028), (0.70, 0.013), (0.40, 0.013)):
        for run in ([a for a in at if a < gap[0]], [a for a in at if a > gap[1]]):
            metal.tube([polar(WALK_IN + 0.05, a, z + dz) for a in run], r, 4)
    for a in at:
        if a < gap[0] or a > gap[1]:
            metal.tube([polar(WALK_IN + 0.05, a, z), polar(WALK_IN + 0.05, a, z + 1.02)], 0.016, 4)


rail(3.66, (34, 41))
rail(7.16, (-51, -44))


def ladder(deg, x, z, lean):
    """Hooked over a rail in front of the shelves, so that it rolls along them."""
    to = frame(polar(0, 0), deg)
    foot, top = lambda dx: to(x + dx, FACE - 0.12 - lean, z + 0.05), lambda dx: to(x + dx, FACE - 0.10, z + 3.05)
    for dx in (-0.22, 0.22):
        metal.tube([foot(dx), top(dx)], 0.024, 4)
    for i in range(1, 10):
        metal.tube([foot(-0.22).lerp(top(-0.22), i / 10), foot(0.22).lerp(top(0.22), i / 10)], 0.014, 4)


for z in (3.12, 6.62, 10.12):
    for deg in BAYS:
        if not (deg == EXIT and z < 4):
            metal.tube([polar(12.62, deg - 8.4, z), polar(12.62, deg + 8.4, z)], 0.018, 4)
ladder(-18, 0.9, 0, 0.75)
ladder(0, -1.1, 3.66, 0.55)
ladder(54, 0.4, 7.16, 0.5)
ladder(-72, -0.6, 3.66, 0.5)

# --- What people left here --------------------------------------------------------------------------
props = Props()
stairs(props, metal, 11.05, *UP1, 0, 3.66, 13)
stairs(props, metal, 11.05, *UP2, 3.66, 7.16, 13)
BROWN, LEAF = (0.36, 0.25, 0.14, 0), (0.05, 0.16, 0.09, 0)


def green_lamp(to, x, y, z, deg):
    """The kind that stands in reading rooms."""
    put(props, (0.45, 0.32, 0.12, 0), to, x, y, z + 0.012, (0.17, 0.13, 0.024), deg)
    put(props, (0.45, 0.32, 0.12, 0), to, x, y, z + 0.18, (0.018, 0.018, 0.34), deg)
    put(props, LEAF, to, x, y - 0.03, z + 0.375, (0.36, 0.15, 0.055), deg)
    put(props, BULB, to, x, y - 0.03, z + 0.342, (0.32, 0.11, 0.012), deg)


def table(r, deg, long):
    to = frame(polar(r, deg), deg)
    put(props, WOOD, to, 0, 0, 0.75, (long, 0.95, 0.055), deg)
    for x in (-long / 2 + 0.12, long / 2 - 0.12):
        for y in (-0.36, 0.36):
            put(props, WOOD, to, x, y, 0.36, (0.075, 0.075, 0.72), deg)
    return to


def carton(to, x, y, z, turn, lid=True):
    put(props, BROWN, to, x, y, z + 0.14, (0.40, 0.31, 0.28), turn)
    if lid:
        put(props, (0.43, 0.31, 0.18, 0), to, x, y, z + 0.29, (0.42, 0.33, 0.05), turn)
        put(props, PAPER, to, x, y - 0.16, z + 0.15, (0.14, 0.012, 0.08), turn)


# Two tables to read at, one of them in use.
to = table(8.9, 74, 2.6)
green_lamp(to, -0.75, -0.18, 0.78, 74)
green_lamp(to, 0.75, -0.18, 0.78, 74)
put(props, PAPER, to, -0.55, 0.16, 0.785, (0.42, 0.30, 0.02), 74 + 4)
put(props, PAPER, to, 0.20, 0.10, 0.782, (0.22, 0.31, 0.012), 74 - 12)
put(props, (0.42, 0.12, 0.04, 0), to, 0.95, 0.22, 0.83, (0.24, 0.32, 0.10), 74 + 8)
chair(props, to(-0.55, 0.95, 0), 74 + 14, coat=True)
chair(props, to(0.70, 0.85, 0), 74 - 5)
to = table(8.9, -78, 2.6)
green_lamp(to, 0.0, -0.18, 0.78, -78)
put(props, BROWN, to, -0.80, 0.0, 0.92, (0.40, 0.31, 0.28), -70)
put(props, PAPER, to, 0.55, 0.10, 0.80, (0.22, 0.31, 0.05), -84)
chair(props, to(0.10, 0.90, 0), -78 + 9)

# A trolley half unloaded, and what waits beside it.
to = frame(polar(9.7, 31), 31)
for z in (0.22, 0.78):
    put(props, STEEL, to, 0, 0, z, (1.05, 0.55, 0.035), 52)
for s in (-1, 1):
    c = polar(1, 52 + 90) * 0.50 * s
    for q in (-1, 1):
        p = c + polar(1, 52) * 0.24 * q
        props.paint = STEEL
        props.box(to(0, 0, 0.50) + p, (0.035, 0.035, 0.94), 52)
        props.paint = BLACK
        props.box(to(0, 0, 0.05) + p, (0.05, 0.10, 0.10), 52)
for k, (x, z) in enumerate(((-0.24, 0.80), (0.24, 0.80), (0.22, 0.24))):
    at = to(0, 0, z) + polar(1, 52 + 90) * x
    carton(frame(at, 52), 0, 0, 0, 52 + 3 * k)
to = frame(polar(10.6, -31), -31)
carton(to, 0, 0, 0, -26)
carton(to, 0.04, 0.02, 0.33, -35)
carton(to, -0.52, 0.05, 0, -44)

# Card catalogues: every drawer has a label.
for deg in (-44, 55):
    to = frame(polar(10.6, deg), deg)
    put(props, (0.17, 0.10, 0.055, 0), to, 0, 0, 0.62, (1.70, 0.46, 1.24), deg)
    put(props, WOOD, to, 0, 0, 1.26, (1.78, 0.52, 0.05), deg)
    for i in range(7):
        for k in range(5):
            put(props, WOOD, to, (i - 3) * 0.232, -0.235, 0.17 + k * 0.232, (0.212, 0.03, 0.212), deg)
            put(props, PAPER, to, (i - 3) * 0.232, -0.252, 0.20 + k * 0.232, (0.09, 0.008, 0.045), deg)
green_lamp(frame(polar(10.6, 55), 55), -0.5, 0, 1.28, 55)

# Lamps over the way on, as many as the number of the place behind it, and over the entrance.
portal_lights(props, EXIT, 2, LIFT + 0.24)
to = frame(polar(0, 0), 180)
GATE = (0.17, 0.135, 0.095, 0)
for s in (-1, 1):                                     # two leaves of dark wood
    put(props, GATE, to, 0.88 * s, 14.40, 1.68, (1.72, 0.10, 3.36), 180)
    for z in (0.55, 1.65, 2.75):
        put(props, (0.24, 0.19, 0.13, 0), to, 0.88 * s, 14.33, z, (1.30, 0.05, 0.80), 180)
    put(props, (0.45, 0.32, 0.12, 0), to, 0.13 * s, 14.27, 1.25, (0.04, 0.08, 0.42), 180)
put(props, BULB, to, 0, 13.52, 3.98, (1.2, 0.08, 0.06), 180)

objects = {
    "room": room.make("room", CONCRETE),
    "front": entrance.make("front", CONCRETE),
    "rig": projector().make("rig", DARK),
    "floor": ground().make("floor", WET),
    "racks": racks.make("racks", DARK, recalc=False, weld=False),
    "metal": metal.make("metal", DARK),
    "props": props.make("props", DARK, recalc=False, weld=False),
}
objects["racks"].data.uv_layers["panel"].uv.foreach_set("vector", [-1.0, 0.0] * len(objects["racks"].data.loops))

# The files stand in each other's light while that is baked. The site draws them as copies of one box.
boxes = Builder()
for x, y, z, w, h, d, deg, _ in files:
    boxes.box(Vector((x, y, z + h / 2)) + polar(1, deg) * d / 2, (w, d, h), deg)
cloth = material("cloth", (0.30, 0.25, 0.19))
boxes.make("boxes", cloth, weld=False, recalc=False)

# Nobody sees this one. It keeps the light of the sky from leaking in between the panels.
back = Builder()
back.arc(15.4, 15.8, 0, H, EXIT + 8, 360 + EXIT - 8)
back.make("behind", CONCRETE)
with open(os.path.join(OUT, "files.json"), "w") as f:
    json.dump(files, f)
print("FILES", len(files))
save(objects, props, "archive", place="archive")
