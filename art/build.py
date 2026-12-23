"""Builds the Operations Hall: a round concrete hall under an oculus, racks between its fins.

Run: blender -b --factory-startup --python-exit-code 1 -P art/build.py -- <out folder>
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

FIN_IN, FIN_T = 12.6, 0.9
FINS = range(-117, 118, STEP)          # degrees from the back of the hall, clockwise seen from above
BAYS = range(-108, 109, STEP)
PORTALS = (-18, 36, 54, -54)           # corridors instead of racks: each is in the picture of its project
GALLERY = (8, 100)                     # right-hand side only
UPSTAIRS, FLOOR, LIFT = 18, 5.7, 3.3    # one more, at the top of the stairs: to the workshop

# --- Structure -----------------------------------------------------------------------------------
room = Builder()
for deg in FINS:
    # Fins lean in under the ceiling, like ribs reaching for the oculus.
    side = polar(1, deg + 90) * FIN_T / 2
    profile = [(12.6, 0), (15.3, 0), (15.3, H), (10.0, H), (10.0, 11.0), (12.6, 7.4)]
    room.prism([polar(r, deg, z) - side for r, z in profile], [polar(r, deg, z) + side for r, z in profile])
    room.box(polar(12.55, deg, 0.22), (1.25, 0.5, 0.44), deg)
    beam_to_oculus(room, 10.2, deg)

for deg in BAYS:
    half = STEP / 2
    if deg not in PORTALS and deg != UPSTAIRS:
        room.face([polar(R, deg - half, 0), polar(R, deg + half, 0), polar(R, deg + half, H), polar(R, deg - half, H)][::-1])
    # A deep beam over the racks, and a slot window above it.
    room.box(polar(14.3, deg, 4.55), (4.6, 1.6, 0.7), deg)
    room.box(polar(14.7, deg, 9.4), (4.6, 0.8, 0.45), deg)

for deg in PORTALS:
    corridor(room, deg)
corridor(room, UPSTAIRS, LIFT, FLOOR)

# Gallery on the right, with a kerb.
room.arc(11.4, 15, 5.35, 5.7, *GALLERY)
room.arc(11.4, 11.62, 5.7, 5.92, *GALLERY)

ceiling(room)

# The side of the entrance, which closes the circle. It is a part of its own: the first pictures are taken
# from just before it, and from farther back the site leaves it out. So its pillars are flat.
entrance = Builder()
for deg in range(126, 235, 18):
    half = STEP / 2
    entrance.face([polar(R, deg - half, 0), polar(R, deg + half, 0), polar(R, deg + half, H), polar(R, deg - half, H)][::-1])
    if deg != 180:
        entrance.box(polar(14.75, deg, 4.55), (4.4, 0.7, 0.7), deg)
    entrance.box(polar(14.8, deg, 9.4), (4.4, 0.6, 0.45), deg)
for deg in range(135, 226, 18):
    entrance.box(polar(14.7, deg, H / 2), (0.9, 0.9, H), deg)
    entrance.box(polar(14.3, deg, 0.22), (1.25, 0.5, 0.44), deg)
    beam_to_oculus(entrance, 14.4, deg)
for x in (-3.05, 3.05):                               # frame of the gate
    entrance.box((x, -14.45, 2.6), (0.55, 0.9, 5.2))
entrance.box((0, -14.45, 5.45), (6.65, 0.9, 0.7))

basin(room)
BEDS = [(-88, -65), (-43, -29), (13, 25), (65, 90)]
for a0, a1 in BEDS:
    room.arc(10.9, 11.15, 0, 0.62, a0, a1)
    room.arc(11.15, 12.4, 0, 0.42, a0, a1)
    room.arc(10.45, 10.9, 0, 0.28, a0, a1)

# --- Racks ----------------------------------------------------------------------------------------
racks = Builder()
for deg in BAYS:
    if deg in PORTALS:
        continue
    t, face = polar(1, deg + 90), polar(1, deg)
    for i in range(4):
        x0, x1, h = (i - 2) * 0.9 + 0.02, (i - 1) * 0.9 - 0.02, 3.7
        f, b = face * 13.55, face * 14.6
        front = [f + t * x0, f + t * x1]
        lift = Vector((0, 0, h))
        z = Vector((0, 0, 0.08))
        u0, u1 = i + 0.0, i + 1.0
        racks.face([front[1] + z, front[0] + z, front[0] + lift, front[1] + lift],
                   [(u1, 0), (u0, 0), (u0, h), (u1, h)])
        for x, flip in ((x0, False), (x1, True)):
            q = [f + t * x + z, b + t * x + z, b + t * x + lift, f + t * x + lift]
            racks.face(q[::-1] if flip else q, [(-1, 0)] * 4)
        racks.face([front[0] + lift, front[1] + lift, b + t * x1 + lift, b + t * x0 + lift], [(-1, 0)] * 4)

# --- Rails, cables and pipes: thin, so they get light per vertex ------------------------------------
metal = Builder()
step = 3.0
at = [GALLERY[0] + step * i for i in range(int((GALLERY[1] - GALLERY[0]) / step) + 1)]
for z, r in ((6.95, 0.032), (6.62, 0.014), (6.32, 0.014)):
    metal.tube([polar(11.5, a, z) for a in at], r, 5)
for a in at:
    metal.tube([polar(11.5, a, 5.9), polar(11.5, a, 6.95)], 0.018, 4)
for k in range(5):                                   # tray of cables under the ribs
    metal.tube([polar(12.2 + k * 0.09, a, 9.15 + 0.05 * math.sin(a * 0.9 + k * 2)) for a in range(-100, 101, 4)], 0.035, 5)
for deg in FINS:                                     # cables dropping to the racks
    for k in range(3):
        a = deg + 3.4 + k * 0.45
        metal.tube([polar(12.3 + 0.1 * k, a, 9.1), polar(12.9, a, 8.2 - k * 0.3), polar(13.6, a + 0.6, 6.0), polar(14.0, a + 1.0, 3.7)], 0.028, 5)
    metal.tube([polar(13.4, deg - 1.95, 0), polar(13.4, deg - 1.95, 11.9)], 0.055, 6)
for k, (x, sag) in enumerate(((-1.4, 1.9), (0.3, 2.6), (1.7, 1.4))):   # long sagging lines across the void
    a, b = polar(12.3, -62 + 9 * k, 9.4), Vector((x, 1.0, 8.05))
    metal.tube([a.lerp(b, t / 12) - Vector((0, 0, sag * 4 * (t / 12) * (1 - t / 12))) for t in range(13)], 0.024, 4)

# --- What people left here: small things that say how large the hall is ---------------------------------

props = Props()

# The desk of whoever is on duty. They look at the system, over two screens.
DESK = 88
to = frame(polar(8.7, DESK), DESK)
put(props, WOOD, to, 0, 0, 0.74, (2.1, 0.85, 0.05), DESK)
for x in (-0.98, 0.98):
    put(props, STEEL, to, x, 0, 0.36, (0.05, 0.78, 0.72), DESK)
put(props, STEEL, to, 0, -0.36, 0.45, (1.9, 0.03, 0.40), DESK)
for x, turn in ((-0.42, -9), (0.34, 7)):
    put(props, BLACK, to, x, -0.20, 1.10, (0.70, 0.035, 0.42), DESK + turn)
    put(props, SCREEN, to, x, -0.178, 1.10, (0.66, 0.004, 0.375), DESK + turn)
    put(props, STEEL, to, x, -0.22, 0.86, (0.05, 0.05, 0.22), DESK)
put(props, BLACK, to, -0.05, 0.12, 0.775, (0.44, 0.15, 0.02), DESK + 3)
put(props, PAPER, to, 0.62, 0.10, 0.772, (0.21, 0.30, 0.012), DESK - 14)
put(props, PAPER, to, 0.68, 0.16, 0.785, (0.21, 0.30, 0.012), DESK + 9)
put(props, PALE, to, -0.70, 0.14, 0.815, (0.08, 0.08, 0.10), DESK + 20)
desk_lamp(props, to, 0.90, -0.12, 0.765, DESK)
chair(props, to(0.12, 0.98, 0), DESK + 24, coat=True)

# A place to read on the gallery, behind the rail.
to = frame(polar(12.7, 47, 5.7), 47)
put(props, WOOD, to, 0, 0, 0.52, (0.55, 0.55, 0.04), 47)
put(props, STEEL, to, 0, 0, 0.26, (0.06, 0.06, 0.50), 47)
desk_lamp(props, to, 0.10, 0.10, 0.54, 47)
put(props, PAPER, to, -0.12, -0.08, 0.555, (0.18, 0.26, 0.03), 60)
chair(props, to(-0.95, 0.10, 0), 47 + 150)

# Work that somebody will come back to: a trolley with two units, a box of tools, a coil of cable.
to = frame(polar(9.6, 20), 20)
put(props, STEEL, to, 0, 0, 0.20, (1.15, 0.72, 0.05), 38)
for k in (-1, 1):
    put(props, BLACK, to, 0.42 * k, -0.24 * k, 0.09, (0.10, 0.16, 0.17), 38)
    put(props, BLACK, to, -0.30 * k, -0.40 * k, 0.09, (0.10, 0.16, 0.17), 38)
put(props, STEEL, to, 0.47, -0.36, 0.62, (0.04, 0.60, 0.86), 38)
put(props, BLACK, to, -0.06, 0.02, 0.34, (0.84, 0.56, 0.21), 38)
put(props, PALE, to, -0.03, 0.03, 0.56, (0.84, 0.56, 0.19), 41)
to = frame(polar(9.2, -31), -31)
put(props, (0.36, 0.09, 0.035, 0), to, 0, 0, 0.14, (0.58, 0.28, 0.24), -12)
put(props, STEEL, to, 0, 0, 0.32, (0.34, 0.04, 0.03), -12)
props.paint = BLACK
for k in range(3):
    c = to(-0.95, 0.25, 0.05 + 0.055 * k)
    props.tube([c + Vector((math.cos(t), math.sin(t), 0)) * (0.34 - 0.02 * k) for t in (2 * math.pi * i / 14 for i in range(15))], 0.028, 4)

# Steep stairs up to the end of the gallery.
stairs(props, metal, 12.0, -6.4, 7.8, 0, 5.7)

for k, deg in enumerate(PORTALS):
    portal_lights(props, deg, k + 1)
portal_lights(props, UPSTAIRS, len(PORTALS) + 1, FLOOR + LIFT + 0.12, FLOOR)

# The gate: two leaves of steel, a small door in one of them, and lamps over it.
to = frame(polar(0, 0), 180)
GATE = (0.26, 0.265, 0.27, 0)
for s in (-1, 1):
    put(props, (0.20, 0.205, 0.21, 0), to, 1.40 * s, 14.62, 2.55, (2.74, 0.12, 5.0), 180)
    for z in (0.35, 1.35, 2.35, 3.35, 4.35, 4.95):
        put(props, GATE, to, 1.40 * s, 14.52, z, (2.74, 0.10, 0.12), 180)
    for x in (0.08, 0.95, 1.85, 2.70):
        put(props, GATE, to, x * s, 14.50, 2.55, (0.10, 0.12, 5.0), 180)
put(props, (0.36, 0.09, 0.035, 0), to, 1.40, 14.46, 1.06, (0.80, 0.05, 2.06), 180)
put(props, BULB, to, 1.40, 14.43, 1.62, (0.26, 0.02, 0.34), 180)
put(props, PALE, to, 1.10, 14.42, 1.02, (0.05, 0.05, 0.20), 180)
for x in (-2.1, 0, 2.1):
    put(props, BULB, to, x, 13.96, 5.02, (0.9, 0.10, 0.05), 180)

objects = {
    "room": room.make("room", CONCRETE),
    "front": entrance.make("front", CONCRETE),
    "rig": projector().make("rig", DARK),
    "floor": ground().make("floor", WET),
    "racks": racks.make("racks", DARK, recalc=False, weld=False),
    "metal": metal.make("metal", DARK),
    "props": props.make("props", DARK, recalc=False, weld=False),
}
# Nobody sees this one. It keeps the light of the sky from leaking in between the panels.
back = Builder()
back.arc(15.4, 15.8, 0, H, 116, 244)
back.make("behind", CONCRETE)

save(objects, props, "hall", place="hall", beds=BEDS)
