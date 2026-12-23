"""The three light groups of every place. Each is baked alone, so the site can dim or tint it live.

cool: moon and night sky through the oculus.  warm: lamps.  holo: the glow of the system itself, or in
the shaft, where no system stands, the light in the alcoves.
"""
import math

import bpy
from mathutils import Vector


def polar(r, deg, z=0.0):
    a = math.radians(deg)
    return Vector((r * math.sin(a), r * math.cos(a), z))


def aim(ob, target):
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat("-Z", "Y").to_euler()


def area(group, at, target, size, watts):
    lamp = bpy.data.lights.new(group, "AREA")
    lamp.shape, lamp.size, lamp.size_y, lamp.energy = "RECTANGLE", size[0], size[1], watts
    ob = bpy.data.objects.new(group, lamp)
    ob.location = at
    aim(ob, target)
    bpy.context.scene.collection.objects.link(ob)
    ob["group"] = group
    return ob


# Uplights at the foot of the fins: angle, strength. Uneven on purpose.
UPLIGHTS = {-63: 1.0, -45: 0.75, -27: 0.22, -9: 0.5, 9: 0.18, 27: 0.55, 45: 0.35, 63: 0.9, 81: 0.6, -81: 0.6}


# The same as in build.py and archive.py.
PORTALS = (-18, 36, 54, -54)
EXIT = 18
# The one upstairs in the hall, and its floor.
UPSTAIRS, FLOOR, LIFT = 18, 5.7, 3.3


def corridor(deg, high=4.2, floor=0.0):
    """Behind a portal: a lamp at the far end, and one close to the way in."""
    area("warm", polar(24.5, deg, floor + high - 0.5), polar(19, deg, floor + 1.0), (2.6, 0.3), 420)
    area("warm", polar(17.6, deg, floor + high - 0.45), polar(17.6, deg, floor), (2.6, 0.1), 60)


def hall():
    for deg, k in UPLIGHTS.items():
        area("warm", polar(12.0, deg, 0.5), polar(12.75, deg, 5), (0.55, 0.12), 120 * k)
    for deg in range(14, 100, 9):              # strip under the gallery
        if min(abs(deg - p) for p in PORTALS) > 8:
            area("warm", polar(12.6, deg, 5.3), polar(13.3, deg, 0), (1.7, 0.06), 22)
    for deg in PORTALS:
        corridor(deg)
    corridor(UPSTAIRS, LIFT, FLOOR)
    for deg, k in ((135, 0.5), (153, 0.3), (207, 0.45), (225, 0.6)):       # the pillars beside the gate
        area("warm", polar(13.75, deg, 0.5), polar(14.3, deg, 5), (0.55, 0.12), 120 * k)
        side = 9 if deg < 180 else -9
        area("warm", polar(13.7, deg - side, 0.4), polar(14.9, deg - side, 3.4), (1.8, 0.1), 70 * k)
    for x in (-2.1, 0, 2.1):                                             # and over it
        area("warm", (x, -13.96, 4.98), (x, -14.4, 0), (0.9, 0.10), 130)
    # The lamp on the desk and the one on the gallery, see build.py.
    area("warm", polar(8.6, 94, 1.17), polar(8.6, 94, 0), (0.18, 0.08), 26)
    area("warm", polar(12.66, 47.5, 6.64), polar(12.66, 47.5, 0), (0.18, 0.08), 30)


def archive():
    """Every storey of shelves has a strip of light over it, and some bays are brighter than others."""
    for deg in range(-117, 118, 18):
        k = (1.0, 0.2, 0.65, 0.12, 0.8)[(deg // 9) % 5]
        area("warm", polar(11.85, deg, 0.36), polar(12.5, deg, 4), (0.45, 0.10), 34 * k)
    for deg in range(-108, 109, 18):
        for z, watts in ((3.46, 40), (6.96, 26), (10.66, 9)):
            if deg == EXIT and z < 4:
                continue
            k = (1.1, 0.22, 0.7, 0.08, 0.5, 0.16, 0.95)[(deg // 18 * 3 + int(z)) % 7]
            area("warm", polar(12.0, deg, z), polar(12.95, deg, z - 2.6), (3.0, 0.05), watts * k)
    corridor(EXIT, 3.4)
    for deg, k in ((144, 0.6), (162, 1.0), (198, 0.8), (216, 0.5)):
        for z in (3.7, 7.2):
            area("warm", polar(13.0, deg, z), polar(14.0, deg, z - 2.4), (3.0, 0.05), 26 * k)
    area("warm", (0, -13.5, 3.93), (0, -13.7, 0), (1.2, 0.08), 60)           # over the entrance
    for r, deg, dx, z in ((8.72, 74, -0.75, 1.10), (8.72, 74, 0.75, 1.10), (8.72, -78, 0, 1.10), (10.6, 55, -0.5, 1.60)):
        at = polar(r, deg, z) + polar(1, deg + 90) * dx                      # on the tables, see archive.py
        area("warm", at, at - Vector((0, 0, 1)), (0.30, 0.10), 16)


def shaft():
    """Tubes under every landing, a light in every alcove, and the glass at the top. See shaft.py."""
    top, storey, turn = 31.2, 5.2, 54
    landings = [top - 4.2 - storey * k for k in range(6)]
    for k, z in enumerate([top - 0.33, *landings]):
        deg = -turn * max(k - 1, 0)
        for i in range(8):
            a, power = deg + 22.5 + 45 * i, (1.0, 0.35, 0.8, 0.2, 0.65, 1.1, 0.3, 0.75)[(i * 3 + k) % 8]
            area("warm", polar(4.52, a, z - 0.32), polar(4.75, a, z - 4), (0.9, 0.06), 34 * power)
    for k, z in enumerate(landings):
        deg = -turn * k
        # The last one is lit by its door, the one before by a lamp on the bench as well.
        if k < 5:
            area("holo", polar(6.3, deg, z + 2.6), polar(6.5, deg, z), (2.4, 0.10), (62, 74, 46, 52, 54)[k])
        else:
            area("holo", polar(7.6, deg, z + 1.1), polar(0, deg, z + 0.6), (1.1, 2.1), 70)
    disc = area("cool", (0, 0, top + 0.3), (0, 0, 0), (9.4, 9.4), 420)
    disc.data.shape = "ELLIPSE"


def dispatch():
    """Dim lamps on the gallery, bright boards, and the glow of the streets, which goes with the system."""
    for deg in range(-117, 118, 18):
        k = (0.9, 0.25, 0.6, 0.15, 0.75)[(deg // 9) % 5]
        area("warm", polar(13.7, deg, 2.45), polar(14.2, deg, 6), (0.4, 0.10), 60 * k)
    for deg in range(-108, 109, 18):
        if deg != 54:
            area("warm", polar(12.68, deg, 2.02), polar(12.1, deg, 0.6), (3.4, 0.05), 26)      # under the edge
            area("holo", polar(14.5, deg, 5.6), polar(12.5, deg, 2.6), (2.9, 3.0), 15)          # the boards
        area("holo", polar(10.2, deg, 1.6), polar(10.6, deg, 6), (2.6, 3.4), 26)                # the streets
    corridor(54, 3.4)
    for deg, k in ((144, 0.8), (162, 0.5), (198, 0.6), (216, 0.9)):
        area("warm", polar(13.0, deg, 0.4), polar(14.6, deg, 5), (0.6, 0.12), 70 * k)
    area("warm", (0, -13.5, 3.93), (0, -13.7, 0), (1.2, 0.08), 60)
    for r, deg, dx in ((13.95, -36, 0.55), (13.95, 18, -0.55), (13.95, 72, 0.5)):               # on the desks
        at = polar(r, deg, 3.46) + polar(1, deg + 90) * dx
        area("warm", at, at - Vector((0, 0, 1)), (0.18, 0.08), 14)


def station():
    """Dark, except for the cabinets: their small lights glow on the floor together. A few lamps on the walk."""
    for deg in range(-108, 109, 18):
        if deg != 54:
            area("holo", polar(12.95, deg, 2.6), polar(9.0, deg, 0.2), (3.0, 4.2), 30)
            area("holo", polar(12.95, deg, 7.2), polar(9.0, deg, 4.0), (3.0, 4.2), 16)
            area("warm", polar(12.70, deg, 4.95), polar(12.9, deg, 0), (1.5, 0.06), 20 if (deg // 18) % 2 else 9)
    for deg in range(-117, 118, 18):
        k = (0.8, 0.15, 0.5, 0.1, 0.65)[(deg // 9) % 5]
        area("warm", polar(12.8, deg, 0.35), polar(13.6, deg, 5), (0.45, 0.12), 80 * k)
    corridor(54, 3.4)
    for deg, k in ((144, 0.7), (162, 0.4), (198, 0.5), (216, 0.8)):
        area("warm", polar(13.0, deg, 0.4), polar(14.6, deg, 5), (0.6, 0.12), 70 * k)
    area("warm", (0, -13.5, 3.93), (0, -13.7, 0), (1.2, 0.08), 60)
    # The work lamp in front of the open cabinet, see station.py.
    area("warm", polar(12.35, -13.4, 1.24), polar(13.3, -14.6, 1.2), (0.24, 0.16), 46)


def vault():
    """Cold and nearly bare: light that comes around the corner of the slits, and what the chains give off."""
    for deg, (low, high) in {-108: (2.0, 9.6), -72: (3.2, 10.2), -36: (1.2, 10.2), 0: (2.6, 10.2), 36: (1.2, 9.0), 90: (2.4, 10.2)}.items():
        t = polar(1, deg + 90)
        area("warm", polar(15.55, deg, (low + high) / 2) + t * 0.12, polar(14.9, deg, (low + high) / 2) - t * 0.14, (0.5, high - low), 210)
        area("warm", polar(14.75, deg, (low + high) / 2), polar(9.0, deg, 0), (0.28, high - low), 34)
    for deg, r, wide in ((-60, 10.4, 2.2), (-22, 11.0, 2.5), (16, 10.4, 2.2)):
        for k in range(4):                                  # the frame that reads, and the rim under it
            n = polar(1, deg + 90 * k)
            c = polar(r, deg)
            area("holo", c + n * (wide / 2 + 0.62) + Vector((0, 0, 3.6)), c + n * 6, (wide + 0.6, 0.1), 20)
            area("holo", c + n * (wide / 2 + 0.72) + Vector((0, 0, 0.9)), c + n * 4, (wide, 1.0), 12)
        area("holo", polar(r, deg, 10.95), polar(r, deg, 0), (wide + 0.7, wide + 0.7), 46)
    corridor(54, 3.4)
    for deg, k in ((144, 0.6), (162, 0.3), (198, 0.45), (216, 0.7)):
        area("warm", polar(13.0, deg, 0.4), polar(14.6, deg, 5), (0.6, 0.12), 70 * k)
    area("warm", (0, -13.5, 3.93), (0, -13.7, 0), (1.2, 0.08), 60)
    at = polar(12.3, 78, 1.17) - polar(1, 168) * 0.92
    area("warm", at, at - Vector((0, 0, 1)), (0.18, 0.08), 26)


def workshop():
    """Lamps under the long shelf, over it, on the benches and on every plinth, and the fire in the kiln."""
    for deg in range(-108, 109, 18):
        k = (1.0, 0.55, 0.85, 0.35, 1.1)[(deg // 18 * 2) % 5]
        if deg not in (54, 18):
            area("warm", polar(14.02, deg, 3.10), polar(14.1, deg, 0.9), (3.3, 0.06), 72 * k)
        area("warm", polar(14.55, deg, 5.34), polar(13.9, deg, 9.5), (3.2, 0.06), 66 * k * k)
    for deg in (34, -43, 70, -63, -22, 88, -83, 12, 106, -103):  # PLINTHS
        spot = area("warm", polar(12.6, deg, 6.95), polar(8.9, deg, 0.4), (0.22, 0.22), 58)
        spot.data.spread = math.radians(26)
    area("warm", polar(13.0, 18, 0.95), polar(9, 18, 0.1), (0.85, 0.9), 190)
    for deg, x in ((36, -1.35), (0, 1.5), (-18, 1.2), (-54, -1.3), (72, 0.9), (-72, -0.4)):            # on_bench
        at = polar(13.77, deg, 1.37) + polar(1, deg + 90) * x
        area("warm", at, at - Vector((0, 0, 1)), (0.18, 0.08), 16)
    corridor(54, 3.4)
    for deg, k in ((144, 0.8), (162, 0.5), (198, 0.6), (216, 0.9)):
        area("warm", polar(13.0, deg, 0.4), polar(14.6, deg, 5), (0.6, 0.12), 70 * k)
    area("warm", (0, -13.5, 3.93), (0, -13.7, 0), (1.2, 0.08), 60)


def surface():
    """Sodium lamps around the terrace and over the door. What glows is the oculus: the hall under it."""
    for deg in (-82, -47, 47, 82, 131, 229):
        area("warm", polar(10.8, deg, 17.30), polar(10.4, deg, 13.9), (0.5, 0.15), 190)
    area("warm", polar(10.1, 208.5, 16.25), polar(9.0, 207, 13.9), (0.7, 0.08), 60)
    disc = area("holo", (0, 1.5, 13.75), (0, 1.5, 30), (10.8, 10.8), 1500)
    disc.data.shape = "ELLIPSE"


PLACES = {"surface": surface, "workshop": workshop, "hall": hall, "archive": archive, "dispatch": dispatch, "station": station, "vault": vault, "shaft": shaft}


def build():
    scene = bpy.context.scene
    world = bpy.data.worlds.new("night")
    world.use_nodes = True
    scene.world = world
    PLACES[scene["place"]]()
    if scene["place"] == "shaft":                  # no roof with a hole, and no system
        return

    moon = bpy.data.lights.new("cool", "SUN")
    moon.energy, moon.angle = 11.0, math.radians(1.1)
    ob = bpy.data.objects.new("cool", moon)
    ob.location = (0, 1.5, 13)
    aim(ob, Vector((0, 1.5, 13)) + Vector((-9.3, 8.6, -8.2)))
    scene.collection.objects.link(ob)
    ob["group"] = "cool"
    if scene["place"] == "surface":                # the system is far below
        return

    glow = bpy.data.materials.new("holo")
    glow.use_nodes = True
    n = glow.node_tree.nodes
    n.clear()
    e, out = n.new("ShaderNodeEmission"), n.new("ShaderNodeOutputMaterial")
    e.inputs["Strength"].default_value = 9
    glow.node_tree.links.new(e.outputs[0], out.inputs[0])
    for x in (-2.7, -0.9, 0.9, 2.7):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.55, location=(x, 0, 3.0))
        ob = bpy.context.object
        ob.name, ob["group"] = "holo", "holo"
        ob.data.materials.append(glow)


def only(groups):
    scene = bpy.context.scene
    for ob in scene.objects:
        if "group" in ob:
            ob.hide_render = ob["group"] not in groups
    bg = next(n for n in scene.world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs[0].default_value = (1, 1, 1, 1)
    bg.inputs[1].default_value = 0.17 if "cool" in groups else 0.0


def use_gpu(samples):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for d in prefs.devices:
        d.use = d.type == "METAL"
    scene.cycles.device = "GPU"
    scene.cycles.samples = samples
    scene.cycles.max_bounces = scene.cycles.diffuse_bounces = 8
    scene.cycles.sample_clamp_indirect = 6
