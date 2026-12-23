"""Builds the shaft under the basin: six storeys, one for each year of work, and water at the bottom.

Its bottom lies where the floor of the other places is, so the same water fills it. The basin of the
hall, a pool on a floor of glass, is its lid.

Run: blender -b --factory-startup --python-exit-code 1 -P art/shaft.py -- <out folder>
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

# The same as in src/hall/shaft.ts and art/lights.py.
STOREYS, STOREY = 6, 5.2
TOP = STOREYS * STOREY                 # 31.2 m, where the glass is
WALL, RIM = 5.05, 3.75                 # the wall, and how far the landings reach in
LANDING = [TOP - 4.2 - STOREY * k for k in range(STOREYS)]
TURN = 54                              # degrees from one alcove to the next, on the way down
ALCOVE = [-TURN * k for k in range(STOREYS)]
HALF, HIGH, DEEP = 22.5, 2.75, 7.7     # half its width in degrees, its height, and where its back wall is
STAIR = (58, -2)                       # beside each alcove: where the stairs begin on it, and where they end
HOLE = (30, 60)                        # what the landing leaves out for them
SLAB = 0.22
UP = lambda z: Vector((0, 0, z))

room, metal, props = Builder(), Builder(), Props()
racks = Builder()


def ring(r, z, a0, a1, step=4.5):
    n = max(1, round((a1 - a0) / step))
    return [polar(r, a0 + (a1 - a0) * i / n, z) for i in range(n + 1)]


def wall(z0, z1, a0, a1):
    low, high = ring(WALL, z0, a0, a1), ring(WALL, z1, a0, a1)
    for i in range(len(low) - 1):
        room.face([low[i], low[i + 1], high[i + 1], high[i]])


def alcove(deg, z):
    """A room behind the wall, as wide as its opening."""
    out, side = polar(1, deg), polar(1, deg + 90)
    x, y = WALL * math.sin(math.radians(HALF)), WALL * math.cos(math.radians(HALF))
    p = [out * y - side * x, out * DEEP - side * x, out * DEEP + side * x, out * y + side * x]
    for a, b in zip(p, p[1:]):
        room.face([a + UP(z), b + UP(z), b + UP(z + HIGH), a + UP(z + HIGH)])
    front = ring(WALL, 0, deg - HALF, deg + HALF)
    room.face([q + UP(z) for q in (p[1], *front, p[2])])
    room.face([q + UP(z + HIGH) for q in (p[1], *front, p[2])][::-1])
    # A steel frame, standing out a little.
    for s in (-1, 1):
        room.box(polar(4.99, deg + s * (HALF + 2.4), z + 1.52), (0.36, 0.30, 3.04), deg + s * (HALF + 2.4))
    for i in range(5):
        a = deg + (i - 2) * 10.4
        room.box(polar(4.99, a, z + HIGH + 0.17), (0.96, 0.30, 0.34), a)


# --- The wall, storey by storey ----------------------------------------------------------------------
for k, (z, deg) in enumerate(zip(LANDING, ALCOVE)):
    wall(z + HIGH, z + 4.2, deg - 180, deg + 180)
    wall(z, z + HIGH, deg + HALF, deg + 360 - HALF)
    if k == STOREYS - 1:
        wall(-0.3, z, deg - 180, deg + 180)
    alcove(deg, z)
    # The landing. The stairs of the next storey come up through it.
    last = k == STOREYS - 1
    a0, a1 = (deg, deg + 360) if last else (deg + HOLE[1], deg + 360 + HOLE[0])
    room.arc(RIM, WALL + 0.02, z - SLAB, z, a0, a1, 6)
    room.arc(RIM, RIM + 0.09, z, z + 0.10, a0, a1, 6)
    # What carries it: a ring at the wall and brackets.
    room.arc(WALL - 0.22, WALL + 0.02, z - 0.55, z - SLAB, deg, deg + 360, 9)
    for i in range(16):
        a = deg + 11.25 + 22.5 * i
        if last or not HOLE[0] - 2 < (a - deg) % 360 < HOLE[1] + 2:
            room.box(polar((RIM + WALL) / 2 + 0.1, a, z - SLAB - 0.09), (0.10, 1.1, 0.18), a)
    # Ribs between the alcove and itself, all the way around. They run up to the next landing.
    for off in (67.5, 112.5, 157.5, 202.5, 247.5, 292.5):
        room.box(polar(5.0, deg + off, z + 1.87), (0.34, 0.20, 3.74), deg + off)
wall(LANDING[0] + 4.2, TOP + 0.6, 0, 360)
# Between one storey's wall and the next lies a metre behind the ring and the landing.
for z in LANDING[1:]:
    wall(z + 4.2, z + STOREY, 0, 360)

# The collar under the basin, the bars that carry the glass, and what keeps the night out while light is baked.
room.arc(4.35, WALL + 0.02, TOP - 0.5, TOP - 0.1, 0, 360, 9)
for x in (-2.2, 0, 2.2):
    room.box((x, 0, TOP - 0.2), (0.12, 9.4, 0.26))
    room.box((0, x, TOP - 0.2), (9.4, 0.12, 0.26))
room.face(ring(WALL + 0.1, TOP + 0.6, 0, 360, 18)[:-1][::-1])

# --- Rails, stairs and pipes ---------------------------------------------------------------------------
for k, (z, deg) in enumerate(zip(LANDING, ALCOVE)):
    last = k == STOREYS - 1
    a0, a1 = (deg + 6, deg + 354) if last else (deg + HOLE[1], deg + 360 + HOLE[0])
    for dz, r in ((1.02, 0.024), (0.68, 0.011), (0.38, 0.011)):
        metal.tube([p + UP(dz) for p in ring(RIM + 0.05, z, a0, a1, 7.5)], r, 4)
    for p in ring(RIM + 0.05, z, a0, a1, 15):
        metal.tube([p, p + UP(1.02)], 0.014, 4)
    if last:                                           # a ladder into the water
        for dx in (-3.2, 3.2):
            metal.tube([polar(RIM - 0.08, deg + dx, -0.3), polar(RIM - 0.08, deg + dx, z + 1.02)], 0.022, 4)
        for i in range(6):
            metal.tube([polar(RIM - 0.08, deg - 3.2, 0.1 + i * 0.3), polar(RIM - 0.08, deg + 3.2, 0.1 + i * 0.3)], 0.014, 4)
        continue
    for a in HOLE:                                     # and around the opening for the stairs
        for dz, r in ((1.02, 0.024), (0.55, 0.011)):
            if a == HOLE[0]:
                metal.tube([polar(RIM + 0.05, deg + a, z + dz), polar(WALL, deg + a, z + dz)], r, 4)
    stairs(props, metal, 4.36, deg + STAIR[1], deg + STAIR[0], LANDING[k + 1], z, 25)
PIPES = ((38, 0.075, 4.90), (42, 0.045, 4.93), (45, 0.045, 4.93), (49, 0.11, 4.87), (54, 0.03, 4.95))
for a, r, at in PIPES:
    metal.tube([polar(at, a, z) for z in (0.2, 8, 16, 24, TOP - 0.3)], r, 6)
    for z in range(2, 31, 3):
        metal.tube([polar(at, a, z), polar(at, a, z + 0.10)], r + 0.022, 6)

# --- Lamps: a line of light around the edge of every landing, and tubes under it ---------------------------
# The lower two years came before the leading ones, and their light is older and colder.
WARM_LINE, COLD_LINE = (1.0, 0.62, 0.28, 0.85), (0.60, 0.76, 1.0, 0.42)
WARM_TUBE, COLD_TUBE = (1.0, 0.72, 0.40, 1.0), (0.66, 0.80, 1.0, 0.8)


def is_old(k):
    return k > 3


for k, (z, deg) in enumerate(zip(LANDING, ALCOVE)):
    last = k == STOREYS - 1
    props.paint = COLD_LINE if is_old(k) else WARM_LINE
    a0, a1 = (deg, deg + 360) if last else (deg + HOLE[1], deg + 360 + HOLE[0])
    props.arc(RIM - 0.012, RIM + 0.002, z - 0.145, z - 0.095, a0, a1, 6)
    for i in range(8):                                 # these light the storey below, or the water
        a = deg + 22.5 + 45 * i
        put(props, COLD_TUBE if is_old(k + 1) else WARM_TUBE, frame(UP(z), a), 0, 4.52, -SLAB - 0.05, (0.9, 0.06, 0.05), a)
for i in range(8):
    a = 22.5 + 45 * i
    put(props, WARM_TUBE, frame(UP(TOP), a), 0, 4.62, -0.55, (0.9, 0.06, 0.05), a)
for k, (z, deg) in enumerate(zip(LANDING, ALCOVE)):     # as many small lamps over an alcove as years until then
    for i in range(STOREYS - k):
        put(props, (1, 1, 1, 0.9), frame(UP(z), deg), (i - (STOREYS - k - 1) / 2) * 0.17, 4.82, HIGH + 0.17, (0.07, 0.03, 0.07), deg)

# --- The alcoves: what each storey is about ----------------------------------------------------------------
TUBE, SOFT, GOOD, BAD = (1.0, 0.80, 0.54, 1.0), (0.80, 0.88, 1.0, 0.85), (0.35, 1.0, 0.62, 0.9), (1.0, 0.16, 0.06, 1.0)
INK = (0.22, 0.42, 1.0, 0.42)
at = [frame(UP(z), deg) for z, deg in zip(LANDING, ALCOVE)]
PLASTER = (0.30, 0.30, 0.29, 0)


def tube(k, x, y, wide, paint=TUBE):
    put(props, STEEL, at[k], x, y, HIGH - 0.05, (wide + 0.12, 0.16, 0.06), ALCOVE[k])
    put(props, paint, at[k], x, y, HIGH - 0.095, (wide, 0.08, 0.03), ALCOVE[k])


def desk(k, x, y, wide, deep=0.8):
    to, deg = at[k], ALCOVE[k]
    put(props, WOOD, to, x, y, 0.75, (wide, deep, 0.05), deg)
    for s in (-1, 1):
        put(props, STEEL, to, x + s * (wide / 2 - 0.08), y, 0.36, (0.05, deep * 0.86, 0.72), deg)


def shelf(k, x, y, z, wide, full=0.8):
    to, deg = at[k], ALCOVE[k]
    put(props, WOOD, to, x, y, z, (wide, 0.30, 0.035), deg)
    at_, rng = -wide / 2 + 0.04, random.Random(int(z * 100) + k)
    while at_ < wide / 2 * full:
        w, h = rng.uniform(0.03, 0.075), rng.uniform(0.21, 0.31)
        put(props, rng.choice((PAPER, COAT, STEEL, (0.10, 0.18, 0.30, 0), (0.12, 0.20, 0.13, 0))), to, x + at_ + w / 2, y - 0.02, z + 0.02 + h / 2, (w - 0.006, 0.20, h), deg)
        at_ += w


# 1: the desk of today.
tube(0, 0, 6.4, 2.0)
desk(0, -0.35, 7.05, 2.3)
for x, turn in ((-0.85, -9), (0.0, 8)):
    put(props, BLACK, at[0], x, 7.22, 1.17, (0.74, 0.035, 0.44), ALCOVE[0] + turn)
    put(props, SCREEN, at[0], x, 7.198, 1.17, (0.69, 0.012, 0.39), ALCOVE[0] + turn)
    put(props, STEEL, at[0], x, 7.25, 0.86, (0.06, 0.06, 0.18), ALCOVE[0])
put(props, BLACK, at[0], -0.42, 6.86, 0.79, (0.44, 0.15, 0.02), ALCOVE[0])
desk_lamp(props, at[0], 0.62, 7.10, 0.775, ALCOVE[0])
put(props, PAPER, at[0], 0.38, 6.88, 0.785, (0.22, 0.30, 0.02), ALCOVE[0] + 12)
chair(props, at[0](-0.35, 6.25, 0), ALCOVE[0] + 168, coat=True)
for z in (0.42, 0.86, 1.30, 1.74):
    shelf(0, 1.42, 7.5, z, 0.82, 0.55 + 0.2 * (z % 0.8))

# 2: what was built. Four plans on the wall, and a model of one of them on the table.
tube(1, 0, 6.2, 2.4)
for i in range(4):
    x = (i - 1.5) * 0.88
    put(props, STEEL, at[1], x, 7.66, 1.62, (0.80, 0.03, 1.16), ALCOVE[1])
    put(props, INK, at[1], x, 7.635, 1.62, (0.74, 0.012, 1.10), ALCOVE[1])
    rng = random.Random(i)
    for j in range(5):                                 # boxes and what joins them, a different plan each time
        px, pz = x + rng.uniform(-0.24, 0.24), 1.24 + j * 0.19
        put(props, (0.75, 0.88, 1.0, 1.0), at[1], px, 7.625, pz, (rng.uniform(0.10, 0.22), 0.008, 0.085), ALCOVE[1])
        put(props, (0.55, 0.74, 1.0, 0.9), at[1], x, 7.627, pz + 0.095, (0.42, 0.006, 0.008), ALCOVE[1])
desk(1, 0, 6.35, 2.1, 1.0)
rng = random.Random(5)
for i in range(7):
    h = rng.uniform(0.10, 0.42)
    put(props, PALE, at[1], -0.75 + i * 0.25, 6.35 + rng.uniform(-0.28, 0.28), 0.775 + h / 2, (0.17, 0.17, h), ALCOVE[1] + 7)

# 3: two of everything. One of them has stopped, and the other one carries on.
tube(2, 0.95, 6.2, 1.1)
for x, lamp in ((-0.95, BAD), (0.95, GOOD)):
    to, deg = at[2], ALCOVE[2]
    put(props, PLASTER, to, x, 6.9, 0.10, (1.36, 1.15, 0.20), deg)
    put(props, STEEL, to, x, 6.95, 1.05, (1.16, 0.95, 1.70), deg)
    for z in (0.55, 0.72, 0.89, 1.06):
        put(props, BLACK, to, x, 6.47, z, (0.88, 0.02, 0.07), deg)
    put(props, BLACK, to, x, 6.47, 1.58, (0.88, 0.02, 0.34), deg)
    for i in range(5):
        on = lamp is GOOD
        put(props, lamp if on or i == 2 else BLACK, to, x + (i - 2) * 0.16, 6.455, 1.62, (0.09, 0.015, 0.09), deg)
    metal.tube([to(x, 6.9, 1.9), to(x, 6.9, 2.35), to(x * 0.2, 6.9, 2.45), to(0, 6.9, HIGH)], 0.07, 6)
put(props, (0.55, 0.30, 0.03, 0), at[2], -1.45, 5.75, 0.22, (0.46, 0.26, 0.24), ALCOVE[2] + 20)
put(props, STEEL, at[2], -1.45, 5.75, 0.37, (0.36, 0.03, 0.05), ALCOVE[2] + 20)

# 4: where it runs. The site makes their lamps blink with the load.
WIDE = 0.68
for i in range(5):
    x = (i - 2) * (WIDE + 0.05)
    to = at[3]
    q = [to(x - WIDE / 2, 6.75, 0.06), to(x + WIDE / 2, 6.75, 0.06), to(x + WIDE / 2, 6.75, 2.24), to(x - WIDE / 2, 6.75, 2.24)]
    slot = i % 4                                       # seen from the middle of the shaft
    racks.face(q, [(slot, 0.0), (slot + 1, 0.0), (slot + 1, 2.18), (slot, 2.18)])
    for s in (-1, 1):
        e = x + s * WIDE / 2
        side = [to(e, 6.75, 0.06), to(e, 7.6, 0.06), to(e, 7.6, 2.24), to(e, 6.75, 2.24)]
        racks.face(side[::-1] if s > 0 else side, [(-1, 0)] * 4)
    racks.face([to(x - WIDE / 2, 6.75, 2.24), to(x + WIDE / 2, 6.75, 2.24), to(x + WIDE / 2, 7.6, 2.24), to(x - WIDE / 2, 7.6, 2.24)], [(-1, 0)] * 4)
for i in range(6):
    metal.tube([at[3](-1.4 + i * 0.56, 7.1, 2.24), at[3](-1.4 + i * 0.56, 7.1, HIGH)], 0.03, 4)
tube(3, 0, 5.9, 2.4, SOFT)

# 5: what I make myself. A bench, tools on the wall, a stool.
tube(4, -0.4, 6.3, 1.5, SOFT)
desk(4, 0, 7.15, 3.1, 0.85)
put(props, (0.17, 0.12, 0.08, 0), at[4], 0, 7.66, 1.62, (2.9, 0.03, 0.95), ALCOVE[4])
rng = random.Random(9)
for i in range(13):
    h = rng.uniform(0.18, 0.46)
    x = -1.32 + i * 0.22
    put(props, STEEL if i % 3 else COAT, at[4], x, 7.62, 1.92 - h / 2, (0.045, 0.03, h), ALCOVE[4])
    if i % 2:
        put(props, PALE, at[4], x, 7.615, 1.94, (0.13, 0.03, 0.05), ALCOVE[4])
desk_lamp(props, at[4], -1.05, 7.2, 0.775, ALCOVE[4])
put(props, STEEL, at[4], 1.15, 6.92, 0.88, (0.16, 0.30, 0.20), ALCOVE[4])
put(props, STEEL, at[4], 1.15, 6.72, 0.94, (0.24, 0.07, 0.13), ALCOVE[4])
for i, (x, h) in enumerate(((-0.35, 0.34), (-0.05, 0.20), (0.22, 0.27))):    # half of something
    put(props, PALE, at[4], x, 7.1, 0.775 + h / 2, (0.18, 0.18, h), ALCOVE[4] + 25 * i)
put(props, WOOD, at[4], -0.55, 6.35, 0.62, (0.36, 0.36, 0.05), ALCOVE[4] + 10)
for dx, dy in ((-0.13, -0.13), (0.13, -0.13), (-0.13, 0.13), (0.13, 0.13)):
    put(props, WOOD, at[4], -0.55 + dx, 6.35 + dy, 0.30, (0.035, 0.035, 0.60), ALCOVE[4] + 10)

# 6: a way out with a light behind it, and two chairs.
to, deg = at[5], ALCOVE[5]
for x in (-0.62, 0.62):
    put(props, STEEL, to, x, 7.62, 1.10, (0.10, 0.10, 2.20), deg)
put(props, STEEL, to, 0, 7.62, 2.24, (1.34, 0.10, 0.10), deg)
put(props, (1.0, 0.86, 0.66, 0.95), to, 0, 7.675, 1.10, (1.14, 0.02, 2.18), deg)
chair(props, to(-1.05, 6.25, 0), deg + 118)
chair(props, to(0.95, 6.15, 0), deg - 112)
put(props, WOOD, to, -0.05, 6.2, 0.50, (0.52, 0.52, 0.04), deg + 5)
put(props, STEEL, to, -0.05, 6.2, 0.25, (0.06, 0.06, 0.48), deg)
put(props, PAPER, to, -0.10, 6.16, 0.565, (0.07, 0.07, 0.09), deg)
put(props, PAPER, to, 0.10, 6.28, 0.565, (0.07, 0.07, 0.09), deg)

# --- The water at the bottom -------------------------------------------------------------------------------
floor = Builder()
for r0, r1 in ((0, 2.6), (2.6, 5.3)):
    for i in range(36):
        a, b = i * 10, (i + 1) * 10
        q = [polar(r0, a), polar(r1, a), polar(r1, b), polar(r0, b)]
        floor.face((q if r0 else q[1:3] + [q[0]])[::-1])

EYES = [polar(3.3, deg + 180, z + 2.0) for z, deg in zip(LANDING, ALCOVE)]


def seen_from_storeys(centre, normal):
    return max(share(centre, normal, eye) for eye in EYES)


objects = {
    "room": room.make("room", CONCRETE, recalc=False, weld=False),
    "floor": floor.make("floor", WET),
    "racks": racks.make("racks", DARK, recalc=False, weld=False),
    "metal": metal.make("metal", DARK),
    "props": props.make("props", DARK, recalc=False, weld=False),
}
save(objects, props, "shaft", seen_from_storeys, place="shaft")
