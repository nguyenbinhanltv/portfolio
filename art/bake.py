"""Bakes every light group of a place. blender -b <out>/<place>.blend -P art/bake.py -- <out> [size] [samples]

Writes light-<group>.exr (denoised atlas) and <out>/baked.npz with light for thin and leafy things.
"""
import ast, json, os, sys, time
import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lights, plants

args = sys.argv[sys.argv.index("--") + 1:]
OUT = os.path.abspath(args[0])
SIZE, SAMPLES = int(args[1]) if len(args) > 1 else 2048, int(args[2]) if len(args) > 2 else 256
scene = bpy.context.scene
objects = {n: bpy.data.objects[n] for n in ("room", "front", "rig", "floor", "racks", "metal", "props") if n in bpy.data.objects}

lights.build()
lights.use_gpu(SAMPLES)
result = {}
# Thin and small things get light per point.
points = {name: [v.co.copy() for v in objects[name].data.vertices] for name in ("metal", "props") if name in objects}
if "beds" in scene:
    green, cards = plants.build(ast.literal_eval(scene["beds"]), os.path.join(OUT, "leaves.png"))
    points["plants"] = cards.v
    result = {"plants_tone": np.array(cards.tone, np.float32), "plants_sway": np.array(cards.sway, np.float32)}
if os.path.exists(os.path.join(OUT, "files.json")):
    with open(os.path.join(OUT, "files.json")) as f:
        # Low and high on the front of each file: x, y, z, width, height, depth, direction, kind.
        points["files"] = [Vector((x, y, z + h * k)) - lights.polar(0.04, deg) for x, y, z, w, h, d, deg, _ in json.load(f) for k in (0.18, 0.86)]
for name, places in points.items():
    objects["probe-" + name] = plants.probes("probe-" + name, places)

atlas = bpy.data.images.new("atlas", SIZE, SIZE, float_buffer=True, alpha=False)
atlas.colorspace_settings.name = "Non-Color"
SURFACES = [n for n in ("room", "front", "rig", "floor", "racks") if n in objects]
# One white material on every baked surface keeps the bake to pure light.
for name in SURFACES + ["probe-" + name for name in points]:
    ob = objects[name]
    if not ob.data.materials:
        ob.data.materials.append(bpy.data.materials["concrete"])
    for m in ob.data.materials:
        tree = m.node_tree
        node = tree.nodes.get("atlas") or tree.nodes.new("ShaderNodeTexImage")
        node.name, node.image = "atlas", atlas
        tree.nodes.active = node

bake = scene.render.bake
bake.margin, bake.use_clear = 6, True
LIGHT = {"DIRECT", "INDIRECT"}


def select(names):
    bpy.ops.object.select_all(action="DESELECT")
    for n in names:
        objects[n].hide_set(False)
        objects[n].select_set(True)
    bpy.context.view_layer.objects.active = objects[names[0]]


def denoise(group):
    """Draws the atlas on a flat sheet, so Cycles' own denoiser cleans it."""
    s = bpy.data.scenes.new("sheet")
    bpy.ops.mesh.primitive_plane_add(size=1)
    sheet = bpy.context.object
    scene.collection.objects.unlink(sheet)
    s.collection.objects.link(sheet)
    m = bpy.data.materials.new("sheet")
    m.use_nodes = True
    n = m.node_tree.nodes
    n.clear()
    t, e, o = n.new("ShaderNodeTexImage"), n.new("ShaderNodeEmission"), n.new("ShaderNodeOutputMaterial")
    t.image, t.interpolation = atlas, "Closest"
    m.node_tree.links.new(t.outputs[0], e.inputs[0])
    m.node_tree.links.new(e.outputs[0], o.inputs[0])
    sheet.data.materials.clear()
    sheet.data.materials.append(m)
    cam = bpy.data.objects.new("c", bpy.data.cameras.new("c"))
    cam.data.type, cam.data.ortho_scale, cam.location = "ORTHO", 1, (0, 0, 1)
    s.collection.objects.link(cam)
    s.camera = cam
    s.render.engine = "CYCLES"
    s.cycles.samples, s.cycles.use_denoising, s.cycles.pixel_filter_type = 1, True, "BOX"
    s.cycles.denoiser = "OPENIMAGEDENOISE"
    s.render.resolution_x = s.render.resolution_y = SIZE
    s.view_settings.view_transform = "Raw"
    s.render.image_settings.file_format = "OPEN_EXR"
    s.render.filepath = os.path.join(OUT, f"light-{group}.exr")
    bpy.ops.render.render(write_still=True, scene=s.name)
    bpy.data.scenes.remove(s)


for group in ("cool", "warm", "holo"):
    t0 = time.time()
    lights.only((group,))
    scene.cycles.samples = SAMPLES
    bake.target = "IMAGE_TEXTURES"
    select(SURFACES)
    bpy.ops.object.bake(type="DIFFUSE", pass_filter=LIGHT)
    denoise(group)
    bake.target = "VERTEX_COLORS"
    scene.cycles.samples = 64
    for name in points:
        select(["probe-" + name])
        bpy.ops.object.bake(type="DIFFUSE", pass_filter=LIGHT)
        data = objects["probe-" + name].data.color_attributes["light"].data
        px = np.empty(len(data) * 4, np.float32)
        data.foreach_get("color", px)
        result[f"{name}_{group}"] = px.reshape(-1, 24, 4)[..., 0].mean(1)
    print("BAKED", group, round(time.time() - t0, 1), "s", {k: float(np.median(v)) for k, v in result.items() if k.endswith(group)}, flush=True)
np.savez(os.path.join(OUT, "baked.npz"), **result)
for name in points:
    bpy.data.objects.remove(objects["probe-" + name], do_unlink=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "baked.blend"))
