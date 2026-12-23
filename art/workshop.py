"""Builds the workshop: a round room of timber like a boat turned over, with benches along its wall, a kiln,
and a place on the floor for every project of the Lab. No system stands here.

Run: blender -b --factory-startup --python-exit-code 1 -P art/workshop.py -- <out folder>
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

RIBS = range(-117, 118, STEP)
EXIT, LIFT = 54, 3.4                   # the way on
KILN = 18
DRAWERS, TOOLS, PLANS, LUMBER = (0, -36, -72, 72), (36, -18, -90, 90), (-54,), (-108, 108)
# Where the plinths stand, in the order in which projects get one: degrees, 0 is the back. The same as in
# src/hall/plinths.ts.
PLINTHS = (34, -43, 70, -63, -22, 88, -83, 12, 106, -103)
PLINTH_R, PLINTH, PLINTH_H = 9.0, 1.30, 0.42
SHELF, BENCH = 3.16, 0.90
rng = random.Random(23)

# --- Structure: all of it is timber, apart from the basin and the corridor ------------------------------------
room = Builder()
INNER = [(13.90, 0), (13.86, 2.0), (13.74, 4.0), (13.42, 6.0), (12.82, 7.8), (11.86, 9.4), (10.55, 10.75), (9.2, 11.6)]
OUTER = [(14.42, 0), (14.38, 2.0), (14.27, 4.1), (13.95, 6.2), (13.32, 8.1), (12.28, 9.8), (10.86, 11.22), (9.4, 12.05)]
for deg in RIBS:                                      # two planks for each rib, bent toward the oculus
    t = polar(1, deg + 90)
    for s in (-1, 1):
        near, far = t * (0.10 * s), t * (0.24 * s)
        at = lambda p, off: polar(p[0], deg, p[1]) + off
        for i in range(len(INNER) - 1):
            a, b, c, d = INNER[i], OUTER[i], OUTER[i + 1], INNER[i + 1]
            for off in (near, far):
                room.face([at(a, off), at(b, off), at(c, off), at(d, off)])
            room.face([at(a, near), at(a, far), at(d, far), at(d, near)])
            room.face([at(b, near), at(b, far), at(c, far), at(c, near)])
    if (deg - 9) % 36 == 0:
        beam_to_oculus(room, 9.6, deg)
    for r0, z in ((13.55, 7.45), (12.6, 9.6)):         # struts from the ribs to the wall
        room.box(polar((r0 + 15) / 2, deg, z), (0.14, 15 - r0, 0.16), deg)
flat_wall(room, BAYS, skip=(EXIT,))
for s in (-1, 1):                                     # the ribs are too narrow to hide the edges of the way on
    a, b = polar(R, EXIT + 9 * s), polar(14.6, EXIT) + polar(1, EXIT + 90) * 1.75 * s
    q, up = [a, b], Vector((0, 0, LIFT + 0.02))
    room.face([q[0], q[1], q[1] + up, q[0] + up])
for z in (5.05, 7.50, 9.95):                          # what the boards of the wall are nailed to
    room.arc(14.72, 15, z, z + 0.24, -117, 117, 9)
for a, b in ((-117, 45), (63, 117)):                  # one long shelf, but not across the door
    room.arc(14.02, 15, SHELF, SHELF + 0.05, a, b, 9)
for deg in BAYS:
    if deg not in (EXIT, KILN, *LUMBER):
        room.box(polar(13.78, deg, BENCH + 0.035), (3.86, 1.16, 0.07), deg)
corridor(room, EXIT, LIFT)
ceiling(room)
basin(room)
front = entrance()

# --- What does not move: cabinets, boards for tools, drawings, the kiln ------------------------------------------
racks = Builder()
MOUTH, BOARD, SHEET = 0, 1, 2


def plain(centre, size, deg):
    was = len(racks.uv)
    racks.box(centre, size, deg)
    for i in range(was, len(racks.uv)):
        racks.uv[i] = [(-1, 0)] * len(racks.uv[i])


def upright(kind, r, deg, x0, x1, z0, z1, number=0):
    """A flat picture on the wall. Its shader gets metres from the lower left corner, and which one it is."""
    t, o = polar(1, deg + 90), polar(r, deg)
    up = lambda x, z: o + t * x + Vector((0, 0, z))
    k = kind * 8
    sheet(racks, [(k, number * 4), (k + x1 - x0, number * 4), (k + x1 - x0, number * 4 + z1 - z0), (k, number * 4 + z1 - z0)],
          up(x0, z0), up(x1, z0), up(x1, z1), up(x0, z1))


boxes = []
SMALL, LARGE, CRATE, IRON, WOODEN, RED, PALE_, PLANK, CLOTH, STAND = range(10)


def hang(kind, deg, r, x, z, w, h, d=0.03, to=boxes):
    at = polar(r, deg) + polar(1, deg + 90) * x
    to.append((at.x, at.y, z, w, h, d, deg, kind))


drawers = []
for deg in BAYS:
    if deg in (EXIT, KILN, *LUMBER):
        continue
    plain(polar(13.86, deg, 0.47), (3.62, 0.86, 0.80), deg)       # under the bench
    for i in range(5):
        for j in range(3):
            hang(LARGE, deg, 13.40, (i - 2) * 0.715, 0.12 + j * 0.255, 0.685, 0.235, 0.05, drawers)
    if deg in DRAWERS:
        plain(polar(14.62, deg, 2.02), (3.72, 0.60, 2.02), deg)
        for i in range(13):
            for j in range(8):
                hang(SMALL, deg, 14.30, (i - 6) * 0.279, 1.05 + j * 0.245, 0.265, 0.232, 0.04, drawers)
    elif deg in TOOLS:
        upright(BOARD, 14.62, deg, -1.85, 1.85, 1.05, 3.02)
    else:
        upright(BOARD, 14.62, deg, -1.85, 1.85, 1.05, 3.02)
        for n, (x, z, w, h) in enumerate(((-1.62, 1.30, 1.15, 0.82), (-0.36, 1.18, 0.72, 1.02), (0.50, 1.36, 1.18, 0.80), (-1.50, 2.20, 0.60, 0.72), (-0.70, 2.26, 1.00, 0.68), (0.56, 2.24, 0.84, 0.62))):
            upright(SHEET, 14.60, deg, x, x + w, z, z + h, n)


def tool(kind, deg, x, z):
    """Things on a nail, `z` is where they end. Returns how wide it is."""
    r = 14.56
    if kind == "hammer":
        hang(WOODEN, deg, r, x, z, 0.03, 0.27), hang(IRON, deg, r - 0.01, x, z + 0.25, 0.13, 0.04, 0.04)
        return 0.17
    if kind == "wrench":
        hang(PALE_, deg, r, x, z, 0.03, 0.20), hang(PALE_, deg, r, x, z + 0.18, 0.06, 0.05), hang(PALE_, deg, r, x, z - 0.03, 0.05, 0.04)
        return 0.09
    if kind == "saw":
        hang(PALE_, deg, r, x + 0.06, z + 0.06, 0.46, 0.09, 0.02), hang(WOODEN, deg, r - 0.01, x - 0.22, z + 0.02, 0.13, 0.15)
        return 0.62
    if kind == "drivers":
        for k in range(6):
            hang(IRON, deg, r, x + (k - 2.5) * 0.055, z, 0.01, 0.10 + 0.01 * k), hang(RED if k % 2 else WOODEN, deg, r - 0.01, x + (k - 2.5) * 0.055, z + 0.10 + 0.01 * k, 0.03, 0.10)
        return 0.38
    if kind == "clamp":
        hang(IRON, deg, r, x, z, 0.03, 0.52), hang(IRON, deg, r - 0.02, x + 0.07, z + 0.48, 0.17, 0.04, 0.05), hang(RED, deg, r - 0.02, x + 0.07, z + 0.12, 0.17, 0.05, 0.05)
        return 0.24
    if kind == "square":
        hang(PALE_, deg, r, x - 0.10, z, 0.03, 0.30, 0.02), hang(PALE_, deg, r, x, z + 0.28, 0.23, 0.03, 0.02)
        return 0.28
    if kind == "level":
        hang(RED, deg, r, x, z, 0.52, 0.06, 0.03), hang(PALE_, deg, r - 0.01, x, z + 0.02, 0.06, 0.02)
        return 0.58
    if kind == "coil":
        hang(IRON, deg, r, x, z, 0.26, 0.26, 0.05), hang(WOODEN, deg, r - 0.02, x, z + 0.10, 0.06, 0.06, 0.05)
        return 0.32
    hang(CLOTH, deg, r, x, z, 0.30, 0.46, 0.04)       # an apron
    return 0.36


ROWS = {
    36: (("saw", "hammer", "hammer", "clamp", "clamp", "square", "wrench", "wrench", "wrench", "wrench", "coil"), ("drivers", "level", "hammer", "square", "saw", "drivers", "wrench", "wrench", "wrench")),
    -18: (("level", "wrench", "wrench", "wrench", "clamp", "clamp", "clamp", "saw", "coil", "hammer"), ("saw", "drivers", "drivers", "square", "hammer", "hammer", "coil", "wrench")),
    -90: (("clamp", "clamp", "saw", "saw", "hammer", "apron", "square"), ("drivers", "wrench", "wrench", "level", "coil", "coil")),
    90: (("apron", "saw", "clamp", "clamp", "clamp", "wrench", "hammer", "coil"), ("level", "drivers", "square", "square", "hammer", "saw")),
}
for deg, rows in ROWS.items():
    for row, (names, z) in enumerate(zip(rows, (2.18, 1.42))):
        x = -1.66
        for name in names:
            wide = {"hammer": 0.17, "wrench": 0.09, "saw": 0.62, "drivers": 0.38, "clamp": 0.24, "square": 0.28, "level": 0.58, "coil": 0.32, "apron": 0.36}[name]
            tool(name, deg, x + wide / 2, z + rng.uniform(-0.03, 0.05))
            x += wide + 0.06
for deg in BAYS:                                      # crates and boxes on the long shelf, some of them stacked
    if deg == EXIT:
        continue
    x = -2.0
    while x < 1.75:
        w, h = rng.choice((0.28, 0.36, 0.45, 0.58)), rng.choice((0.20, 0.26, 0.34))
        if rng.random() < 0.78:
            kind = rng.choice((CRATE, CRATE, CRATE, PLANK, CLOTH, IRON))
            hang(kind, deg, 14.18 + rng.uniform(0, 0.08), x + w / 2, SHELF + 0.05, w, h, 0.40)
            if rng.random() < 0.32:
                hang(CRATE, deg, 14.22 + rng.uniform(0, 0.08), x + w / 2 + rng.uniform(-0.03, 0.03), SHELF + 0.05 + h, w * 0.84, rng.choice((0.18, 0.24)), 0.34)
        x += w + rng.uniform(0.03, 0.12)
for deg in LUMBER:                                    # planks that stand against the wall
    for i in range(17):
        w = rng.choice((0.12, 0.16, 0.20, 0.24))
        hang(PLANK, deg, 14.30 + rng.uniform(0, 0.36), -1.75 + i * 0.215 + rng.uniform(-0.02, 0.02), 0.0, w, rng.uniform(1.7, 2.5), 0.04)
rng.shuffle(drawers)                                  # their turn comes in no order that one could see
stands = [(*polar(PLINTH_R - PLINTH / 2, deg).xy, 0.0, PLINTH, PLINTH_H, PLINTH, deg, STAND + i) for i, deg in enumerate(PLINTHS)]

# The kiln: a block of brick in a steel frame, and a mouth with fire in it.
K = 13.05
upright(MOUTH, K, KILN, -1.15, 1.15, 0, 2.45)
f = frame(polar(0, 0), KILN)
for s in (-1, 1):
    side = [f(1.15 * s, K, 0), f(1.15 * s, 14.9, 0), f(1.15 * s, 14.9, 2.45), f(1.15 * s, K, 2.45)]
    racks.face(side if s > 0 else side[::-1], [(-1, 1)] * 4)
racks.face([f(-1.15, K, 2.45), f(1.15, K, 2.45), f(1.15, 14.9, 2.45), f(-1.15, 14.9, 2.45)], [(-1, 1)] * 4)
for x in (-1.13, 1.13):
    plain(f(x, K - 0.02, 1.225), (0.10, 0.10, 2.45), KILN)
plain(f(0, K - 0.02, 2.42), (2.36, 0.10, 0.10), KILN)
plain(f(0, K - 0.14, 0.40), (1.30, 0.30, 0.06), KILN)             # a ledge before the mouth
plain(f(0, 13.75, 2.68), (1.10, 0.90, 0.46), KILN)                # the hood

# --- Thin things ----------------------------------------------------------------------------------------
metal = Builder()
metal.tube([f(0, 13.75, 2.8), f(0, 13.75, 6.6), f(0, 13.2, 8.6), f(0, 11.5, 10.4), f(0, 10.2, 11.95)], 0.20, 9)
for z in (3.9, 5.4):
    metal.tube([f(-0.26, 13.75, z), f(0.26, 13.75, z)], 0.23, 9)
for deg in RIBS:                                      # bolts through both planks of a rib
    for (a, za), (b, zb) in ((INNER[2], OUTER[2]), (INNER[4], OUTER[4])):
        c = polar((a + b) / 2, deg, (za + zb) / 2)
        metal.tube([c - polar(0.29, deg + 90), c + polar(0.29, deg + 90)], 0.05, 5)
for a, b in ((-117, 45), (63, 117)):                  # the rail that carries the lamps for the plinths
    metal.tube([polar(12.9, a + (b - a) * i / 12, 7.15) for i in range(13)], 0.03, 4)
for a in (-99, -63, -27, 9, 81):                      # and cables that hang from it
    metal.tube([polar(12.9, a, 7.15), polar(13.3, a + 1, 6.1), polar(14.2, a + 3, 5.3)], 0.016, 4)

# A glider, or what will be one: ribs and spars that wait for their skin.
AT = polar(7.7, -46, 8.75)
yaw, bank, nose = math.radians(-24), math.radians(13), math.radians(5)
turned = Matrix.Rotation(yaw, 3, "Z") @ Matrix.Rotation(bank, 3, "Y") @ Matrix.Rotation(nose, 3, "X")
g = lambda x, y, z: AT + turned @ Vector((x, y, z))
SPAN = 3.5
chord = lambda x: 0.92 * math.sqrt(max(0.10, 1 - (abs(x) / SPAN) ** 2 * 0.86))
rise = lambda x: abs(x) * 0.09
for i in range(-9, 10):
    x = i / 9 * SPAN
    c = chord(x)
    metal.tube([g(x, 0.30 * c, rise(x)), g(x, 0.12 * c, rise(x) + 0.09 * c), g(x, -0.20 * c, rise(x) + 0.085 * c), g(x, -0.70 * c, rise(x)), g(x, 0.30 * c, rise(x))], 0.013, 4)
for part, lift in ((0.30, 0), (0.0, 0.10), (-0.70, 0)):
    metal.tube([g(x / 6 * SPAN, part * chord(x / 6 * SPAN), rise(x / 6 * SPAN) + lift * chord(x / 6 * SPAN)) for x in range(-6, 7)], 0.02, 4)
hull = [(1.55, 0.03), (1.2, 0.17), (0.5, 0.25), (-0.4, 0.22), (-1.4, 0.13), (-2.5, 0.05)]
for k in range(6):
    a = math.pi * 2 * k / 6
    metal.tube([g(math.cos(a) * r * 0.8, y, math.sin(a) * r - 0.16) for y, r in hull], 0.014, 4)
for y, r in hull[1:-1]:
    metal.tube([g(math.cos(a) * r * 0.8, y, math.sin(a) * r - 0.16) for a in (math.pi * 2 * k / 6 for k in range(7))], 0.013, 4)
metal.tube([g(-0.85, -2.45, -0.10), g(-0.70, -2.10, -0.10), g(0.70, -2.10, -0.10), g(0.85, -2.45, -0.10), g(-0.85, -2.45, -0.10)], 0.014, 4)
metal.tube([g(0, -2.05, -0.12), g(0, -2.42, 0.62), g(0, -2.62, 0.60), g(0, -2.52, -0.12)], 0.014, 4)
for x, y in ((-1.7, 0.1), (1.7, 0.1), (0, -1.9)):
    p = g(x, y, rise(x) if y > 0 else -0.05)
    metal.tube([p, Vector((p.x * 1.02, p.y * 1.02, 11.9))], 0.008, 3)

# --- What people left here ----------------------------------------------------------------------------------
props = Props()
OAK, CARD, BRASS = (0.30, 0.19, 0.10, 0), (0.36, 0.26, 0.16, 0), (0.46, 0.32, 0.12, 0)


def on_bench(deg):
    return frame(polar(13.72, deg, BENCH + 0.07), deg)


for deg, x in ((36, -1.35), (0, 1.5), (-18, 1.2), (-54, -1.3), (72, 0.9), (-72, -0.4)):
    desk_lamp(props, on_bench(deg), x, 0.18, 0, deg)
to = on_bench(36)                                     # somebody works here, between a machine and a screen
put(props, BLACK, to, 0.55, 0.20, 0.33, (0.72, 0.035, 0.42), 36)
put(props, SCREEN, to, 0.55, 0.178, 0.33, (0.68, 0.004, 0.38), 36)
put(props, STEEL, to, 0.55, 0.22, 0.07, (0.22, 0.16, 0.14), 36)
put(props, BLACK, to, 0.50, -0.20, 0.012, (0.44, 0.15, 0.02), 38)
put(props, PAPER, to, -0.25, -0.18, 0.008, (0.42, 0.30, 0.012), 24)
put(props, PALE, to, 1.18, -0.10, 0.05, (0.08, 0.08, 0.10), 36)
props.paint = STEEL                                   # a printer: a frame with a half finished thing on its bed
for x in (-0.22, 0.22):
    for y in (-0.22, 0.22):
        props.tube([to(-0.75 + x, y, 0), to(-0.75 + x, y, 0.56)], 0.014, 4)
for z in (0.03, 0.56):
    put(props, STEEL, to, -0.75, 0, z, (0.48, 0.48, 0.025), 36)
put(props, STEEL, to, -0.75, 0, 0.36, (0.46, 0.03, 0.03), 36)
put(props, (0.50, 0.12, 0.04, 0), to, -0.70, 0, 0.33, (0.06, 0.07, 0.07), 36)
for k in range(5):
    put(props, PALE, to, -0.75, 0, 0.06 + k * 0.045, (0.20 - k * 0.022, 0.20 - k * 0.022, 0.04), 36 + k * 9)
to = on_bench(0)                                      # a jointed figure for drawing, beside a vice
at = lambda x, y, z: to(-0.55 + x, y, z)
props.paint = OAK
for a, b, r in (((0, 0, 0.03), (0, 0, 0.16), 0.008), ((0, 0, 0.36), (0, 0, 0.52), 0.045), ((0, 0, 0.28), (0, 0, 0.35), 0.038), ((0, 0, 0.56), (0, 0, 0.64), 0.032),
                ((-0.03, 0, 0.29), (-0.07, -0.05, 0.16), 0.018), ((-0.07, -0.05, 0.16), (-0.06, 0.02, 0.03), 0.014), ((0.03, 0, 0.29), (0.08, 0.05, 0.16), 0.018), ((0.08, 0.05, 0.16), (0.09, 0.11, 0.04), 0.014),
                ((-0.05, 0, 0.50), (-0.14, -0.04, 0.42), 0.014), ((-0.14, -0.04, 0.42), (-0.17, -0.13, 0.50), 0.011), ((0.05, 0, 0.50), (0.12, 0.05, 0.40), 0.014), ((0.12, 0.05, 0.40), (0.14, -0.04, 0.31), 0.011)):
    props.tube([at(*a), at(*b)], r, 6)
put(props, OAK, to, -0.55, 0, 0.012, (0.20, 0.20, 0.024), 0)
put(props, STEEL, to, 0.75, -0.42, 0.06, (0.16, 0.28, 0.12), 0)
put(props, STEEL, to, 0.75, -0.54, 0.13, (0.20, 0.05, 0.08), 0)
put(props, STEEL, to, 0.75, -0.44, 0.13, (0.20, 0.05, 0.08), 0)
put(props, PALE, to, 0.75, -0.62, 0.06, (0.24, 0.02, 0.02), 0)
for deg, items in ((-18, ((-1.2, 0.34, 0.24, CARD, 8), (-0.8, 0.22, 0.13, OAK, -14), (0.35, 0.50, 0.05, PAPER, 5), (0.42, 0.30, 0.09, OAK, 22))),
                   (-36, ((-1.0, 0.30, 0.20, CARD, 4), (0.2, 0.46, 0.04, PAPER, -9), (1.1, 0.26, 0.30, OAK, 12))),
                   (72, ((-1.1, 0.40, 0.22, OAK, -6), (-0.4, 0.26, 0.16, CARD, 15))), (-90, ((-0.6, 0.44, 0.26, CARD, 3), (0.7, 0.30, 0.12, OAK, 30)))):
    to = on_bench(deg)
    for x, w, h, paint, turn in items:
        put(props, paint, to, x, -0.05, h / 2, (w, w * 0.7, h), deg + turn)


def stool(deg, r, turn, apron=False):
    to = frame(polar(r, deg), turn)
    put(props, OAK, to, 0, 0, 0.66, (0.36, 0.36, 0.05), turn)
    props.paint = STEEL
    for x in (-1, 1):
        for y in (-1, 1):
            props.tube([to(0.13 * x, 0.13 * y, 0.64), to(0.20 * x, 0.20 * y, 0)], 0.014, 4)
    put(props, STEEL, to, 0, 0.17, 0.24, (0.34, 0.02, 0.02), turn)
    put(props, STEEL, to, 0, -0.17, 0.24, (0.34, 0.02, 0.02), turn)
    if apron:
        put(props, COAT, to, 0, 0, 0.695, (0.40, 0.42, 0.025), turn + 8)
        put(props, COAT, to, 0.02, -0.22, 0.50, (0.38, 0.03, 0.42), turn + 8)


stool(34, 12.45, 20, apron=True)
stool(-3, 12.4, -30)
stool(-56, 12.3, 60)
# A bin with rolled drawings, a sack of clay before the kiln, a coil of rope.
f2 = frame(polar(12.6, -44), -44)
put(props, CARD, f2, 0, 0, 0.26, (0.36, 0.36, 0.52), -30)
props.paint = PAPER
for k in range(5):
    props.tube([f2(-0.10 + 0.05 * k, 0.05 * (k % 2), 0.35), f2(-0.20 + 0.10 * k, 0.10 * (k % 3) - 0.08, 0.95 + 0.06 * (k % 3))], 0.03, 5)
f3 = frame(polar(11.9, 25.5), 25.5)
for z, turn in ((0.10, 12), (0.28, -8), (0.45, 20)):
    put(props, (0.40, 0.36, 0.30, 0), f3, 0, 0, z, (0.62, 0.40, 0.17), 25 + turn)
put(props, STEEL, frame(polar(12.0, 9.8), 9.8), 0, 0, 0.55, (0.04, 0.04, 1.10), 0)          # tongs on a stand
put(props, STEEL, frame(polar(12.0, 9.8), 9.8), 0, 0, 0.03, (0.34, 0.34, 0.04), 20)
for x in (-0.08, 0, 0.09):
    put(props, BLACK, frame(polar(12.0, 9.8), 9.8), x, -0.05, 0.62, (0.02, 0.02, 0.92), 10)
for deg in PLINTHS:                                   # a lamp on the rail for each plinth, whether one stands there yet or not
    if abs(deg - EXIT) < 9:
        continue
    to = frame(polar(12.86, deg, 7.0), deg)
    put(props, BLACK, to, 0, 0, 0, (0.16, 0.30, 0.16), deg)
    put(props, BULB, to, 0, -0.155, -0.02, (0.11, 0.012, 0.11), deg)

portal_lights(props, EXIT, 3, LIFT + 0.24)
gate(props, (0.22, 0.14, 0.08, 0), (0.30, 0.20, 0.12, 0))

objects = {
    "room": face_in(room.make("room", CONCRETE), tops=(BENCH + 0.07, SHELF + 0.05)),
    "front": face_in(front.make("front", CONCRETE)),
    "rig": projector().make("rig", DARK),
    "floor": ground().make("floor", WET),
    "racks": racks.make("racks", DARK, recalc=False, weld=False),
    "metal": metal.make("metal", DARK),
    "props": props.make("props", DARK, recalc=False, weld=False),
}
# Drawers first, because their turn comes. A plinth is only there once a project needs it, so it throws no shadow.
write_boxes(drawers + boxes + stands, (0.20, 0.15, 0.10), ghosts=range(STAND, STAND + len(PLINTHS)))
print("DRAWERS", len(drawers))
save(objects, props, "workshop", place="workshop")
