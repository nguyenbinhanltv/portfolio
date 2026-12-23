"""What the places are built with, and what they all have in common: see src/hall/surroundings.ts.

Importing this empties the open file. Units are metres. Blender's +Y is the back, which becomes -Z on the web.
"""
import json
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
STEP = 18                              # degrees from one lamp at the wall to the next
OCULUS = Vector((0.0, 1.5))
OCULUS_R = 5.6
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
            self.face([polar(r0, a, z0), polar(r0, b, z0), polar(r0, b, z1), polar(r0, a, z1)])
            self.face([polar(r1, a, z0), polar(r1, b, z0), polar(r1, b, z1), polar(r1, a, z1)][::-1])
        if a1 - a0 < 359:
            for a, flip in ((a0, True), (a1, False)):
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


def face_in(ob, tops=()):
    """Turns the wall toward the room. Blender takes an open shell for a solid, and has it face the rock, where
    no lamp shines. `tops` are the heights of what is looked at from above."""
    for p in ob.data.polygons:
        c = p.center
        if 14.75 < math.hypot(c.x, c.y) < 15.05 and p.normal.x * c.x + p.normal.y * c.y > 0:
            p.flip()
        if any(abs(c.z - z) < 1e-3 for z in tops) and p.normal.z < 0:
            p.flip()
    ob.data.update()
    return ob


# --- The parts that every place has -----------------------------------------------------------------


def beam_to_oculus(room, r, deg):
    """A rib from there to the rim of the oculus."""
    a, b = polar(r, deg, 11.6), Vector((*OCULUS, 11.6)) + (polar(r, deg, 0) - Vector((*OCULUS, 0))).normalized() * (OCULUS_R + 0.3)
    mid, along = (a + b) / 2, b - a
    room.box((mid.x, mid.y, 11.6), (0.5, along.length, 0.8), math.degrees(math.atan2(along.x, along.y)))


def corridor(room, deg, lift=4.2, floor=0.0):
    """Behind a portal in the wall: 11 m long, and the wall above it. Under one upstairs, the wall as well."""
    half = STEP / 2
    c = polar(1, deg)
    w = polar(1, deg + 90) * 1.75
    base = Vector((0, 0, floor))
    p = [q + base for q in (c * 14.6 - w, c * 14.6 + w, c * 26 + w, c * 26 - w)]
    top, up = floor + lift, Vector((0, 0, lift))
    room.face([p[0], p[1], p[2], p[3]])
    room.face([q + up for q in p][::-1])
    room.face([p[0], p[3], p[3] + up, p[0] + up])
    room.face([p[2], p[1], p[1] + up, p[2] + up])
    room.face([p[3], p[2], p[2] + up, p[3] + up])
    for r in (16.5, 18.8, 21.1, 23.4):
        for s in (-1, 1):
            room.box(polar(r, deg, floor + lift / 2) + polar(1, deg + 90) * 1.6 * s, (0.35, 0.5, lift), deg)
        room.box(polar(r, deg, top - 0.2), (3.5, 0.5, 0.4), deg)
    room.face([polar(R, deg - half, top), polar(R, deg + half, top), polar(R, deg + half, H), polar(R, deg - half, H)][::-1])
    if floor:
        room.face([polar(R, deg - half, 0), polar(R, deg + half, 0), polar(R, deg + half, floor), polar(R, deg - half, floor)][::-1])


def portal_lights(props, deg, lamps, z=4.42, floor=0.0):
    """As many small lamps over a portal as its number, and a frame of light at the far end."""
    to = frame(polar(0, 0), deg)
    for i in range(lamps):
        put(props, (1, 1, 1, 0.9), to, (i - (lamps - 1) / 2) * 0.22, 13.47, z, (0.09, 0.03, 0.09), deg)
    for x in (-1.05, 1.05):
        put(props, (1, 1, 1, 0.8), to, x, 25.96, floor + 1.45, (0.05, 0.03, 2.9), deg)
    put(props, (1, 1, 1, 0.8), to, 0, 25.96, floor + 2.92, (2.15, 0.03, 0.05), deg)


def ceiling(room):
    """With the oculus cut out: spokes from the rim to the wall, and bars across the hole. The shaders
    know where those are, because their shadows hang in the beam."""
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


def basin(room):
    room.arc(5.25, 5.75, -0.3, 0.2, 0, 360, 5)
    room.arc(6.1, 6.75, -0.3, 0.09, 0, 360, 5)


def projector():
    """The ring that hangs over the basin."""
    rig = Builder()
    rig.arc(3.35, 3.85, 7.6, 8.05, 0, 360, 9)
    rig.arc(1.75, 2.0, 7.7, 7.95, 0, 360, 15)
    for deg in range(30, 360, 60):
        rig.tube([polar(1.9, deg, 7.82), polar(3.5, deg, 7.82)], 0.06, 4)
        rig.tube([polar(3.6, deg, 8.0), Vector((*OCULUS, H + 0.8)) + polar(3.4, deg)], 0.025, 4)
    return rig


def ground():
    """The floor, separate because it gets its own wet shader."""
    floor = Builder()
    rings = [0, 2.6, 5.25, 6.1, 7.6, 9.4, 11.4, 13.2, 15.2]
    for r0, r1 in zip(rings, rings[1:]):
        for i in range(36):
            a, b = i * 10, (i + 1) * 10
            q = [polar(r0, a), polar(r1, a), polar(r1, b), polar(r0, b)]
            floor.face((q if r0 else q[1:3] + [q[0]])[::-1])
    return floor


BAYS = range(-108, 109, STEP)          # what lies between two piers, without the side of the entrance
FRONT_BAYS = range(126, 235, STEP)


def flat_wall(part, bays, skip=()):
    """Plain panels, one for each bay."""
    half = STEP / 2
    for deg in bays:
        if deg not in skip:
            part.face([polar(R, deg - half, 0), polar(R, deg + half, 0), polar(R, deg + half, H), polar(R, deg - half, H)][::-1])


def entrance():
    """The side of the entrance, a part of its own: the camera often stands before it, or even behind it."""
    part = Builder()
    flat_wall(part, FRONT_BAYS)
    for deg in range(135, 226, STEP):
        part.box(polar(14.4, deg, H / 2), (0.42, 1.7, H), deg)
        part.box(polar(13.75, deg, 0.17), (0.86, 0.5, 0.34), deg)
    part.arc(13.4, 15, 10.72, 11.05, 126, 234, 9)
    for x in (-1.95, 1.95):                           # frame of the door
        part.box((x, -14.1, 1.8), (0.4, 1.0, 3.6))
    part.box((0, -14.1, 3.6), (4.3, 1.0, 0.4))
    return part


def gate(props, leaf, trim):
    """Its two leaves, and a lamp over them."""
    to = frame(polar(0, 0), 180)
    for s in (-1, 1):
        put(props, leaf, to, 0.88 * s, 14.40, 1.68, (1.72, 0.10, 3.36), 180)
        for z in (0.55, 1.65, 2.75):
            put(props, trim, to, 0.88 * s, 14.33, z, (1.30, 0.05, 0.80), 180)
        put(props, PALE, to, 0.13 * s, 14.27, 1.25, (0.04, 0.08, 0.42), 180)
    put(props, BULB, to, 0, 13.52, 3.98, (1.2, 0.08, 0.06), 180)


def sheet(part, uv, *corners):
    """A face with numbers for its shader, seen from the side on which its corners run anticlockwise."""
    part.face(list(corners), uv)


def write_boxes(boxes, colour=(0.30, 0.30, 0.30), ghosts=()):
    """Things that the site draws as copies of one box: the middle of the lower edge of the front (x, y, z),
    width, height, depth, direction of the back, kind. They stand in each other's light while that is baked,
    apart from kinds that are not always there."""
    solid = Builder()
    for x, y, z, w, h, d, deg, kind in boxes:
        if kind not in ghosts:
            solid.box(Vector((x, y, z + h / 2)) + polar(1, deg) * d / 2, (w, d, h), deg)
    solid.make("boxes", material("boxes", colour), weld=False, recalc=False)
    with open(os.path.join(OUT, "files.json"), "w") as f:
        json.dump(boxes, f)
    print("BOXES", len(boxes))


# --- What people left there: small things that say how large a place is --------------------------------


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


def frame(at, deg):
    """A place on the floor and a direction: along the wall, away from the middle, up."""
    out, side = polar(1, deg), polar(1, deg + 90)
    return lambda x, y, z: at + side * x + out * y + Vector((0, 0, z))


def put(props, paint, to, x, y, z, size, deg):
    props.paint = paint
    props.box(to(x, y, z), size, deg)


def chair(props, at, deg, coat=False):
    to = frame(at, deg)
    put(props, BLACK, to, 0, 0, 0.47, (0.48, 0.46, 0.07), deg)
    put(props, BLACK, to, 0, 0.25, 0.80, (0.44, 0.05, 0.50), deg)
    put(props, STEEL, to, 0, 0, 0.26, (0.05, 0.05, 0.38), deg)
    for k in (0, 60, 120):
        put(props, STEEL, to, 0, 0, 0.06, (0.58, 0.05, 0.05), deg + k)
    if coat:                                          # hangs over the back, longer on the outside
        put(props, COAT, to, 0, 0.30, 0.72, (0.50, 0.035, 0.74), deg)
        put(props, COAT, to, 0, 0.21, 0.88, (0.50, 0.03, 0.38), deg)
        put(props, COAT, to, 0, 0.255, 1.075, (0.52, 0.13, 0.04), deg)
        put(props, COAT, to, -0.27, 0.30, 0.76, (0.09, 0.09, 0.56), deg + 6)
        put(props, COAT, to, 0.27, 0.30, 0.74, (0.09, 0.09, 0.60), deg - 5)


def desk_lamp(props, to, x, y, z, deg):
    put(props, STEEL, to, x, y, z + 0.015, (0.15, 0.15, 0.03), deg)
    put(props, STEEL, to, x, y, z + 0.22, (0.02, 0.02, 0.40), deg)
    put(props, STEEL, to, x, y - 0.11, z + 0.44, (0.10, 0.26, 0.04), deg)
    put(props, BULB, to, x, y - 0.13, z + 0.415, (0.07, 0.18, 0.012), deg)


def stairs(props, metal, r, foot, top, z0, z1, treads=19):
    """Steep ones along the wall, between two directions. Rails on both sides."""
    for i in range(treads):
        a = foot + (top - foot) * (i + 0.5) / treads
        props.paint = STEEL
        props.box(polar(r, a, z0 + (z1 - z0) * (i + 1) / treads - 0.03), (0.26, 0.80, 0.035), a)
    for side in (r - 0.42, r + 0.42):
        line = [polar(side, foot + (top - foot) * i / 6, z0 + (z1 - z0) * i / 6) for i in range(7)]
        metal.tube([p + Vector((0, 0, 0.02)) for p in line], 0.055, 5)
        metal.tube([p + Vector((0, 0, 1.0)) for p in line], 0.022, 5)
        for p in line[::2]:
            metal.tube([p, p + Vector((0, 0, 1.0))], 0.016, 4)


# --- Lightmap UVs: texels go where the camera looks --------------------------------------------------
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


def seen(centre, normal):
    """How many texels a face of a hall deserves, around 0 to 2."""
    ahead = share(centre, normal, CAMERA) if centre.y > -11 else 0
    around = max(share(centre, normal, eye, True) for eye in AROUND)
    return max(ahead, around * 0.65)


def unwrap(baked, weigh):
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
    for ob in baked:
        bm = bmesh.from_edit_mesh(ob.data)
        uv = bm.loops.layers.uv["light"]
        for group in islands(bm, uv):
            weight = max(0.1, *(weigh(f.calc_center_median(), f.normal) for f in group))
            centre = sum((l[uv].uv for f in group for l in f.loops), Vector((0, 0))) / sum(len(f.loops) for f in group)
            for f in group:
                for l in f.loops:
                    l[uv].uv = centre + (l[uv].uv - centre) * weight
        bmesh.update_edit_mesh(ob.data)
    bpy.ops.uv.select_all(action="SELECT")
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method="FRACTION", margin=0.0012, shape_method="AABB")
    bpy.ops.object.mode_set(mode="OBJECT")


def save(objects, props, name, weigh=seen, **facts):
    """`weigh` says how closely a face is looked at. `facts` are for the scripts that come next."""
    paint = objects["props"].data.attributes.new("paint", "FLOAT_COLOR", "POINT")
    paint.data.foreach_set("color", [v for c in props.colours for v in c])
    for key, value in facts.items():
        scene[key] = str(value)
    unwrap([objects[n] for n in ("room", "front", "rig", "floor", "racks") if n in objects], weigh)
    tris = {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objects.values()}
    print("TRIS", tris, sum(tris.values()))
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + ".blend"))
