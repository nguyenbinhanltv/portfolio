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
PORTAL = 36                            # this bay is a corridor, not racks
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
    if deg != PORTAL:
        room.face([polar(R, deg - half, 0), polar(R, deg + half, 0), polar(R, deg + half, H), polar(R, deg - half, H)][::-1])
    # A deep beam over the racks, and a slot window above it.
    room.box(polar(14.3, deg, 4.55), (4.6, 1.6, 0.7), deg)
    room.box(polar(14.7, deg, 9.4), (4.6, 0.8, 0.45), deg)

# Corridor behind the portal.
c = polar(1, PORTAL)
w = polar(1, PORTAL + 90) * 1.75
p = [c * 14.6 - w, c * 14.6 + w, c * 26 + w, c * 26 - w]
lift = Vector((0, 0, 4.2))
room.face([p[0], p[1], p[2], p[3]])
room.face([q + lift for q in p][::-1])
room.face([p[0], p[3], p[3] + lift, p[0] + lift])
room.face([p[2], p[1], p[1] + lift, p[2] + lift])
room.face([p[3], p[2], p[2] + lift, p[3] + lift])
for r in (16.5, 18.8, 21.1, 23.4):
    for s in (-1, 1):
        room.box(polar(r, PORTAL, 2.1) + polar(1, PORTAL + 90) * 1.6 * s, (0.35, 0.5, 4.2), PORTAL)
    room.box(polar(r, PORTAL, 4.0), (3.5, 0.5, 0.4), PORTAL)
half = STEP / 2
room.face([polar(R, PORTAL - half, 4.2), polar(R, PORTAL + half, 4.2), polar(R, PORTAL + half, H), polar(R, PORTAL - half, H)][::-1])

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

# Basin rim, and beds for the plants.
room.arc(5.25, 5.75, -0.3, 0.2, 0, 360, 5)
room.arc(6.1, 6.75, -0.3, 0.09, 0, 360, 5)
BEDS = [(-86, -40), (-14, -2), (46, 88)]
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
    if deg == PORTAL:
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

objects = {
    "room": room.make("room", CONCRETE),
    "rig": rig.make("rig", DARK),
    "floor": floor.make("floor", WET),
    "racks": racks.make("racks", DARK, recalc=False, weld=False),
    "metal": metal.make("metal", DARK),
}
scene["beds"] = str(BEDS)

# The camera only looks at the front of this shell, but light bounces off all of it.
back = Builder()
back.arc(15.0, 15.4, 0, H, 116, 244)
back.make("behind", CONCRETE)

# --- Lightmap UVs: texels go where the camera looks --------------------------------------------------
baked = [objects[n] for n in ("room", "rig", "floor", "racks")]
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
            to = CAMERA - f.calc_center_median()
            facing = f.normal.dot(to.normalized())
            ahead = f.calc_center_median().y > -11
            share = (0.45 + 0.55 * min(1, facing * 2.5)) if facing > 0 else 0.12
            weight = max(weight, (share if ahead else 0.1) * 11 / max(6.0, to.length))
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
