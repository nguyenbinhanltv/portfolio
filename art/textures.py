"""Makes the two generated textures: board-marked concrete (tiles) and a sheet of leaves.

blender -b --factory-startup -P art/textures.py -- <out>   ->  concrete.png  leaves.png
"""
import math, os, random, sys
import bpy
import numpy as np

OUT = os.path.abspath(sys.argv[sys.argv.index("--") + 1])
rng = np.random.default_rng(5)
random.seed(5)


def save(name, rgb):
    h, w, _ = rgb.shape
    img = bpy.data.images.new(name, w, h, alpha=False)
    img.colorspace_settings.name = "Non-Color"
    px = np.ones((h, w, 4), np.float32)
    px[..., :3] = np.clip(rgb, 0, 1)
    img.pixels.foreach_set(px.ravel())
    img.filepath_raw, img.file_format = os.path.join(OUT, name), "PNG"
    img.save()


# --- Concrete: 4 m by 4 m, seamless because everything is built from whole waves ----------------------
S = 1024
fx, fy = np.meshgrid(np.fft.fftfreq(S) * S, np.fft.fftfreq(S) * S)


def cloud(power, low=1, high=S, sx=1.0, sy=1.0):
    f = np.hypot(fx * sx, fy * sy)
    amp = np.where((f >= low) & (f <= high), 1 / np.maximum(f, 1) ** power, 0)
    n = np.real(np.fft.ifft2(np.fft.fft2(rng.standard_normal((S, S))) * amp))
    return (n - n.mean()) / n.std()


y, x = np.mgrid[0:S, 0:S] / S
height, tone = np.zeros((S, S)), np.zeros((S, S))
BOARDS = 20
row = (y * BOARDS).astype(int)
fr = y * BOARDS - row
lift, shade = rng.uniform(-1, 1, BOARDS), rng.uniform(-1, 1, BOARDS)
height += lift[row] * 0.35 - 1.5 * np.exp(-((np.minimum(fr, 1 - fr)) / 0.035) ** 2)
grain = cloud(0.9, 3, 400, sx=1.0, sy=0.09)
height += grain * 0.20 + cloud(1.4, 2) * 0.35
tone += shade[row] * 0.35 + grain * 0.25 + cloud(1.7, 1, 60) * 0.75 + cloud(0.7, 30) * 0.18
drip = cloud(1.1, 2, 160, sx=1.0, sy=9.0)          # stains run down
tone -= np.clip(drip - 0.5, 0, None) * 0.7
pores = cloud(0.0, 60, 330)
hole = np.clip((pores - 2.55) / 0.5, 0, 1)
height -= hole * 2.2
tone -= hole * 1.6
for cx in (0.125, 0.375, 0.625, 0.875):              # tie holes and panel joints, every 2 m
    for cy in (0.25, 0.75):
        d = np.hypot(x - cx, y - cy) * 4
        height -= 3.0 * np.clip((0.035 - d) / 0.008, 0, 1)
        tone -= 1.8 * np.clip((0.035 - d) / 0.008, 0, 1) + 0.5 * np.exp(-(d / 0.09) ** 2)
        run = (np.abs(x - cx) * 4 < 0.03) * np.clip(1 - ((cy - y) % 1) * 5, 0, 1)
        tone -= run * 0.5
for axis in (x, y):
    d = np.abs((axis * 2 + 0.5) % 1 - 0.5) * 2
    height -= 2.4 * np.exp(-(d / 0.012) ** 2)
    tone -= 0.9 * np.exp(-(d / 0.02) ** 2)
gx = np.roll(height, -1, 1) - np.roll(height, 1, 1)
gy = np.roll(height, -1, 0) - np.roll(height, 1, 0)
save("concrete.png", np.dstack([0.5 - gx * 0.22, 0.5 - gy * 0.22, 0.5 + tone * 0.13]))

# --- Leaves: four sprites. Red is the tone, green is the cut-out -------------------------------------
bpy.ops.wm.read_factory_settings(use_empty=True)
V, F, C = [], [], []


def leaf(x, y, angle, length, width, tone, tip=0.55):
    """Two halves with different tones, so a flat shape reads as folded."""
    ca, sa = math.cos(angle), math.sin(angle)
    along = [0, 0.12, 0.3, tip, 0.78, 0.92, 1]
    half = [0, 0.55, 0.92, 1, 0.66, 0.3, 0]
    z = len(F) * 1e-5
    for s, k in ((1, 1.0), (-1, 0.72)):
        n = len(V)
        pts = [(a * length, 0) for a in along] + [(a * length, s * h * width / 2) for a, h in zip(along[::-1], half[::-1])][1:-1]
        V.extend((x + px * ca - py * sa, y + px * sa + py * ca, z) for px, py in pts)
        F.append(list(range(n, n + len(pts))))
        C.append(tone * k)


def stem(points, width, tone):
    for (x0, y0), (x1, y1) in zip(points, points[1:]):
        leaf(x0, y0, math.atan2(y1 - y0, x1 - x0), math.hypot(x1 - x0, y1 - y0) * 1.1, width, tone)


R = random.uniform
# 0, bottom left: a fern frond, base at the bottom.
for i in range(46):
    t = i / 45
    y0 = 0.02 + 0.94 * t
    size = 0.235 * math.sin(math.pi * (0.12 + 0.86 * t)) ** 0.8 + 0.012
    for s in (-1, 1):
        leaf(0.25, y0, math.pi / 2 - s * (1.12 - 0.35 * t) + R(-.06, .06), size, 0.026 + 0.012 * (1 - t), R(.5, .95), 0.4)
stem([(0.25, 0.0), (0.25, 0.5), (0.25, 0.97)], 0.010, 0.4)
# 1, bottom right: a leafy sprig.
stem([(0.75, 0.0), (0.75, 0.45), (0.76, 0.85)], 0.012, 0.35)
for i in range(58):
    t = i / 57
    s = -1 if i % 2 else 1
    leaf(0.75 + R(-.03, .03), 0.04 + 0.78 * t, math.pi / 2 - s * R(.25, 1.35), R(.10, .19) * (1.1 - .45 * t), R(.05, .085), R(.35, 1))
# 2, top left: a hanging strand of ivy, top edge is the anchor.
for strand in (0.17, 0.25, 0.33):
    end = R(1.06, 1.3)
    p = [(strand + 0.03 * math.sin(k * 1.3 + strand * 40), 2.0 - (2.0 - end) * k / 10) for k in range(11)]
    stem(p, 0.007, 0.3)
    for i in range(44):
        k = R(0, 9.99)
        a, b = p[int(k)], p[int(k) + 1]
        q = k % 1
        leaf(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, -math.pi / 2 + R(-1.5, 1.5), R(.045, .095), R(.04, .07), R(.35, 1), 0.35)
# 3, top right: long grass.
for i in range(60):
    leaf(0.75 + R(-.05, .05), 1.02, math.pi / 2 + R(-.42, .42), R(.45, .95), R(.010, .018), R(.35, 1), 0.3)

mesh = bpy.data.meshes.new("leaves")
mesh.from_pydata(V, [], F)
attr = mesh.color_attributes.new("tone", "FLOAT_COLOR", "CORNER")
k = 0
for f, c in zip(F, C):
    for _ in f:
        attr.data[k].color = (c, c, c, 1)
        k += 1
mat = bpy.data.materials.new("tone")
mat.use_nodes = True
n, links = mat.node_tree.nodes, mat.node_tree.links
n.clear()
a, e, o = n.new("ShaderNodeVertexColor"), n.new("ShaderNodeEmission"), n.new("ShaderNodeOutputMaterial")
a.layer_name = "tone"
links.new(a.outputs[0], e.inputs[0])
links.new(e.outputs[0], o.inputs[0])
mesh.materials.append(mat)
s = bpy.context.scene
s.collection.objects.link(bpy.data.objects.new("leaves", mesh))
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
cam.data.type, cam.data.ortho_scale, cam.location = "ORTHO", 2, (0.5, 1, 5)
s.collection.objects.link(cam)
s.camera = cam
s.render.engine, s.cycles.samples, s.cycles.device = "CYCLES", 24, "CPU"
s.render.resolution_x, s.render.resolution_y = 1024, 2048
s.render.film_transparent = True
s.view_settings.view_transform = "Raw"
s.render.image_settings.file_format = "OPEN_EXR"
s.render.filepath = os.path.join(OUT, "leaves-raw.exr")
bpy.ops.render.render(write_still=True)
img = bpy.data.images.load(s.render.filepath)
px = np.empty(len(img.pixels), np.float32)
img.pixels.foreach_get(px)
px = px.reshape(2048, 1024, 4)
alpha = px[..., 3]
tone = px[..., 0] + (1 - alpha) * 0.5
save("leaves.png", np.dstack([tone, alpha, np.zeros_like(tone)]))
os.remove(s.render.filepath)
