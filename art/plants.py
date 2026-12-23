"""Plants as bent cards cut from leaves.png, plus one light probe for every vertex."""
import math, random
import bpy
from mathutils import Vector
from lights import polar

FERN, SPRIG, IVY, GRASS = (0.0, 0.0), (0.5, 0.0), (0.0, 0.5), (0.5, 0.5)
R = random.uniform


class Cards:
    def __init__(self):
        self.v, self.f, self.uv, self.tone, self.sway = [], [], [], [], []

    def strip(self, sprite, spine, side, width, tone, hanging=False):
        """spine runs from the attached end to the free end."""
        n = len(self.v)
        last = len(spine) - 1
        for i, p in enumerate(spine):
            t = i / last
            v = sprite[1] + 0.5 * ((1 - t) if hanging else t)
            for s, u in ((-1, 0.0), (1, 0.5)):
                self.v.append(p + side * s * width / 2)
                self.uv.append((sprite[0] + u, v))
                self.tone.append(tone)
                self.sway.append(t * t)
        for i in range(last):
            a = n + i * 2
            self.f.append((a, a + 1, a + 3, a + 2))


def fern(c, at, size):
    count = random.randint(7, 10)
    for i in range(count):
        a = 2 * math.pi * (i + R(-.3, .3)) / count
        out = Vector((math.cos(a), math.sin(a), 0))
        length, droop = size * R(.8, 1.15), R(.55, .95)
        spine = [at + out * length * (t * .9) + Vector((0, 0, length * (t * 1.05 - droop * t * t))) for t in (0, .28, .55, .8, 1)]
        c.strip(FERN, spine, out.cross(Vector((0, 0, 1))), length * .36, R(.6, 1))


def bush(c, at, size, sprite=SPRIG, count=11):
    for _ in range(count):
        a, lean = R(0, 2 * math.pi), R(.1, .95)
        out = Vector((math.cos(a) * lean, math.sin(a) * lean, 1)).normalized()
        side = out.cross(Vector((math.cos(a + 1.3), math.sin(a + 1.3), .2))).normalized()
        base = at + Vector((R(-.18, .18), R(-.18, .18), -.03)) * size
        length = size * R(.7, 1.15)
        c.strip(sprite, [base, base + out * length * .5, base + out * length + Vector((0, 0, -.08 * lean))], side, length * .52, R(.55, 1))


def strand(c, at, side, length, out, width=(.55, .85)):
    curl = [Vector((0, 0, 0)), out * .10 + Vector((0, 0, -.12)), out * .13 + Vector((0, 0, -length * .5)), out * .10 + Vector((0, 0, -length))]
    c.strip(IVY, [at + p for p in curl], side, R(*width), R(.55, 1), hanging=True)


def plant(beds):
    random.seed(21)
    c = Cards()
    for a0, a1 in beds:
        a = a0 + .8
        while a < a1 - .5:
            r = R(11.35, 12.25)
            at = polar(r, a, .42)
            pick = random.random()
            if pick < .42:
                fern(c, at, R(.75, 1.25))
            elif pick < .8:
                bush(c, at, R(.6, 1.0))
            else:
                bush(c, at, R(.8, 1.2), GRASS, 5)
            if random.random() < .55:                     # spill over the front edge
                bush(c, polar(R(10.6, 11.1), a + R(-.8, .8), R(.25, .5)), R(.35, .55), count=6)
            a += R(1.1, 2.1)
    for a in range(9, 100, 1):                            # curtain from the gallery kerb
        if random.random() < (.75 if 50 < a < 96 or 12 < a < 24 else .18):
            for _ in range(random.randint(1, 3)):
                b = a + R(-.5, .5)
                strand(c, polar(11.38, b, 5.92), polar(1, b + 90 + R(-25, 25)), R(.5, 2.1), -polar(1, b))
    for bay, density in ((-54, 5), (-36, 8), (-72, 8), (18, 3)):   # over the beams
        for _ in range(density):
            b = bay + R(-7, 7)
            strand(c, polar(13.45, b, 4.92), polar(1, b + 90), R(.6, 1.7), -polar(1, b))
    for fin, z0, z1, n in ((-45, 6.2, 11.2, 20), (-63, 5.5, 11.0, 24), (-27, 8.8, 11.4, 9), (45, 7.6, 11.2, 9), (63, 7.0, 11.2, 14)):
        for _ in range(n):                                # climbing the fins
            z = R(z0, z1)
            r = 12.6 - max(0, z - 7.4) * (2.6 / 3.6)
            along = R(-.42, .42)
            strand(c, polar(r - .04, fin, z) + polar(1, fin + 90) * along, polar(1, fin + 90), R(.6, 1.5), -polar(1, fin))
            if random.random() < .5:                      # and round the side
                s = random.choice((-1, 1))
                strand(c, polar(r + R(.2, 1.6), fin, z) + polar(1, fin + 90) * .47 * s, polar(1, fin), R(.6, 1.6), polar(1, fin + 90) * s)
    for _ in range(46):                                   # and falling from the oculus
        b = random.gauss(-20, 55) if random.random() < .7 else R(0, 360)
        rim = Vector((0, 1.5, 12.0)) + polar(5.55, b)
        strand(c, rim, polar(1, b + 90), R(.7, 2.6), -polar(1, b) * .4)
    # Close to the camera, from above. room.ts shows them only at the edges of the picture.
    for _ in range(84):
        b, r = 180 + R(-54, 54), R(7.7, 9.5)
        strand(c, polar(r, b, 7.6), polar(1, b + 90 + R(-40, 40)), R(1.2, 4.4), polar(.6, b + R(-60, 60)), (.20, .38))
    return c


def leaf_material(path):
    m = bpy.data.materials.new("leaf")
    m.use_nodes = True
    n, links = m.node_tree.nodes, m.node_tree.links
    b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = (.12, .16, .06, 1)
    t, s = n.new("ShaderNodeTexImage"), n.new("ShaderNodeSeparateColor")
    t.image = bpy.data.images.load(path)
    t.image.colorspace_settings.name = "Non-Color"
    links.new(t.outputs[0], s.inputs[0])
    links.new(s.outputs[1], b.inputs["Alpha"])
    return m


def build(beds, leaves):
    c = plant(beds)
    mesh = bpy.data.meshes.new("plants")
    mesh.from_pydata([tuple(p) for p in c.v], [], c.f)
    uv = mesh.uv_layers.new(name="sprite")
    for loop in mesh.loops:
        uv.data[loop.index].uv = c.uv[loop.vertex_index]
    mesh.materials.append(leaf_material(leaves))
    ob = bpy.data.objects.new("plants", mesh)
    bpy.context.scene.collection.objects.link(ob)
    return ob, c


def probes(name, points, size=.02):
    """A tiny eight-sided shape per point. Averaging its corners gives light from all around."""
    axes = [Vector(a) * size for a in ((1, 0, 0), (0, 1, 0), (-1, 0, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1))]
    faces = [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4), (1, 0, 5), (2, 1, 5), (3, 2, 5), (0, 3, 5)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(p + a) for p in points for a in axes], [], [tuple(k * 6 + i for i in f) for k in range(len(points)) for f in faces])
    mesh.color_attributes.new("light", "FLOAT_COLOR", "CORNER")
    ob = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(ob)
    for flag in ("camera", "diffuse", "glossy", "transmission", "shadow", "volume_scatter"):
        setattr(ob, f"visible_{flag}", False)
    return ob
