"""Builds what lies over the hall: its roof as a terrace on a mountainside, the mast, and the slope around it.

It stands on the hall itself, in the same metres: whoever goes through the oculus is in the other one. What
is farther away than the slope, the valley and the mountains, is drawn by the sky, see src/hall/outside.ts.

Run: blender -b --factory-startup --python-exit-code 1 -P art/surface.py -- <out folder>
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from mathutils import noise

# The same as in src/hall/outside.ts and art/lights.py.
T = 13.9                               # height of the terrace
EDGE = 12.4                            # its radius
POSTS = (-82, -47, 47, 82, 131, 229)   # lamps around it
MAST = (14.8, 40)
UP = lambda z: Vector((0, 0, z))
C = Vector((*OCULUS, 0))

room, floor, props = Builder(), Builder(), Props()


def pipe(points, radius, sides=4):
    props.paint = STEEL
    props.tube(points, radius, sides)


def smooth(x, a, b):
    t = min(1, max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def rough(x, y, size):
    return noise.noise(Vector((x / size, y / size, 3.7)))


def ground(x, y):
    """The slope: up behind the hall, down into the valley before it. +y is the valley."""
    r = math.hypot(x, y)
    out = max(0, r - EDGE)
    behind = T + 2.2 + out * 0.40 + rough(x, y, 9) * 1.5 * min(1, out / 5) + rough(x, y, 27) * 4 * min(1, out / 16)
    before = T - 2.8 - out * 0.60 + rough(x, y, 7) * 1.7 * min(1, out / 4) + rough(x, y, 24) * 4.5 * min(1, out / 16)
    return behind + (before - behind) * smooth(y / max(r, 1) * EDGE, -8.6, -3.4)


# --- The terrace: slabs from the rim of the oculus to the edge ------------------------------------------
N = 48
for i in range(N):
    a, b = 360 * i / N, 360 * (i + 1) / N
    rim = [C + polar(6.2, t, T) for t in (a, b)]
    mid = [(C + polar(6.2, t) + polar(EDGE, t)) / 2 + UP(T) for t in (a, b)]
    far = [polar(EDGE, t, T) for t in (a, b)]
    room.face([rim[1], rim[0], mid[0], mid[1]])
    room.face([mid[1], mid[0], far[0], far[1]])
    room.face([far[1], far[0], far[0] - UP(0.5), far[1] - UP(0.5)])
    # What it rests on, where the slope falls away.
    room.face([polar(EDGE - 0.5, b, T - 0.5), polar(EDGE - 0.5, a, T - 0.5), polar(EDGE - 0.5, a, T - 7), polar(EDGE - 0.5, b, T - 7)])
    room.face([far[1] - UP(0.5), far[0] - UP(0.5), polar(EDGE - 0.5, a, T - 0.5), polar(EDGE - 0.5, b, T - 0.5)])
    # The curb around the oculus, down to where the ceiling of the hall ends.
    inner, outer = [C + polar(OCULUS_R, t) for t in (a, b)], [C + polar(6.2, t) for t in (a, b)]
    room.face([inner[0] + UP(H + 1.55), inner[1] + UP(H + 1.55), inner[1] + UP(T + 0.5), inner[0] + UP(T + 0.5)])
    room.face([inner[0] + UP(T + 0.5), inner[1] + UP(T + 0.5), outer[1] + UP(T + 0.5), outer[0] + UP(T + 0.5)])
    room.face([outer[1] + UP(T), outer[0] + UP(T), outer[0] + UP(T + 0.5), outer[1] + UP(T + 0.5)])
# The steel across it is the ceiling of the hall. These sleeves around it are seen from above, before the hall is.
for k in (-3.3, -1.1, 1.1, 3.3):
    y = math.sqrt(OCULUS_R ** 2 - k * k)
    room.box((k, OCULUS.y, H + 0.905), (0.25, y * 2, 0.64))
for k in (-3, 0, 3):
    x = math.sqrt(OCULUS_R ** 2 - k * k)
    room.box((0, OCULUS.y + k, H + 0.905), (x * 2, 0.25, 0.64))

# The wall that holds the slope back, and the house over the stairs in it.
for i in range(27):
    a = 112 + i * 136 / 26 - 68 / 26
    p = polar(EDGE + 0.3, a)
    top = min(T + 2.6, max(T + 0.5, ground(*polar(EDGE + 1.6, a).xy) + 0.35))
    room.box((p.x, p.y, (T - 0.6 + top) / 2), (1.16, 0.55, top - T + 0.6), a)
house = frame(UP(T), 207)
room.box(house(0, 11.6, 1.45), (3.3, 2.4, 2.9), 207)
room.box(house(0, 11.5, 2.98), (3.9, 3.0, 0.22), 207)

# --- The slope -----------------------------------------------------------------------------------------
RINGS = (11.9, 13.4, 15.2, 17.6, 20.8, 25, 30.5, 37.5, 46, 56, 62)
S = 72
for r0, r1 in zip(RINGS, RINGS[1:]):
    for i in range(S):
        q = []
        for r, k in ((r0, i), (r1, i), (r1, i + 1), (r0, i + 1)):
            p = polar(r, 360 * k / S + (r > 13 and r < 61) * rough(k * 7.1, r * 3.3, 1.7) * 2.2)
            q.append(Vector((p.x, p.y, ground(p.x, p.y))))
        floor.face([q[2], q[1], q[0]])
        floor.face([q[3], q[2], q[0]])
random.seed(5)
for _ in range(34):                                    # rocks
    a, r = random.uniform(0, 360), random.uniform(16, 42)
    p, s = polar(r, a), random.uniform(0.35, 1.2)
    base = UP(ground(p.x, p.y) - s * 0.25)
    ring = [p + base + polar(s * random.uniform(0.7, 1.15), k * 60 + a) for k in range(6)]
    top = [q * 1 + (p + base - q) * random.uniform(0.35, 0.6) + UP(s * random.uniform(0.6, 1.0)) for q in ring]
    floor.prism(ring[::-1], top[::-1])

# --- Railing, mast, dish and what else stands on a roof --------------------------------------------------
line = lambda z, r=EDGE - 0.2, a=112: [polar(r, -a + 2 * a * i / 38, T + z) for i in range(39)]
for z, r in ((1.06, 0.028), (0.70, 0.013), (0.36, 0.013)):
    pipe(line(z), r, 4)
for p in line(0)[::2]:
    pipe([p, p + UP(1.06)], 0.02, 4)
foot = polar(*MAST)
z0, TALL = ground(foot.x, foot.y) - 0.3, 17.5
leg = lambda k, t: foot + polar(0.85 * (1 - t) + 0.16 * t, 40 + 120 * k) + UP(z0 + TALL * t)
for k in range(3):
    pipe([leg(k, 0), leg(k, 1)], 0.05, 4)
    for i in range(14):
        pipe([leg(k, i / 14), leg((k + 1) % 3, (i + 1) / 14)], 0.018, 3)
        pipe([leg(k, (i + 1) / 14), leg((k + 1) % 3, (i + 1) / 14)], 0.018, 3)
pipe([foot + UP(z0 + TALL), foot + UP(z0 + TALL + 3.2)], 0.03, 4)
to = frame(foot + UP(z0), MAST[1])
for z, side in ((13.2, 1), (14.6, -1), (15.9, 1)):     # antennas
    put(props, PALE, to, 0.42 * side, -0.1, z, (0.16, 0.10, 1.25), MAST[1])
for z in (TALL + 3.2, TALL * 0.55):                    # and the lights for pilots
    put(props, (1.0, 0.10, 0.04, 1.0), to, 0, 0.0, z, (0.16, 0.16, 0.16), MAST[1])
for k in range(4):                                     # it is held by ropes
    a = 40 + 90 * k + 45
    p = foot + polar(8, a)
    pipe([foot + UP(z0 + 12.5), Vector((p.x, p.y, ground(p.x, p.y)))], 0.012, 3)


def bowl(at, deg, tilt, r):
    """A dish: rings of an open paraboloid, looking up by `tilt` degrees."""
    out = polar(math.cos(math.radians(tilt)), deg) + UP(math.sin(math.radians(tilt)))
    side = polar(1, deg + 90)
    up = side.cross(out) * -1
    props.paint = (0.34, 0.345, 0.35, 0)
    ring = lambda t: [at + out * (0.36 * r * t * t) + (side * math.cos(k * math.pi / 8) + up * math.sin(k * math.pi / 8)) * r * t for k in range(16)]
    for a, b in ((0.05, 0.4), (0.4, 0.75), (0.75, 1)):
        p, q = ring(a), ring(b)
        for k in range(16):
            props.face([p[k], p[(k + 1) % 16], q[(k + 1) % 16], q[k]])
    pipe([at + side * r * 0.7 + out * 0.2, at + out * r * 0.85], 0.015, 3)
    pipe([at - side * r * 0.7 + out * 0.2, at + out * r * 0.85], 0.015, 3)


stand = polar(10.4, 66, T)
bowl(stand + UP(1.75), 52, 34, 1.25)
pipe([stand, stand + UP(1.7)], 0.07, 6)
props.paint = STEEL
props.box(stand + UP(0.06), (0.7, 0.7, 0.12), 66)
for r, a, w, z in ((9.4, -62, 0.42, 1.05), (10.3, -67, 0.30, 0.75), (10.5, -57, 0.30, 1.35)):   # vents
    at = polar(r, a, T)
    pipe([at, at + UP(z)], w / 2, 8)
    props.paint = STEEL
    props.box(at + UP(z + 0.06), (w * 1.5, w * 1.5, 0.09), a)
cool = frame(UP(T), 97)                                # what cools the hall
for x in (-1.25, 1.25):
    put(props, (0.20, 0.205, 0.21, 0), cool, x, 10.7, 0.72, (2.1, 1.15, 1.2), 97)
    for k in range(5):
        put(props, BLACK, cool, x, 10.10, 0.34 + k * 0.19, (1.8, 0.05, 0.09), 97)
put(props, STEEL, cool, 0, 9.55, 0.05, (4.6, 0.30, 0.08), 97)
door = lambda *a: put(props, *a, 207)
door((0.13, 0.16, 0.17, 0), house, 0.3, 10.37, 1.06, (1.05, 0.06, 2.1))
door(BULB, house, 0.3, 10.30, 2.42, (0.7, 0.10, 0.07))
door(SCREEN, house, -0.62, 10.36, 1.35, (0.16, 0.05, 0.22))

# Somebody sits out here at times.
seat = polar(10.7, 17, T)
chair(props, seat, 192, coat=True)
beside = frame(polar(10.75, 21.5, T), 17)
put(props, WOOD, beside, 0, 0, 0.20, (0.42, 0.34, 0.40), 17)
put(props, PALE, beside, 0.06, 0.02, 0.50, (0.08, 0.08, 0.20), 17)
put(props, COAT, beside, -0.11, -0.04, 0.44, (0.08, 0.08, 0.08), 17)

# --- Lamps -----------------------------------------------------------------------------------------------
SODIUM = (1.0, 0.60, 0.22, 1.0)
for a in POSTS:
    r = EDGE - 0.45
    foot = polar(r, a, T)
    pipe([foot, foot + UP(3.25), polar(r - 0.25, a, T + 3.45), polar(r - 1.0, a, T + 3.5)], 0.045, 5)
    props.paint = STEEL
    props.box(polar(r - 1.15, a, T + 3.53), (0.22, 0.62, 0.10), a)
    props.paint = SODIUM
    props.box(polar(r - 1.15, a, T + 3.47), (0.15, 0.50, 0.03), a)
props.paint = (0.72, 0.84, 1.0, 0.75)                  # inside the curb
for i in range(48):
    a, b = [C + polar(OCULUS_R - 0.012, 7.5 * k, T + 0.12) for k in (i, i + 1)]
    props.face([a, b, b + UP(0.07), a + UP(0.07)])
# The road down into the valley: from the terrace to the right, then back and forth over the slope.
road = [polar(13.2, 100), Vector((22, 4, 0)), Vector((27, 13, 0)), Vector((18, 21, 0)), Vector((2, 25, 0)), Vector((-13, 31, 0)),
        Vector((-9, 40, 0)), Vector((8, 45, 0)), Vector((19, 52, 0))]
walk, left = [], 0.0
for a, b in zip(road, road[1:]):
    while left < (b - a).length:
        walk.append(a + (b - a).normalized() * left)
        left += 3.4
    left -= (b - a).length
for p in walk:
    at = Vector((p.x, p.y, ground(p.x, p.y)))
    props.paint = (1.0, 0.62, 0.24, 0.9)
    props.box(at + UP(0.95), (0.15, 0.15, 0.14), 0)

# --- Firs ----------------------------------------------------------------------------------------------
random.seed(23)
trees = 0
while trees < 86:
    a, r = random.uniform(0, 360), 16 + 44 * random.random() ** 0.8
    p = polar(r, a)
    if abs(p.x) < 7 and p.y < -12:                     # the visit begins here
        continue
    if any((p - q).length < 2.6 for q in walk) or (p - polar(*MAST)).length < 4 or noise.noise(p / 13) < -0.22:
        continue
    tall = random.uniform(3.6, 8.5) * (0.8 if r < 22 else 1)
    z, wide = ground(p.x, p.y) - 0.3, tall * random.uniform(0.17, 0.23)
    props.paint = (*(v * random.uniform(0.7, 1.2) for v in (0.030, 0.046, 0.036)), 0)
    for low, high, w in ((0.08, 0.52, 1), (0.34, 0.78, 0.72), (0.60, 1.0, 0.42)):
        turn = random.uniform(0, 60)
        ring = [p + polar(wide * w * random.uniform(0.75, 1.2), k * 60 + turn, z + tall * (low - random.uniform(0, 0.05))) for k in range(6)]
        tip = p + UP(z + tall * high)
        for k in range(6):
            props.face([ring[k], tip, ring[(k + 1) % 6]])
    trees += 1


def near(centre, normal):
    """Texels go to the terrace and to what the lamps light."""
    out = math.hypot(centre.x, centre.y)
    if centre.z < T - 0.6 and out < EDGE:
        return 0.25
    return 1.0 if out < 13.2 else max(0.12, 5.5 / out * 0.8)


objects = {
    "room": room.make("room", CONCRETE),
    "floor": floor.make("floor", material("slope", (0.10, 0.11, 0.10))),
    "props": props.make("props", DARK, weld=False, recalc=False),
}
objects["floor"].data.polygons.foreach_set("use_smooth", [True] * len(objects["floor"].data.polygons))
save(objects, props, "surface", near, place="surface")
