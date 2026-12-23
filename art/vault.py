"""Builds the vault: high bare walls with slits of light, and three columns of linked blocks that grow out of
the floor behind the basin. The place of the VitaChain system.

Run: blender -b --factory-startup --python-exit-code 1 -P art/vault.py -- <out folder>
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

PIERS = range(-117, 118, STEP)
EXIT, LIFT = 54, 3.4                   # the way on, clear of the system as the camera sees it
# The columns, the same as in src/hall/chain.ts: where they stand, how wide they are, metres from one block
# to the next, how high a block is, and how many there are in each.
COLUMNS = ((-60, 10.4, 2.2), (-22, 11.0, 2.5), (16, 10.4, 2.2))
SPACING, BLOCK, BLOCKS = 1.10, 0.82, 12
PIT = 0.42                             # the rim around the opening that they come from
rng = random.Random(17)

# --- Structure -----------------------------------------------------------------------------------
room = Builder()
SLITS = {-108: (2.0, 9.6), -72: (3.2, 10.2), -36: (1.2, 10.2), 0: (2.6, 10.2), 36: (1.2, 9.0), 90: (2.4, 10.2)}
half = STEP / 2
for deg in BAYS:
    if deg == EXIT:
        continue
    if deg not in SLITS:
        room.face([polar(R, deg - half, 0), polar(R, deg + half, 0), polar(R, deg + half, H), polar(R, deg - half, H)][::-1])
        continue
    # A narrow opening from the floor almost to the roof. Its light comes from behind, around a corner.
    low, high = SLITS[deg]
    t, out = polar(1, deg + 90), polar(1, deg)
    a, b = polar(R, deg - half), polar(R, deg + half)
    c = (a + b) / 2
    p, q = c - t * 0.17, c + t * 0.17
    up = lambda v, z: Vector((v.x, v.y, z))
    wall = lambda l, r, z0, z1: room.face([up(l, z0), up(r, z0), up(r, z1), up(l, z1)][::-1])
    wall(a, p, 0, H), wall(q, b, 0, H), wall(p, q, 0, low), wall(p, q, high, H)
    d = out * 0.9
    room.face([up(p, low), up(p + d, low), up(p + d, high), up(p, high)][::-1])
    room.face([up(q, low), up(q + d, low), up(q + d, high), up(q, high)])
    room.face([up(p, low), up(q, low), up(q + d, low), up(p + d, low)])
    room.face([up(p, high), up(q, high), up(q + d, high), up(p + d, high)][::-1])
    room.face([up(p + d, low), up(q + d, low), up(q + d, high), up(p + d, high)][::-1])
for deg in PIERS:                                     # blades that lean over the floor, wider with height
    side = polar(1, deg + 90) * 0.17
    profile = [(14.1, 0), (15.2, 0), (15.2, H), (10.6, H), (10.6, 11.6), (12.6, 9.2), (13.7, 5.0)]
    room.prism([polar(r, deg, z) - side for r, z in profile], [polar(r, deg, z) + side for r, z in profile])
    if (deg - 9) % 36 == 0:
        beam_to_oculus(room, 10.9, deg)
for deg in BAYS:                                      # ribs on the bare walls, and a course at a third of the height
    if deg == EXIT:
        continue
    for x in (-3.0, 3.0) if deg in SLITS else (-5.0, -1.7, 1.7, 5.0):
        room.box(polar(14.86, deg + x, H / 2), (0.16, 0.22, H), deg + x)
    room.box(polar(14.80, deg, 0.45), (4.5, 0.34, 0.90), deg)
corridor(room, EXIT, LIFT)
ceiling(room)
basin(room)
for deg, r, wide in COLUMNS:                          # the rims
    w = wide / 2 + 0.34
    for k in range(4):
        n = polar(1, deg + 90 * k)
        room.box(polar(r, deg, PIT / 2) + n * (w - 0.11), (w * 2 if k % 2 == 0 else w * 2 - 0.44, 0.22, PIT), deg + 90 * k)
front = entrance()

# --- What reads the chains: a frame around each column, with its light inside --------------------------------
racks = Builder()
PLAIN = [(-1, 0)] * 4


def plain_box(centre, size, deg):
    was = len(racks.uv)
    racks.box(centre, size, deg)
    for i in range(was, len(racks.uv)):
        racks.uv[i] = [(-1, 0)] * len(racks.uv[i])


READER = 3.55                                         # its height
for i, (deg, r, wide) in enumerate(COLUMNS):
    w = wide / 2 + 0.42
    for k in range(4):
        n, t = polar(1, deg + 90 * k), polar(1, deg + 90 * k + 90)
        centre = polar(r, deg, READER)
        plain_box(centre + n * w, (w * 2 + (0.30 if k % 2 == 0 else -0.30), 0.30, 0.34), deg + 90 * k)
        # The strip of light on the inside looks at the column, a second one looks out.
        for s, z, shift in ((-1, 0.0, 0.155), (1, 0.06, 0.155)):
            e = w - 0.18 if s < 0 else w - 0.05
            f = centre + n * (w + s * shift) + Vector((0, 0, z))
            a, b = f - t * e, f + t * e
            v = Vector((0, 0, 0.05 if s < 0 else 0.035))
            corners = (a - v, b - v, b + v, a + v)
            numbers = [(k, i * 2 + (s > 0)), (k + 0.99, i * 2 + (s > 0)), (k + 0.99, i * 2 + (s > 0) + 0.99), (k, i * 2 + (s > 0) + 0.99)]
            if s < 0:
                corners, numbers = corners[::-1], numbers[::-1]
            sheet(racks, numbers, *corners)
    # An arm to the wall, and four rails on which the blocks slide.
    plain_box(polar((r + w + 14.9) / 2, deg, READER), (0.42, 14.9 - r - w, 0.26), deg)
    for x in (-1, 1):
        for y in (-1, 1):
            at = polar(r, deg) + polar(1, deg + 90) * x * (wide / 2 + 0.14) + polar(1, deg) * y * (wide / 2 + 0.14)
            plain_box(at + Vector((0, 0, 5.85)), (0.10, 0.10, 11.7), deg)
    # The machine over the column, where new blocks are put together.
    plain_box(polar(r, deg, 11.35), (wide + 0.9, wide + 0.9, 0.7), deg)

# --- The blocks. The site moves them: each slides down by one place while a new one is made ------------------
HEART, LINK = 0, 1
boxes = []
for i, (deg, r, wide) in enumerate(COLUMNS):
    for n in range(BLOCKS):
        z = 0.05 + n * SPACING
        at = polar(r - wide / 2, deg)
        boxes.append((at.x, at.y, z, wide, BLOCK, wide, deg, i * 2 + HEART))
        for x in (-0.28, 0.28):                       # two links to the one above it
            l = polar(r - 0.13, deg) + polar(1, deg + 90) * x * wide
            boxes.append((l.x, l.y, z + BLOCK, 0.20, SPACING - BLOCK, 0.26, deg, i * 2 + LINK))

# --- Thin things: cables along the arms, a walk between the readers and the ladder up to it ----------------------
metal = Builder()
for deg, r, wide in COLUMNS:
    for x in (-0.12, 0, 0.12):
        t = polar(1, deg + 90) * x
        metal.tube([polar(r + wide / 2 + 0.4, deg, READER + 0.17) + t, polar(14.3, deg, READER + 0.17) + t, polar(14.75, deg, READER + 0.5) + t, polar(14.75, deg, 11.6) + t], 0.03, 4)
for deg in (-117, -99, -81, -45, -9, 27, 81, 99, 117):  # conduits on the walls
    metal.tube([polar(14.72, deg + 4.5, 0.1), polar(14.72, deg + 4.5, 11.8)], 0.045, 5)
WALK, A, B = READER - 0.52, -76, 38
metal.arc(12.75, 13.75, WALK - 0.06, WALK, A, B, 6)
n = round((B - A) / 6)
at = [A + (B - A) * i / n for i in range(n + 1)]
for dz, r in ((1.05, 0.026), (0.70, 0.012), (0.36, 0.012)):
    metal.tube([polar(12.78, d, WALK + dz) for d in at], r, 4)
for d in at:
    metal.tube([polar(12.78, d, WALK - 0.06), polar(12.78, d, WALK + 1.05)], 0.015, 4)
for d in PIERS:
    if A <= d <= B:
        metal.tube([polar(12.85, d, WALK - 0.06), polar(14.2, d, WALK - 1.0)], 0.035, 4)
to = frame(polar(13.25, B, 0), B + 90)                # it leans on the end of the walk
rail = lambda x, z: to(x, 0.55 - 0.5 * z / (WALK + 1), z)
for x in (-0.24, 0.24):
    metal.tube([rail(x, 0), rail(x, WALK + 1.0)], 0.022, 5)
for i in range(1, 14):
    metal.tube([rail(-0.24, i * 0.30), rail(0.24, i * 0.30)], 0.013, 4)

# --- What people left here --------------------------------------------------------------------------
props = Props()
# The desk of whoever watches the chains, beside the way on.
to = frame(polar(12.3, 78, 0), 78)
put(props, (0.13, 0.135, 0.15, 0), to, 0, 0, 0.74, (2.1, 0.78, 0.05), 78)
for x in (-0.98, 0.98):
    put(props, STEEL, to, x, 0, 0.36, (0.05, 0.66, 0.72), 78)
for x, on in ((-0.62, 1), (0.05, 1), (0.72, 0)):
    put(props, BLACK, to, x, 0.18, 1.08, (0.62, 0.04, 0.40), 78 - x * 12)
    put(props, (0.45, 0.62, 0.95, 0.34) if on else BLACK, to, x, 0.150, 1.08, (0.56, 0.012, 0.34), 78 - x * 12)
    put(props, STEEL, to, x, 0.20, 0.81, (0.06, 0.05, 0.14), 78)
put(props, BLACK, to, 0.0, -0.16, 0.775, (0.42, 0.15, 0.02), 80)
put(props, PAPER, to, -0.62, -0.18, 0.772, (0.21, 0.29, 0.012), 92)
put(props, (0.75, 0.74, 0.70, 0), to, 0.55, -0.12, 0.81, (0.075, 0.075, 0.09), 78)
desk_lamp(props, to, -0.92, 0.05, 0.765, 78)
chair(props, to(0.15, -0.72, 0), 78 + 160, coat=True)
# Steel cases with what does not stay in this room, on a trolley.
f = frame(polar(12.4, 96), 100)
put(props, STEEL, f, 0, 0, 0.17, (0.78, 1.20, 0.05), 100)
for x in (-0.32, 0.32):
    for y in (-0.50, 0.50):
        put(props, BLACK, f, x, y, 0.07, (0.05, 0.14, 0.14), 100)
for k, (y, turn) in enumerate(((-0.28, 2), (0.27, -3))):
    for z in range(2 - k):
        put(props, (0.24, 0.25, 0.27, 0), f, 0.01 * k, y, 0.32 + z * 0.25, (0.60, 0.44, 0.23), 100 + turn + z * 4)
        put(props, STEEL, f, -0.31, y, 0.32 + z * 0.25, (0.02, 0.16, 0.05), 100 + turn + z * 4)
# On the walk: a stool in front of the middle column, a mug on the floor beside it, a crate for tools below.
put(props, WOOD, frame(polar(13.2, -9, WALK), -9), 0, 0, 0.45, (0.34, 0.34, 0.05), -20)
for k in range(4):
    put(props, STEEL, frame(polar(13.2, -9, WALK) + polar(0.13, 45 + 90 * k), 0), 0, 0, 0.21, (0.03, 0.03, 0.43), k * 90)
put(props, (0.75, 0.74, 0.70, 0), frame(polar(13.35, -11, WALK), 0), 0, 0, 0.05, (0.08, 0.08, 0.09), 0)
put(props, (0.40, 0.11, 0.06, 0), frame(polar(12.9, 45), 45), 0, 0, 0.17, (0.56, 0.28, 0.24), 30)
put(props, STEEL, frame(polar(12.9, 45), 45), 0, 0, 0.33, (0.30, 0.03, 0.04), 30)

portal_lights(props, EXIT, 3, LIFT + 0.24)
gate(props, (0.12, 0.125, 0.14, 0), (0.19, 0.20, 0.22, 0))

objects = {
    "room": room.make("room", CONCRETE),
    "front": front.make("front", CONCRETE),
    "rig": projector().make("rig", DARK),
    "floor": ground().make("floor", WET),
    "racks": racks.make("racks", DARK, recalc=False, weld=False),
    "metal": metal.make("metal", DARK),
    "props": props.make("props", DARK, recalc=False, weld=False),
}
write_boxes(boxes, (0.12, 0.125, 0.14))
save(objects, props, "vault", place="vault")
