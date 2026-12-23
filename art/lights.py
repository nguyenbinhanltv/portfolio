"""The three light groups of the hall. Each is baked alone, so the site can dim or tint it live.

cool: moon and night sky through the oculus.  warm: lamps.  holo: the glow of the system itself.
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


# The same as in build.py.
PORTALS = (-18, 36, 54, -54)


def build():
    scene = bpy.context.scene
    world = bpy.data.worlds.new("night")
    world.use_nodes = True
    scene.world = world

    moon = bpy.data.lights.new("cool", "SUN")
    moon.energy, moon.angle = 11.0, math.radians(1.1)
    ob = bpy.data.objects.new("cool", moon)
    ob.location = (0, 1.5, 13)
    aim(ob, Vector((0, 1.5, 13)) + Vector((-9.3, 8.6, -8.2)))
    scene.collection.objects.link(ob)
    ob["group"] = "cool"

    for deg, k in UPLIGHTS.items():
        area("warm", polar(12.0, deg, 0.5), polar(12.75, deg, 5), (0.55, 0.12), 120 * k)
    for deg in range(14, 100, 9):              # strip under the gallery
        if min(abs(deg - p) for p in PORTALS) > 8:
            area("warm", polar(12.6, deg, 5.3), polar(13.3, deg, 0), (1.7, 0.06), 22)
    for deg in PORTALS:
        area("warm", polar(24.5, deg, 3.7), polar(19, deg, 1.0), (2.6, 0.3), 420)
        area("warm", polar(17.6, deg, 3.75), polar(17.6, deg, 0), (2.6, 0.1), 60)
    for deg, k in ((135, 0.5), (153, 0.3), (207, 0.45), (225, 0.6)):       # the pillars beside the gate
        area("warm", polar(13.75, deg, 0.5), polar(14.3, deg, 5), (0.55, 0.12), 120 * k)
        side = 9 if deg < 180 else -9
        area("warm", polar(13.7, deg - side, 0.4), polar(14.9, deg - side, 3.4), (1.8, 0.1), 70 * k)
    for x in (-2.1, 0, 2.1):                                             # and over it
        area("warm", (x, -13.96, 4.98), (x, -14.4, 0), (0.9, 0.10), 130)
    # The lamp on the desk and the one on the gallery, see build.py.
    area("warm", polar(8.6, 94, 1.17), polar(8.6, 94, 0), (0.18, 0.08), 26)
    area("warm", polar(12.66, 47.5, 6.64), polar(12.66, 47.5, 0), (0.18, 0.08), 30)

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
