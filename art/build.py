"""Builds the Operations Hall: a round concrete hall under an oculus, racks between its fins.

Run: blender -b --factory-startup --python-exit-code 1 -P art/build.py -- <out folder>
Units are metres. Blender's +Y is the back of the hall, which becomes -Z on the web.
"""
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

OUT = os.path.abspath(sys.argv[sys.argv.index("--") + 1])
os.makedirs(OUT, exist_ok=True)
random.seed(11)

R, H = 15.0, 12.0
FIN_IN, FIN_T = 12.6, 0.9
STEP = 18
FINS = range(-117, 118, STEP)          # degrees from the back of the hall, clockwise seen from above
BAYS = range(-108, 109, STEP)
PORTALS = (-18, 36, 54, -54)           # corridors instead of racks: each is in the picture of its project
OCULUS = Vector((0.0, 1.5))
OCULUS_R = 5.6
GALLERY = (8, 100)                     # right-hand side only
CAMERA = Vector((0, -12.9, 1.9))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def polar(r, deg, z=0.0):
    a = math.radians(deg)
    return Vector((r * math.sin(a), r * math.cos(a), z))


def material(name, colour, rough=0.9):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*colour, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Specular IOR Level"].default_value = 0.2
    return m


CONCRETE = material("concrete", (0.36, 0.35, 0.34))
DARK = material("dark", (0.07, 0.075, 0.08))
WET = material("wet", (0.16, 0.16, 0.16))


class Builder:
    def __init__(self):
        self.verts, self.faces, self.uv = [], [], []

    def face(self, points, uv=None):
        n = len(self.verts)
        self.verts += [tuple(p) for p in points]
        self.faces.append(tuple(range(n, n + len(points))))
        self.uv.append(uv or [(0, 0)] * len(points))

    def prism(self, base, top, caps=True):
        """Two matching rings of points, joined by quads. Base runs anticlockwise seen from the top."""
        n = len(base)
        for i in range(n):
            j = (i + 1) % n
            self.face([base[i], base[j], top[j], top[i]])
        if caps:
            self.face(list(top))
            self.face(list(reversed(base)))

    def box(self, centre, size, deg=0.0):
        w, d, h = (s / 2 for s in size)
        rot = Matrix.Rotation(-math.radians(deg), 3, "Z")
        c = Vector(centre)
        ring = [(-w, -d), (w, -d), (w, d), (-w, d)]
        self.prism([c + rot @ Vector((x, y, -h)) for x, y in ring],
                   [c + rot @ Vector((x, y, h)) for x, y in ring])

    def arc(self, r0, r1, z0, z1, a0, a1, step=6.0):
        """A curved slab between two radii. Closed when it spans the full circle."""
        n = max(1, round((a1 - a0) / step))
        at = [a0 + (a1 - a0) * i / n for i in range(n + 1)]
        for a, b in zip(at, at[1:]):
            self.face([polar(r0, a, z1), polar(r1, a, z1), polar(r1, b, z1), polar(r0, b, z1)][::-1])
            self.face([polar(r0, a, z0), polar(r1, a, z0), polar(r1, b, z0), polar(r0, b, z0)])
            self.face([polar(r0, a, z0), polar(r0, b, z0), polar(r0, b, z1), polar(r0, a, z1)][::-1])
            self.face([polar(r1, a, z0), polar(r1, b, z0), polar(r1, b, z1), polar(r1, a, z1)])
        if a1 - a0 < 359:
            for a, flip in ((a0, False), (a1, True)):
                q = [polar(r0, a, z0), polar(r1, a, z0), polar(r1, a, z1), polar(r0, a, z1)]
                self.face(q[::-1] if flip else q)

    def tube(self, points, radius, sides=5):
        rings = []
        for i, p in enumerate(points):
            d = (points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized()
            side = d.cross(Vector((0, 0, 1)) if abs(d.z) < 0.9 else Vector((1, 0, 0))).normalized()
            up = side.cross(d)
            rings.append([p + radius * (math.cos(t) * side + math.sin(t) * up)
                          for t in (2 * math.pi * k / sides for k in range(sides))])
        for a, b in zip(rings, rings[1:]):
            for k in range(sides):
                j = (k + 1) % sides
                self.face([a[k], a[j], b[j], b[k]])

    def make(self, name, mat, weld=True, recalc=True):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.verts, [], self.faces)
        layer = mesh.uv_layers.new(name="panel")
        k = 0
        for uv in self.uv:
            for u in uv:
                layer.data[k].uv = u
                k += 1
        if weld or recalc:
            bm = bmesh.new()
            bm.from_mesh(mesh)
            if weld:
                bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
            if recalc:
                bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            bm.to_mesh(mesh)
            bm.free()
        mesh.materials.append(mat)
        ob = bpy.data.objects.new(name, mesh)
        scene.collection.objects.link(ob)
        return ob


# --- Structure -----------------------------------------------------------------------------------
room = Builder()
for deg in FINS:
    # Fins lean in under the ceiling, like ribs reaching for the oculus.
    side = polar(1, deg + 90) * FIN_T / 2
    profile = [(12.6, 0), (15.3, 0), (15.3, H), (10.0, H), (10.0, 11.0), (12.6, 7.4)]
    room.prism([polar(r, deg, z) - side for r, z in profile], [polar(r, deg, z) + side for r, z in profile])
    room.box(polar(12.55, deg, 0.22), (1.25, 0.5, 0.44), deg)
    # Rib from the fin to the oculus rim.
    a, b = polar(10.2, deg, 11.6), Vector((*OCULUS, 11.6)) + (polar(10.2, deg, 0) - Vector((*OCULUS, 0))).normalized() * (OCULUS_R + 0.3)
    mid, along = (a + b) / 2, b - a
    room.box((mid.x, mid.y, 11.6), (0.5, along.length, 0.8), math.degrees(math.atan2(along.x, along.y)))

for deg in BAYS:
    half = STEP / 2
    if deg not in PORTALS:
        room.face([polar(R, deg - half, 0), polar(R, deg + half, 0), polar(R, deg + half, H), polar(R, deg - half, H)][::-1])
    # A deep beam over the racks, and a slot window above it.
    room.box(polar(14.3, deg, 4.55), (4.6, 1.6, 0.7), deg)
    room.box(polar(14.7, deg, 9.4), (4.6, 0.8, 0.45), deg)

# A corridor behind each portal.
half = STEP / 2
for deg in PORTALS:
    c = polar(1, deg)
    w = polar(1, deg + 90) * 1.75
    p = [c * 14.6 - w, c * 14.6 + w, c * 26 + w, c * 26 - w]
    lift = Vector((0, 0, 4.2))
    room.face([p[0], p[1], p[2], p[3]])
    room.face([q + lift for q in p][::-1])
    room.face([p[0], p[3], p[3] + lift, p[0] + lift])
    room.face([p[2], p[1], p[1] + lift, p[2] + lift])
    room.face([p[3], p[2], p[2] + lift, p[3] + lift])
    for r in (16.5, 18.8, 21.1, 23.4):
        for s in (-1, 1):
            room.box(polar(r, deg, 2.1) + polar(1, deg + 90) * 1.6 * s, (0.35, 0.5, 4.2), deg)
        room.box(polar(r, deg, 4.0), (3.5, 0.5, 0.4), deg)
    room.face([polar(R, deg - half, 4.2), polar(R, deg + half, 4.2), polar(R, deg + half, H), polar(R, deg - half, H)][::-1])

# Gallery on the right, with a kerb.
room.arc(11.4, 15, 5.35, 5.7, *GALLERY)
room.arc(11.4, 11.62, 5.7, 5.92, *GALLERY)

# Ceiling with the oculus cut out: spokes from the rim to the wall.
N = 40
for i in range(N):
    a, b = 360 * i / N, 360 * (i + 1) / N
    rim = [Vector((*OCULUS, 0)) + polar(OCULUS_R, t) for t in (a, b)]
    wall = [polar(15.4, t) for t in (a, b)]
    up, top = Vector((0, 0, H)), Vector((0, 0, H + 1.6))
    room.face([rim[0] + up, rim[1] + up, wall[1] + up, wall[0] + up])
    room.face([rim[0] + up, rim[0] + top, rim[1] + top, rim[1] + up])
for k in (-3.3, -1.1, 1.1, 3.3):
    room.box((k, OCULUS.y, H + 0.9), (0.22, OCULUS_R * 2, 0.6))
for k in (-3, 0, 3):
    room.box((0, OCULUS.y + k, H + 0.9), (OCULUS_R * 2, 0.22, 0.6))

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
    a, b = polar(14.4, deg, 11.6), Vector((*OCULUS, 11.6)) + (polar(14.4, deg, 0) - Vector((*OCULUS, 0))).normalized() * (OCULUS_R + 0.3)
    mid, along = (a + b) / 2, b - a
    entrance.box((mid.x, mid.y, 11.6), (0.5, along.length, 0.8), math.degrees(math.atan2(along.x, along.y)))
for x in (-3.05, 3.05):                               # frame of the gate
    entrance.box((x, -14.45, 2.6), (0.55, 0.9, 5.2))
entrance.box((0, -14.45, 5.45), (6.65, 0.9, 0.7))

# Basin rim, and beds for the plants.
room.arc(5.25, 5.75, -0.3, 0.2, 0, 360, 5)
room.arc(6.1, 6.75, -0.3, 0.09, 0, 360, 5)
BEDS = [(-88, -65), (-43, -29), (13, 25), (65, 90)]
for a0, a1 in BEDS:
    room.arc(10.9, 11.15, 0, 0.62, a0, a1)
    room.arc(11.15, 12.4, 0, 0.42, a0, a1)
    room.arc(10.45, 10.9, 0, 0.28, a0, a1)

# The projector hanging over the basin.
rig = Builder()
rig.arc(3.35, 3.85, 7.6, 8.05, 0, 360, 9)
rig.arc(1.75, 2.0, 7.7, 7.95, 0, 360, 15)
for deg in range(30, 360, 60):
    rig.tube([polar(1.9, deg, 7.82), polar(3.5, deg, 7.82)], 0.06, 4)
    rig.tube([polar(3.6, deg, 8.0), Vector((*OCULUS, H + 0.8)) + polar(3.4, deg)], 0.025, 4)

# --- Floor, separate because it gets its own wet shader ---------------------------------------------
floor = Builder()
rings = [0, 2.6, 5.25, 6.1, 7.6, 9.4, 11.4, 13.2, 15.2]
for r0, r1 in zip(rings, rings[1:]):
    for i in range(36):
        a, b = i * 10, (i + 1) * 10
        q = [polar(r0, a), polar(r1, a), polar(r1, b), polar(r0, b)]
        floor.face((q if r0 else q[1:3] + [q[0]])[::-1])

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


class Props(Builder):
    """Painted pieces. Colours are 0 to 1, and a fourth number above 0 makes a face shine by itself."""

    def __init__(self):
        super().__init__()
        self.paint, self.colours = (0.1, 0.105, 0.11, 0), []

    def face(self, points, uv=None):
        super().face(points, uv)
        self.colours += [self.paint] * len(points)


STEEL, PALE, WOOD = (0.10, 0.105, 0.115, 0), (0.42, 0.42, 0.41, 0), (0.24, 0.145, 0.08, 0)
COAT, PAPER, BLACK = (0.42, 0.12, 0.04, 0), (0.70, 0.68, 0.62, 0), (0.03, 0.032, 0.035, 0)
SCREEN, BULB = (0.34, 0.58, 1.0, 0.55), (1.0, 0.70, 0.36, 1.0)
props = Props()


def frame(at, deg):
    """A place on the floor and a direction: along the wall, away from the middle, up."""
    out, side = polar(1, deg), polar(1, deg + 90)
    return lambda x, y, z: at + side * x + out * y + Vector((0, 0, z))


def put(paint, to, x, y, z, size, deg):
    props.paint = paint
    props.box(to(x, y, z), size, deg)


def chair(at, deg, coat=False):
    to = frame(at, deg)
    put(BLACK, to, 0, 0, 0.47, (0.48, 0.46, 0.07), deg)
    put(BLACK, to, 0, 0.25, 0.80, (0.44, 0.05, 0.50), deg)
    put(STEEL, to, 0, 0, 0.26, (0.05, 0.05, 0.38), deg)
    for k in (0, 60, 120):
        put(STEEL, to, 0, 0, 0.06, (0.58, 0.05, 0.05), deg + k)
    if coat:                                          # hangs over the back, longer on the outside
        put(COAT, to, 0, 0.30, 0.72, (0.50, 0.035, 0.74), deg)
        put(COAT, to, 0, 0.21, 0.88, (0.50, 0.03, 0.38), deg)
        put(COAT, to, 0, 0.255, 1.075, (0.52, 0.13, 0.04), deg)
        put(COAT, to, -0.27, 0.30, 0.76, (0.09, 0.09, 0.56), deg + 6)
        put(COAT, to, 0.27, 0.30, 0.74, (0.09, 0.09, 0.60), deg - 5)


def desk_lamp(to, x, y, z, deg):
    put(STEEL, to, x, y, z + 0.015, (0.15, 0.15, 0.03), deg)
    put(STEEL, to, x, y, z + 0.22, (0.02, 0.02, 0.40), deg)
    put(STEEL, to, x, y - 0.11, z + 0.44, (0.10, 0.26, 0.04), deg)
    put(BULB, to, x, y - 0.13, z + 0.415, (0.07, 0.18, 0.012), deg)


# The desk of whoever is on duty. They look at the system, over two screens.
DESK = 88
to = frame(polar(8.7, DESK), DESK)
put(WOOD, to, 0, 0, 0.74, (2.1, 0.85, 0.05), DESK)
for x in (-0.98, 0.98):
    put(STEEL, to, x, 0, 0.36, (0.05, 0.78, 0.72), DESK)
put(STEEL, to, 0, -0.36, 0.45, (1.9, 0.03, 0.40), DESK)
for x, turn in ((-0.42, -9), (0.34, 7)):
    put(BLACK, to, x, -0.20, 1.10, (0.70, 0.035, 0.42), DESK + turn)
    put(SCREEN, to, x, -0.178, 1.10, (0.66, 0.004, 0.375), DESK + turn)
    put(STEEL, to, x, -0.22, 0.86, (0.05, 0.05, 0.22), DESK)
put(BLACK, to, -0.05, 0.12, 0.775, (0.44, 0.15, 0.02), DESK + 3)
put(PAPER, to, 0.62, 0.10, 0.772, (0.21, 0.30, 0.012), DESK - 14)
put(PAPER, to, 0.68, 0.16, 0.785, (0.21, 0.30, 0.012), DESK + 9)
put(PALE, to, -0.70, 0.14, 0.815, (0.08, 0.08, 0.10), DESK + 20)
desk_lamp(to, 0.90, -0.12, 0.765, DESK)
chair(to(0.12, 0.98, 0), DESK + 24, coat=True)

# A place to read on the gallery, behind the rail.
to = frame(polar(12.7, 47, 5.7), 47)
put(WOOD, to, 0, 0, 0.52, (0.55, 0.55, 0.04), 47)
put(STEEL, to, 0, 0, 0.26, (0.06, 0.06, 0.50), 47)
desk_lamp(to, 0.10, 0.10, 0.54, 47)
put(PAPER, to, -0.12, -0.08, 0.555, (0.18, 0.26, 0.03), 60)
chair(to(-0.95, 0.10, 0), 47 + 150)

# Work that somebody will come back to: a trolley with two units, a box of tools, a coil of cable.
to = frame(polar(9.6, 20), 20)
put(STEEL, to, 0, 0, 0.20, (1.15, 0.72, 0.05), 38)
for k in (-1, 1):
    put(BLACK, to, 0.42 * k, -0.24 * k, 0.09, (0.10, 0.16, 0.17), 38)
    put(BLACK, to, -0.30 * k, -0.40 * k, 0.09, (0.10, 0.16, 0.17), 38)
put(STEEL, to, 0.47, -0.36, 0.62, (0.04, 0.60, 0.86), 38)
put(BLACK, to, -0.06, 0.02, 0.34, (0.84, 0.56, 0.21), 38)
put(PALE, to, -0.03, 0.03, 0.56, (0.84, 0.56, 0.19), 41)
to = frame(polar(9.2, -31), -31)
put((0.36, 0.09, 0.035, 0), to, 0, 0, 0.14, (0.58, 0.28, 0.24), -12)
put(STEEL, to, 0, 0, 0.32, (0.34, 0.04, 0.03), -12)
props.paint = BLACK
for k in range(3):
    c = to(-0.95, 0.25, 0.05 + 0.055 * k)
    props.tube([c + Vector((math.cos(t), math.sin(t), 0)) * (0.34 - 0.02 * k) for t in (2 * math.pi * i / 14 for i in range(15))], 0.028, 4)

# Steep stairs up to the end of the gallery.
FOOT, TOP, TREADS = -6.4, 7.8, 19
for i in range(TREADS):
    a = FOOT + (TOP - FOOT) * (i + 0.5) / TREADS
    props.paint = STEEL
    props.box(polar(12.0, a, 5.7 * (i + 1) / TREADS - 0.03), (0.26, 0.80, 0.035), a)
for r in (11.58, 12.42):
    line = [polar(r, FOOT + (TOP - FOOT) * i / 6, 5.7 * i / 6) for i in range(7)]
    metal.tube([p + Vector((0, 0, 0.02)) for p in line], 0.055, 5)
    metal.tube([p + Vector((0, 0, 1.0)) for p in line], 0.022, 5)
    for p in line[::2]:
        metal.tube([p, p + Vector((0, 0, 1.0))], 0.016, 4)

# Over each portal as many small lamps as its number, and a frame of light at the far end.
for k, deg in enumerate(PORTALS):
    to = frame(polar(0, 0), deg)
    for i in range(k + 1):
        put((1, 1, 1, 0.9), to, (i - k / 2) * 0.22, 13.47, 4.42, (0.09, 0.03, 0.09), deg)
    for x in (-1.05, 1.05):
        put((1, 1, 1, 0.8), to, x, 25.96, 1.45, (0.05, 0.03, 2.9), deg)
    put((1, 1, 1, 0.8), to, 0, 25.96, 2.92, (2.15, 0.03, 0.05), deg)

# The gate: two leaves of steel, a small door in one of them, and lamps over it.
to = frame(polar(0, 0), 180)
GATE = (0.26, 0.265, 0.27, 0)
for s in (-1, 1):
    put((0.20, 0.205, 0.21, 0), to, 1.40 * s, 14.62, 2.55, (2.74, 0.12, 5.0), 180)
    for z in (0.35, 1.35, 2.35, 3.35, 4.35, 4.95):
        put(GATE, to, 1.40 * s, 14.52, z, (2.74, 0.10, 0.12), 180)
    for x in (0.08, 0.95, 1.85, 2.70):
        put(GATE, to, x * s, 14.50, 2.55, (0.10, 0.12, 5.0), 180)
put((0.36, 0.09, 0.035, 0), to, 1.40, 14.46, 1.06, (0.80, 0.05, 2.06), 180)
put(BULB, to, 1.40, 14.43, 1.62, (0.26, 0.02, 0.34), 180)
put(PALE, to, 1.10, 14.42, 1.02, (0.05, 0.05, 0.20), 180)
for x in (-2.1, 0, 2.1):
    put(BULB, to, x, 13.96, 5.02, (0.9, 0.10, 0.05), 180)

objects = {
    "room": room.make("room", CONCRETE),
    "front": entrance.make("front", CONCRETE),
    "rig": rig.make("rig", DARK),
    "floor": floor.make("floor", WET),
    "racks": racks.make("racks", DARK, recalc=False, weld=False),
    "metal": metal.make("metal", DARK),
    "props": props.make("props", DARK, recalc=False, weld=False),
}
paint = objects["props"].data.attributes.new("paint", "FLOAT_COLOR", "POINT")
paint.data.foreach_set("color", [v for c in props.colours for v in c])
scene["beds"] = str(BEDS)

# Nobody sees this one. It keeps the light of the sky from leaking in between the panels.
back = Builder()
back.arc(15.4, 15.8, 0, H, 116, 244)
back.make("behind", CONCRETE)

# --- Lightmap UVs: texels go where the camera looks --------------------------------------------------
baked = [objects[n] for n in ("room", "front", "rig", "floor", "racks")]
for ob in baked:
    ob.data.uv_layers.active = ob.data.uv_layers.new(name="light")
bpy.ops.object.select_all(action="DESELECT")
for ob in baked:
    ob.select_set(True)
bpy.context.view_layer.objects.active = baked[0]
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=math.radians(40), island_margin=0, scale_to_bounds=False, correct_aspect=False)
bpy.ops.uv.select_all(action="SELECT")
bpy.ops.uv.average_islands_scale()


# Most pictures are taken from the front, the others from anywhere on a ring.
AROUND = [polar(10.4, a, 2.4) for a in range(0, 360, 30)]


def share(centre, normal, eye, everywhere=False):
    """How large a face looks from there, 0 if it is behind the back."""
    to = eye - centre
    if everywhere and (to.xy.normalized().dot(eye.xy.normalized()) < 0.55):
        return 0
    facing = normal.dot(to.normalized())
    return (0.45 + 0.55 * min(1, facing * 2.5)) * 11 / max(6.0, to.length) if facing > 0 else 0


def islands(bm, uv):
    """Groups faces that touch in UV space."""
    seen = set()
    for start in bm.faces:
        if start in seen:
            continue
        group, todo = [], [start]
        seen.add(start)
        while todo:
            f = todo.pop()
            group.append(f)
            for loop in f.loops:
                for other in loop.edge.link_loops:
                    g = other.face
                    if g in seen:
                        continue
                    if (loop[uv].uv - other.link_loop_next[uv].uv).length < 1e-5 and (loop.link_loop_next[uv].uv - other[uv].uv).length < 1e-5:
                        seen.add(g)
                        todo.append(g)
        yield group


for ob in baked:
    bm = bmesh.from_edit_mesh(ob.data)
    uv = bm.loops.layers.uv["light"]
    for group in islands(bm, uv):
        weight = 0
        for f in group:
            at = f.calc_center_median()
            ahead = share(at, f.normal, CAMERA) if at.y > -11 else 0
            around = max(share(at, f.normal, eye, True) for eye in AROUND)
            weight = max(weight, ahead, around * 0.65, 0.1)
        centre = sum((l[uv].uv for f in group for l in f.loops), Vector((0, 0))) / sum(len(f.loops) for f in group)
        for f in group:
            for l in f.loops:
                l[uv].uv = centre + (l[uv].uv - centre) * weight
    bmesh.update_edit_mesh(ob.data)
bpy.ops.uv.select_all(action="SELECT")
bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method="FRACTION", margin=0.0012, shape_method="AABB")
bpy.ops.object.mode_set(mode="OBJECT")

tris = {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objects.values()}
print("TRIS", tris, sum(tris.values()))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "hall.blend"))
