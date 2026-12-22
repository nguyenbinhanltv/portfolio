"""Draft render of each light group from the site's camera. blender -b hall.blend -P art/preview.py -- <out>"""
import math, os, sys
import bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lights

out = os.path.abspath(sys.argv[sys.argv.index("--") + 1])
if not any("group" in o for o in bpy.context.scene.objects):
    lights.build()
lights.use_gpu(96)
s = bpy.context.scene
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
cam.location = (0, -12.9, 1.9)
lights.aim(cam, (0, 0, 3.5))
cam.data.sensor_fit, cam.data.angle = "VERTICAL", math.radians(52)
s.collection.objects.link(cam)
s.camera = cam
s.render.resolution_x, s.render.resolution_y = 1280, 764
s.cycles.use_denoising = True
s.view_settings.view_transform = "Standard"
s.view_settings.exposure = 1.0
for ob in s.objects:
    if ob.get("group") == "holo":
        ob.visible_camera = False
for g in ("cool", "warm", "holo"):
    lights.only((g,))
    s.render.filepath = f"{out}/preview-{g}.png"
    bpy.ops.render.render(write_still=True)
