"""Builds the battery station: tall banks of cabinets around the basin, one small door for each battery.
The place of the power bank network.

Run: blender -b --factory-startup --python-exit-code 1 -P art/station.py -- <out folder>
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

PIERS = range(-117, 118, STEP)
EXIT, LIFT = 54, 3.4                   # the way on, clear of the system as the camera sees it
FACE = 13.25                           # metres from the middle to the doors of the cabinets
FOOT, PITCH_X, PITCH_Z = 0.42, 0.37, 0.285       # where the lowest door begins, and from one to the next
COLUMNS, ROWS = 4, 8                   # doors of one cabinet
STACK = 4                              # cabinets on top of each other
HEAD = 0.24                            # the strip with the display over each cabinet
CABINET = ROWS * PITCH_Z + HEAD
WIDE = COLUMNS * PITCH_X + 0.10
OPEN = (-18, 1, 0)                     # bay, side and level of the cabinet that is being repaired
rng = random.Random(11)

# --- Structure -----------------------------------------------------------------------------------
room = Builder()
flat_wall(room, BAYS, skip=(EXIT,))
for deg in PIERS:
    side = polar(1, deg + 90) * 0.26
    profile = [(13.7, 0), (15.2, 0), (15.2, H), (11.2, H), (11.2, 11.45), (13.0, 10.6), (13.7, 10.0)]
    room.prism([polar(r, deg, z) - side for r, z in profile], [polar(r, deg, z) + side for r, z in profile])
    room.box(polar(13.42, deg, 0.15), (0.86, 0.6, 0.30), deg)
    if (deg - 9) % 36 == 0:
        beam_to_oculus(room, 11.4, deg)
room.arc(13.9, 15.3, 10.72, 11.05, -126, 126, 9)      # cornice
corridor(room, EXIT, LIFT)
ceiling(room)
basin(room)
front = entrance()

# --- Cabinets. Their doors are copies of one box ------------------------------------------------------
racks = Builder()
PLAIN = [(-1, 0)] * 4


def plain_box(centre, size, deg):
    was = len(racks.uv)
    racks.box(centre, size, deg)
    for i in range(was, len(racks.uv)):
        racks.uv[i] = [(-1, 0)] * len(racks.uv[i])


# Commands that wait stop whole cabinets. It begins where the camera looks, and spreads from there. The one
# that is open comes last.
ALL = [(deg, s, level) for deg in BAYS if deg != EXIT for s in (-1, 1) for level in range(STACK)]
near = {g: abs(g[0] - 14) * 0.9 + g[2] * 16 + rng.random() * 60 + (g == OPEN) * 999 for g in ALL}
TURN = {g: i for i, g in enumerate(sorted(ALL, key=near.get))}
groups = {}                            # the doors of each cabinet
for deg in BAYS:
    if deg == EXIT:
        continue
    to = frame(polar(FACE, deg), deg)
    for s in (-1, 1):
        x0 = s * (WIDE / 2 + 0.05)
        ahead = 0.16 if (deg // 18 + s) % 3 == 0 else 0
        for level in range(STACK):
            z0 = FOOT + level * CABINET
            repair = (deg, s, level) == OPEN
            # Two sides, a top, and what is behind the doors.
            for e in (-1, 1):
                plain_box(to(x0 + e * (WIDE / 2 - 0.02), 0.42 - ahead, z0 + CABINET / 2), (0.05, 0.98, CABINET), deg)
            plain_box(to(x0, 0.62 - ahead, z0 + CABINET / 2), (WIDE, 0.60, CABINET), deg)
            plain_box(to(x0, 0.40 - ahead, z0 + CABINET - 0.03), (WIDE, 1.02, 0.06), deg)
            f = -0.10 - ahead
            low, high = z0 + CABINET - HEAD + 0.03, z0 + CABINET - 0.06
            number = TURN[(deg, s, level)] / 2
            sheet(racks, [(0, number), (1, number), (1, number + 0.496), (0, number + 0.496)],
                  to(x0 - WIDE / 2 + 0.05, f, low), to(x0 + WIDE / 2 - 0.05, f, low), to(x0 + WIDE / 2 - 0.05, f, high), to(x0 - WIDE / 2 + 0.05, f, high))
            doors = []
            for i in range(COLUMNS):
                for j in range(ROWS):
                    if repair and not (i == 0 and j < 3):
                        continue
                    x = x0 + (i - (COLUMNS - 1) / 2) * PITCH_X
                    at = to(x, -0.06 - ahead, z0 + j * PITCH_Z + 0.02)
                    doors.append((at.x, at.y, at.z, PITCH_X - 0.035, PITCH_Z - 0.035, 0.36, deg, 1 if rng.random() < 0.13 else 0))
            groups[(deg, s, level)] = doors
        plain_box(to(x0, 0.45 - ahead, FOOT / 2), (WIDE - 0.1, 0.80, FOOT), deg)                 # plinth

boxes = [door for g in sorted(ALL, key=near.get) for door in sorted(groups[g], key=lambda d: rng.random())]

# --- Thin things: cables, a catwalk with its ladder. They get light per vertex -----------------------------
metal = Builder()
for deg in PIERS:                                     # cables run up the piers
    for x in (-0.17, -0.09, -0.01, 0.09):
        t = polar(1, deg + 90) * x
        metal.tube([polar(13.66, deg, 0.30) + t, polar(13.66, deg, 9.9) + t], 0.028, 4)
    for z in (1.2, 3.6, 6.0, 8.4):
        metal.box(polar(13.65, deg, z), (0.46, 0.09, 0.05), deg)
WALK = FOOT + 2 * CABINET - 0.05                      # half way up
for a, b in ((-117, EXIT - 9), (EXIT + 9, 117)):
    n = round((b - a) / 6)
    at = [a + (b - a) * i / n for i in range(n + 1)]
    metal.arc(12.35, 13.12, WALK - 0.05, WALK, a, b, 6)
    for dz, r in ((1.02, 0.024), (0.55, 0.012)):
        metal.tube([polar(12.38, d, WALK + dz) for d in at], r, 4)
    for d in at:
        metal.tube([polar(12.38, d, WALK - 0.05), polar(12.38, d, WALK + 1.02)], 0.014, 4)
    for d in PIERS:
        if a <= d <= b:
            metal.tube([polar(12.40, d, WALK - 0.05), polar(13.5, d, WALK - 0.95)], 0.03, 4)
to = frame(polar(12.55, 81), 81)
for x in (-0.24, 0.24):
    metal.tube([to(x, -0.35, 0), to(x, 0, WALK + 1.0)], 0.022, 5)
for i in range(1, 16):
    z = i * 0.30
    metal.tube([to(-0.24, -0.35 * (1 - z / (WALK + 1)), z), to(0.24, -0.35 * (1 - z / (WALK + 1)), z)], 0.013, 4)
# Heavy cables come down from the roof to the cabinets that stand alone.
KIOSKS = ((35, 10.6), (74, 9.8), (92, 9.5))
for deg, r in KIOSKS:
    points = [polar(12.6 + (r - 12.6) * t, deg + 5 * (1 - t), 9.9 + (2.2 - 9.9) * t ** 0.45 - 0.7 * math.sin(math.pi * t)) for t in [i / 12 for i in range(13)]]
    metal.tube(points + [polar(r + 0.1, deg, 1.9)], 0.034, 5)

# --- What people left here --------------------------------------------------------------------------
props = Props()
CASE, CELL, RUBBER = (0.055, 0.075, 0.085, 0), (0.42, 0.45, 0.46, 0), (0.03, 0.03, 0.032, 0)
for deg, r in KIOSKS:                                 # cabinets as they stand in shops, with a screen
    to = frame(polar(r, deg), deg)
    put(props, CASE, to, 0, 0, 0.92, (0.84, 0.46, 1.72), deg)
    put(props, STEEL, to, 0, 0, 0.03, (0.92, 0.54, 0.06), deg)
    put(props, BLACK, to, 0, -0.235, 1.42, (0.62, 0.02, 0.42), deg)
    put(props, (0.30, 0.85, 0.80, 0.42), to, 0, -0.250, 1.42, (0.56, 0.01, 0.36), deg)
    for i in range(2):
        for j in range(4):
            put(props, CELL, to, -0.17 + i * 0.34, -0.232, 0.34 + j * 0.20, (0.27, 0.05, 0.13), deg)
            put(props, (0.25, 1.0, 0.72, 0.8), to, -0.08 + i * 0.34, -0.262, 0.34 + j * 0.20, (0.05, 0.01, 0.018), deg)
# The cabinet with its doors off: a work lamp shines into it, the doors lean on the wall next to it.
deg, s, level = OPEN
to = frame(polar(FACE, deg), deg)
x0 = s * (WIDE / 2 + 0.05)
for k in range(9):
    put(props, CELL if k % 3 else CASE, to, x0 + rng.uniform(-0.3, 0.6), 0.24, FOOT + 0.25 + k * 0.22, (rng.uniform(0.2, 0.5), 0.14, 0.13), deg)
for k in range(3):
    put(props, CASE, to, x0 - 1.0 - k * 0.07, -0.34 - k * 0.06, 0.17 + 0.02 * k, (0.34, 0.25, 0.32), deg + 12 - k * 7)
work = to(x0 + 1.0, -0.95, 0)
wf = frame(work, deg)
props.paint = STEEL
for a in (0, 120, 240):
    q = polar(0.22, a)
    props.box(work + q + Vector((0, 0, 0.35)), (0.02, 0.02, 0.72), a)
put(props, STEEL, wf, 0, 0, 0.95, (0.03, 0.03, 0.55), deg)
put(props, (1.0, 0.80, 0.52, 1.0), wf, -0.10, 0.06, 1.24, (0.24, 0.05, 0.16), deg - 28)
# A trolley with fresh batteries, and crates.
def crate(at, turn, z, full=True):
    f = frame(at, turn)
    put(props, RUBBER, f, 0, 0, z + 0.10, (0.62, 0.42, 0.20), turn)
    if full:
        for i in range(4):
            for j in range(2):
                put(props, CELL, f, -0.21 + i * 0.14, -0.09 + j * 0.18, z + 0.21, (0.10, 0.14, 0.06), turn)
for at, turn in ((polar(10.9, 21), 40), (polar(11.3, -88), -70)):
    f = frame(at, turn)
    put(props, STEEL, f, 0, 0, 0.17, (0.78, 1.10, 0.05), turn)
    for x in (-0.32, 0.32):
        for y in (-0.45, 0.45):
            put(props, RUBBER, f, x, y, 0.07, (0.05, 0.14, 0.14), turn)
    for x in (-0.34, 0.34):
        put(props, STEEL, f, x, 0.54, 0.60, (0.03, 0.03, 0.86), turn)
    put(props, STEEL, f, 0, 0.54, 1.02, (0.70, 0.03, 0.03), turn)
    crate(f(0, 0.24, 0), turn, 0.20)
    crate(f(0.02, -0.24, 0), turn + 3, 0.20)
    crate(f(-0.02, 0.22, 0), turn - 4, 0.42, full=turn > 0)
crate(polar(11.6, -30), -22, 0)
crate(polar(11.65, -30.2), -30, 0.22)
crate(polar(11.5, -34.5), -46, 0, full=False)
chair(props, to(x0 + 0.35, -1.05, 0), deg + 8, coat=True)

portal_lights(props, EXIT, 3, LIFT + 0.24)
gate(props, (0.10, 0.12, 0.13, 0), (0.15, 0.19, 0.20, 0))

objects = {
    "room": room.make("room", CONCRETE),
    "front": front.make("front", CONCRETE),
    "rig": projector().make("rig", DARK),
    "floor": ground().make("floor", WET),
    "racks": racks.make("racks", DARK, recalc=False, weld=False),
    "metal": metal.make("metal", DARK),
    "props": props.make("props", DARK, recalc=False, weld=False),
}
write_boxes(boxes, (0.17, 0.18, 0.19))
print("STATION", len(groups), "cabinets, top", FOOT + STACK * CABINET)
save(objects, props, "station", place="station")
