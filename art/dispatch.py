"""Builds the dispatch room: a model of a city around the basin, slot boards on the wall behind it, and the
gallery of those who send people out. The place of the dashcam system.

Run: blender -b --factory-startup --python-exit-code 1 -P art/dispatch.py -- <out folder>
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

PIERS = range(-117, 118, STEP)
EXIT, LIFT = 54, 3.4                   # the way on, clear of the system as the camera sees it
GALLERY, EDGE = 2.30, 12.75            # its height, and where it begins
# The streets, the same as in src/hall/city.ts: they run this many degrees off the walls of the hall, and
# the blocks between them are this long and wide. Metres.
TURN, LONG, WIDE = 12, 1.25, 0.90
NEAR, FAR, LOW, RISE = 7.6, 12.45, 0.35, 0.22    # the table with the city, and how it climbs to the back
CITY = 112                             # degrees to both sides
AVENUE = 1.55                          # half the width of the way through it
SHOPS = 72
rng = random.Random(5)


def ground_at(r):
    return LOW + (r - NEAR) * RISE


# --- Structure -----------------------------------------------------------------------------------
room = Builder()
flat_wall(room, BAYS, skip=(EXIT,))
for deg in PIERS:                                     # pairs of slender piers that lean in at the top
    for s in (-0.36, 0.36):
        shift = polar(1, deg + 90) * s
        side = polar(1, deg + 90) * 0.13
        profile = [(14.25, GALLERY), (15.2, GALLERY), (15.2, H), (11.0, H), (11.0, 11.5), (13.5, 10.3), (14.25, 9.0)]
        room.prism([polar(r, deg, z) + shift - side for r, z in profile], [polar(r, deg, z) + shift + side for r, z in profile])
    if (deg - 9) % 36 == 0:
        beam_to_oculus(room, 11.2, deg)
GAP = 8.4                                             # degrees to each side of the way on
for a, b in ((-126, EXIT - GAP), (EXIT + GAP, 126)):
    room.arc(EDGE, 15.3, 0, GALLERY, a, b, 6)
    room.arc(EDGE - 0.16, EDGE + 0.12, GALLERY - 0.24, GALLERY + 0.10, a, b, 6)
room.arc(13.9, 15.3, 10.72, 11.05, -126, 126, 9)      # cornice
corridor(room, EXIT, LIFT)
ceiling(room)
basin(room)
front = entrance()

# --- The table, and the boards. The numbers of a face tell its shader what is on it ---------------------
racks = Builder()
PLAIN, STREETS = [(-1, 0)] * 4, [(-2, 0)] * 4


def cut(a, b):
    """Directions from a to b, a few degrees apart."""
    n = max(1, math.ceil((b - a) / 4))
    return [a + (b - a) * i / n for i in range(n + 1)]


def avenue_at(r):
    return math.degrees(math.asin(AVENUE / r))


RADII = [NEAR, 8.6, 9.6, 10.6, 11.5, FAR]
for side in (-1, 1):
    # Its edge along the avenue is straight, so each ring begins at another angle.
    ends = [((-CITY, EXIT - avenue_at(r)) if side < 0 else (EXIT + avenue_at(r), CITY)) for r in RADII]
    n = len(cut(*ends[0])) - 1
    ring = [[e[0] + (e[1] - e[0]) * i / n for i in range(n + 1)] for e in ends]
    top = [[polar(r, a, ground_at(r)) for a in row] for r, row in zip(RADII, ring)]
    foot = lambda p: Vector((p.x, p.y, 0))
    for j in range(len(RADII) - 1):
        for i in range(n):
            sheet(racks, STREETS, top[j][i], top[j][i + 1], top[j + 1][i + 1], top[j + 1][i])
        for i, flip in ((0, True), (n, False)):       # the cut ends
            q = [foot(top[j][i]), foot(top[j + 1][i]), top[j + 1][i], top[j][i]]
            sheet(racks, PLAIN, *(q[::-1] if flip else q))
    for i in range(n):                                # the side toward the water
        sheet(racks, PLAIN, foot(top[0][i]), foot(top[0][i + 1]), top[0][i + 1], top[0][i])
        sheet(racks, PLAIN, foot(top[-1][i + 1]), foot(top[-1][i]), top[-1][i], top[-1][i + 1])

BOARD = (3.90, 7.20)                                  # lower and upper edge
for deg in BAYS:
    if deg == EXIT:
        continue
    t, out = polar(1, deg + 90), polar(1, deg)
    low, high = Vector((0, 0, BOARD[0])), Vector((0, 0, BOARD[1]))
    racks_from = len(racks.uv)
    c = out * 14.72
    ring = [c - t * 1.62, c + t * 1.62, c + out * 0.16 + t * 1.62, c + out * 0.16 - t * 1.62]
    racks.prism([p + Vector((0, 0, BOARD[0] - 0.08)) for p in ring], [p + Vector((0, 0, BOARD[1] + 0.08)) for p in ring])
    for i in range(racks_from, len(racks.uv)):
        racks.uv[i] = [(-1, 0)] * len(racks.uv[i])
    f = out * 14.70
    q = [f - t * 1.54 + low, f + t * 1.54 + low, f + t * 1.54 + high, f - t * 1.54 + high]
    sheet(racks, [(0, 0), (16, 0), (16, 11), (0, 11)], *q)

# --- The city ------------------------------------------------------------------------------------------
cos, sin = math.cos(math.radians(TURN)), math.sin(math.radians(TURN))
RIVER = 0.42                                          # half its width


def river(v):
    """Where it runs, along the streets that lead to the back."""
    return -3.2 + 1.25 * math.sin(v * 0.62 + 0.4)


def in_city(p, margin):
    """Whether something this wide stands on the table."""
    r, deg = p.length, math.degrees(math.atan2(p.x, p.y))
    out = polar(1, EXIT)
    along, off = p.dot(out.xy), abs(p.x * out.y - p.y * out.x)
    return NEAR + margin < r < FAR - margin and abs(deg) < CITY - math.degrees(margin / r) and not (along > 0 and off < AVENUE + margin)


towers, shops, trees = [], [], []
HOUSE, SHOP, TREE = 0, 1, 2
# Tall houses stand where nothing of the system is in front of them.
DOWNTOWN, HARBOUR = polar(10.6, 84).xy, polar(10.8, -14).xy
PARK = polar(10.3, -56).xy
STREET, MAIN = 0.10, 0.17                             # half their width
for i in range(-12, 13):
    for j in range(-16, 17):
        # One block. Every fourth street is a main one.
        u0, u1 = i * LONG + (MAIN if i % 4 == 0 else STREET), (i + 1) * LONG - (MAIN if (i + 1) % 4 == 0 else STREET)
        v0, v1 = j * WIDE + (MAIN if j % 4 == 0 else STREET), (j + 1) * WIDE - (MAIN if (j + 1) % 4 == 0 else STREET)
        u0, u1, v0, v1 = u0 + 0.03, u1 - 0.03, v0 + 0.03, v1 - 0.03
        middle = Vector(((u0 + u1) / 2 * cos - (v0 + v1) / 2 * sin, (u0 + u1) / 2 * sin + (v0 + v1) / 2 * cos))
        if not in_city(middle, 0):
            continue
        park = (middle - PARK).length < 1.15
        x = u0
        while x < u1 - 0.12:
            w = min(rng.uniform(0.13, 0.33), u1 - x)
            if u1 - x - w < 0.11:
                w = u1 - x
            rows = 1 if rng.random() < 0.25 else 2
            for k in range(rows):
                y0, y1 = v0 + (v1 - v0) * k / rows, v0 + (v1 - v0) * (k + 1) / rows
                u, v = x + w / 2, (y0 + y1) / 2
                p = Vector((u * cos - v * sin, u * sin + v * cos))
                if not in_city(p, 0.24) or abs(u - river(v)) < RIVER + w / 2:
                    continue
                if park:
                    for _ in range(3):
                        s = rng.uniform(0.07, 0.13)
                        trees.append((p + Vector((rng.uniform(-.12, .12), rng.uniform(-.12, .12))), s, s * rng.uniform(0.9, 1.4), s, TURN, TREE))
                    continue
                if rng.random() < 0.07:                # a yard
                    continue
                far = (p - DOWNTOWN).length
                h = 0.10 + 0.16 * rng.random() + 1.05 * math.exp(-(far / 1.5) ** 2) * rng.uniform(0.35, 1.0) + 0.75 * math.exp(-((p - HARBOUR).length / 1.2) ** 2) * rng.random()
                towers.append((p, w - rng.uniform(0.015, 0.05), h, (y1 - y0) - rng.uniform(0.015, 0.05), TURN, HOUSE))
            x += w

# Partner shops: low houses all over the city, whose roofs say whether they have time.
low = [t for t in towers if t[2] < 0.30 and min(t[1], t[3]) > 0.17]
rng.shuffle(low)
for t in low:
    if len(shops) < SHOPS and all((t[0] - s[0]).length > 0.75 for s in shops):
        shops.append(t)
taken = {id(t) for t in shops}
towers = [t for t in towers if id(t) not in taken]
shops = sorted(((p, w, 0.15, d, a, SHOP) for p, w, _, d, a, _ in shops), key=lambda s: rng.random())

boxes = []
for p, w, h, d, turn, kind in shops + towers + trees:
    # Its front is the side that looks to the middle.
    deg = math.degrees(math.atan2(p.x, p.y))
    # Streets are turned against the clock, directions are counted with it.
    back = min((-turn + 90 * k for k in range(4)), key=lambda a: -polar(1, a).dot(polar(1, deg)))
    if round((back + turn) / 90) % 2:
        w, d = d, w
    at = p - polar(1, back).xy * d / 2
    z = ground_at(p.length - 0.2) - 0.05
    boxes.append((at.x, at.y, z, w, h + 0.05, d, back, kind))

# --- Rails: thin, so they get light per vertex --------------------------------------------------------------
metal = Builder()
STAIR = (126, 116)
for a, b in ((-125, EXIT - GAP), (EXIT + GAP, STAIR[1] - 1)):
    at = [a + (b - a) * i / round((b - a) / 5) for i in range(round((b - a) / 5) + 1)]
    for dz, r in ((1.05, 0.028), (0.72, 0.013), (0.40, 0.013)):
        metal.tube([polar(EDGE + 0.04, d, GALLERY + dz) for d in at], r, 4)
    for d in at:
        metal.tube([polar(EDGE + 0.04, d, GALLERY), polar(EDGE + 0.04, d, GALLERY + 1.05)], 0.016, 4)
    for d in (a, b):
        if abs(d - EXIT) < GAP + 1:                    # it ends at the wall
            for dz, r in ((1.05, 0.028), (0.72, 0.013), (0.40, 0.013)):
                metal.tube([polar(EDGE + 0.04, d, GALLERY + dz), polar(14.9, d, GALLERY + dz)], r, 4)
# A rod to push markers across the city, as in the plotting rooms of old. It leans on the gallery.
metal.tube([polar(12.05, -27, ground_at(12.05) + 0.02), polar(12.70, -25.5, GALLERY + 0.42)], 0.016, 5)
metal.tube([polar(12.05, -28.2, ground_at(12.05) + 0.03), polar(12.05, -25.8, ground_at(12.05) + 0.03)], 0.022, 4)

# --- What people left here --------------------------------------------------------------------------
props = Props()
stairs(props, metal, 12.25, *STAIR, 0, GALLERY, 9)
CLOTH, MUG = (0.10, 0.14, 0.20, 0), (0.55, 0.20, 0.08, 0)
for n, deg in enumerate(BAYS):
    if deg == EXIT:
        continue
    to = frame(polar(13.95, deg, GALLERY), deg)
    put(props, (0.12, 0.125, 0.135, 0), to, 0, 0, 0.72, (2.5, 0.72, 0.05), deg)
    for x in (-1.15, 0, 1.15):
        put(props, STEEL, to, x, 0.10, 0.35, (0.05, 0.50, 0.70), deg)
    for x in ((-0.62, 0.62) if n % 3 else (-0.82, 0, 0.82)):  # screens look at whoever sits there
        on = rng.random() < 0.8
        put(props, BLACK, to, x, 0.17, 1.06, (0.66, 0.04, 0.42), deg + rng.uniform(-6, 6))
        put(props, (0.20, 0.42, 0.72, 0.30) if on else BLACK, to, x, 0.142, 1.06, (0.60, 0.012, 0.36), deg)
        put(props, STEEL, to, x, 0.20, 0.80, (0.06, 0.05, 0.14), deg)
        put(props, BLACK, to, x, -0.14, 0.755, (0.40, 0.14, 0.02), deg + rng.uniform(-4, 4))
    if rng.random() < 0.7:
        put(props, MUG, to, rng.uniform(-0.35, 0.35), -0.08, 0.79, (0.075, 0.075, 0.09), deg)
    if rng.random() < 0.7:
        put(props, PAPER, to, rng.choice((-1.05, 1.05)), -0.10, 0.752, (0.21, 0.29, 0.012), deg + rng.uniform(-15, 15))
    for x in (-0.62, 0.62):
        if rng.random() < 0.75:
            chair(props, to(x + rng.uniform(-0.12, 0.12), -0.62 - rng.random() * 0.12, 0), deg + 180 + rng.uniform(-30, 30), coat=(deg, x) in ((0, 0.62), (-54, -0.62)))
for deg, x in ((-36, 0.55), (18, -0.55), (72, 0.5)):
    desk_lamp(props, frame(polar(13.95, deg, GALLERY), deg), x, 0.0, 0.745, deg)

# Markers that somebody has set aside on the rim of the table, and the case they belong in.
for i in range(5):
    at = polar(12.22, -31 - i * 0.9, ground_at(12.22) + 0.03)
    put(props, ((0.55, 0.16, 0.05, 0), (0.12, 0.30, 0.42, 0))[i % 2], frame(at, -31), 0, 0, 0.02, (0.09, 0.09, 0.05), -31 + i * 13)
to = frame(polar(11.4, 122), 122)
put(props, WOOD, to, 0, 0, 0.26, (0.80, 0.42, 0.52), 126)
put(props, CLOTH, to, 0, -0.02, 0.56, (0.50, 0.34, 0.09), 118)

portal_lights(props, EXIT, 3, LIFT + 0.24)
gate(props, (0.10, 0.12, 0.15, 0), (0.15, 0.18, 0.22, 0))

objects = {
    "room": room.make("room", CONCRETE),
    "front": front.make("front", CONCRETE),
    "rig": projector().make("rig", DARK),
    "floor": ground().make("floor", WET),
    "racks": racks.make("racks", DARK, recalc=False, weld=False),
    "metal": metal.make("metal", DARK),
    "props": props.make("props", DARK, recalc=False, weld=False),
}
write_boxes(boxes, (0.16, 0.165, 0.17))
print("CITY", len(shops), "shops", len(towers), "houses", len(trees), "trees")
save(objects, props, "dispatch", place="dispatch")
