"""Packs a baked place for the web. blender -b <out>/baked.blend -P art/pack.py -- <out> <site folder>

<place>.bin   geometry, small integers, described by <place>.json
<place>-rest.bin   the same for plants, railings, small things and the wall with the entrance, which the first lines on the screen do not need
*.webp     one grey image per light group; the small ones are for phones. The hall also has the concrete that
           every place is made of, and the leaves
Light is stored as (value / scale) ^ (1 / 3), which keeps dark corners smooth in 8 bits.
"""
import json, os, subprocess, sys
import bpy
import numpy as np

args = sys.argv[sys.argv.index("--") + 1:]
OUT, SITE = (os.path.abspath(a) for a in args[:2])
os.makedirs(SITE, exist_ok=True)
BAKED = np.load(os.path.join(OUT, "baked.npz"))
GROUPS = ("cool", "warm", "holo")
PLACE = bpy.context.scene["place"]
# Pixels of the light of the moon and of the lamps, and as many less for phones.
SHARP, SOFT = {"hall": (1536, 1024), "archive": (1024, 1024), "shaft": (512, 1024), "dispatch": (768, 1024), "station": (768, 1024), "vault": (768, 1024), "workshop": (768, 1024), "surface": (640, 512)}[PLACE]
building, rest, parts, light = bytearray(), bytearray(), {}, {}


def pixels(path):
    img = bpy.data.images.load(path)
    img.colorspace_settings.name = "Non-Color"
    w, h = img.size
    px = np.empty(w * h * 4, np.float32)
    img.pixels.foreach_get(px)
    return px.reshape(h, w, 4)


def webp(name, px, quality, resize=None):
    """Grey or RGB array, bottom row first, to webp."""
    a = (np.clip(px[::-1], 0, 1) * 255 + 0.5).astype(np.uint8)
    if a.ndim == 2:
        a = np.repeat(a[..., None], 3, 2)
    tmp = os.path.join(OUT, name + ".ppm")
    with open(tmp, "wb") as f:
        f.write(b"P6\n%d %d\n255\n" % (a.shape[1], a.shape[0]) + a.tobytes())
    size = ["-resize", str(resize), str(resize)] if resize else []
    subprocess.run(["cwebp", "-quiet", "-m", "6", "-sharp_yuv", "-q", str(quality), *size, tmp, "-o", os.path.join(SITE, name + ".webp")], check=True)
    os.remove(tmp)


for g in GROUPS:
    v = np.maximum(pixels(os.path.join(OUT, f"light-{g}.exr"))[..., 0], 0)
    scale = float(np.percentile(v[v > 0], 99.7))
    light[g] = round(scale, 5)
    # The lamps and the system are close and soft. The beam has edges, so it keeps more pixels.
    stored = np.clip(v / scale, 0, 1) ** (1 / 3)
    webp(f"light-{g}", stored, *((80, SHARP) if g == "cool" else (82, SOFT)))
    webp(f"light-{g}-small", stored, *((80, SHARP // 2) if g == "cool" else (82, SOFT // 2)))
    print(g, "scale", scale, "median", float(np.median(v[v > 0])))

if PLACE == "hall":
    tile = pixels(os.path.join(OUT, "concrete.png"))
    # Slope, colour, slope. The colour is in green, the channel that webp keeps sharpest.
    webp("concrete", tile[..., [0, 2, 1]], 75)
    # For phones. Their pictures have a third of the pixels, and no wall comes close enough to tell.
    webp("concrete-small", tile[..., [0, 2, 1]], 75, 512)
    leaf = pixels(os.path.join(OUT, "leaves.png"))
    # Even on sharp screens the leaves never show more than half of the drawn size.
    webp("leaves", np.concatenate([leaf[..., 0], leaf[..., 1]], 1), 70, 1024)
    webp("leaves-small", np.concatenate([leaf[..., 0], leaf[..., 1]], 1), 70, 512)


def steps(a):
    """16-bit numbers as steps from the row before, small ones first: 0, -1, 1, -2. Each column on its own,
    all low bytes and then all high bytes. Nothing is lost, and gzip halves the file. Read by src/hall/steps.ts."""
    a = a.reshape(len(a), -1).astype(np.int64)
    d = np.diff(a, axis=0, prepend=0).astype(np.int16).astype(np.int32)
    z = ((d << 1) ^ (d >> 15)).astype(np.uint16)
    return b"".join((column >> shift & 255).astype(np.uint8).tobytes() for column in z.T for shift in (0, 8))


def add(blob, values, dtype):
    a = np.ascontiguousarray(values, dtype)
    while len(blob) % 4:
        blob.append(0)
    at = len(blob)
    # Small numbers column by column: each kind of value compresses best among its own.
    blob.extend(steps(a) if a.itemsize == 2 else a.reshape(len(a), -1).T.tobytes())
    return [at, a.size]


def coarse(a, step):
    """Only multiples of this. They say the same in fewer bytes, where nobody can see the difference."""
    return np.round(np.asarray(a) / step) * step


def pack(name, position, corner, extra, grain=1):
    """position (n, 3) in web axes, corner (m, 3) triangles, extra {name: (array, dtype)}. Welds and indexes.
    grain: positions keep this many 512ths of a metre."""
    rows = np.concatenate([coarse(position * 512, grain)] + [np.asarray(a).reshape(len(position), -1) for a, _ in extra.values()], 1)
    unique, index = np.unique(rows, axis=0, return_inverse=True)
    # First use order: better for the GPU cache and for gzip.
    order = np.unique(index[corner.ravel()], return_index=True)[1]
    first = index[corner.ravel()][np.sort(order)]
    rank = np.empty(len(unique), int)
    rank[first] = np.arange(len(first))
    unique, index = unique[first], rank[index]
    blob = rest if name in ("front", "metal", "plants", "props") else building
    part = {"position": add(blob, unique[:, :3], np.int16)}
    k = 3
    for key, (a, dtype) in extra.items():
        w = 1 if np.ndim(a) == 1 else np.shape(a)[1]
        part[key] = add(blob, unique[:, k:k + w], dtype)
        k += w
    part["index"] = add(blob, index[corner.ravel()], np.uint16)
    parts[name] = part
    print(name, len(unique), "vertices", len(corner), "triangles")


web = lambda p: np.stack([p[:, 0], p[:, 2], -p[:, 1]], 1)


def corners(ob):
    """Every loop on its own: position, face normal, both UV layers, triangles over loops."""
    m = ob.data
    m.calc_loop_triangles()
    n = len(m.loops)
    vi = np.empty(n, int); m.loops.foreach_get("vertex_index", vi)
    co = np.empty(len(m.vertices) * 3, np.float32); m.vertices.foreach_get("co", co)
    tri = np.empty(len(m.loop_triangles) * 3, int); m.loop_triangles.foreach_get("loops", tri)
    normal = np.empty((n, 3), np.float32)
    for p in m.polygons:
        normal[p.loop_start:p.loop_start + p.loop_total] = p.normal
    uv = {}
    for layer in m.uv_layers:
        a = np.empty(n * 2, np.float32); layer.uv.foreach_get("vector", a)
        uv[layer.name] = a.reshape(-1, 2)
    return vi, web(co.reshape(-1, 3)[vi]), web(normal), uv, tri.reshape(-1, 3)


for name in ("room", "rig", "floor", "racks", "front"):
    if name not in bpy.data.objects:
        continue
    _, p, n, uv, tri = corners(bpy.data.objects[name])
    if PLACE == "surface" and name == "floor":           # a slope, not a floor: round, and with fewer corners
        m = bpy.data.objects[name].data
        n = np.array([v.normal for v in m.vertices], np.float32)[_]
        n = web(n)
    extra = {"normal": (np.round(n * 127), np.int8), "light": (np.minimum(coarse(uv["light"] * 65535, 8), 65535), np.uint16)}
    if name == "racks":
        extra["panel"] = (np.round(uv["panel"] * 512), np.int16)
    pack(name, p, tri, extra)

for name in ("metal", "plants", "props"):
    if name not in bpy.data.objects:
        continue
    vi, p, n, uv, tri = corners(bpy.data.objects[name])
    lit = np.stack([BAKED[f"{name}_{g}"][vi] / light[g] for g in GROUPS], 1)
    if PLACE == "surface":                               # faces that meet share their corners, and so the light there
        _, same = np.unique(np.round(p * 512), axis=0, return_inverse=True)
        same = same.ravel()
        lit = np.stack([(np.bincount(same, k) / np.bincount(same))[same] for k in lit.T], 1)
    extra = {"lit": (np.minimum(coarse(np.clip(lit, 0, 1) ** (1 / 3) * 255, 4), 255), np.uint8)}
    if name == "plants":
        extra["sprite"] = (np.round(uv["sprite"] * 255), np.uint8)
        extra["leaf"] = (np.round(np.stack([BAKED["plants_tone"][vi], BAKED["plants_sway"][vi]], 1) * 255), np.uint8)
    if name == "props":
        paint = np.empty(len(bpy.data.objects[name].data.vertices) * 4, np.float32)
        bpy.data.objects[name].data.attributes["paint"].data.foreach_get("color", paint)
        extra["paint"] = (np.round(paint.reshape(-1, 4)[vi] * 255), np.uint8)
    # A leaf may hang 4 mm beside its place. Railings may not, or they would bend.
    pack(name, p, tri, extra, 4 if name == "plants" else 1)

about = {"light": light, "parts": parts}
if "files_cool" in BAKED and PLACE != "archive":
    # One row for each box, in the order in which they matter. See write_boxes in kit.py.
    with open(os.path.join(OUT, "files.json")) as f:
        rows = np.array(json.load(f))
    x, y, z, w, h, d, deg, kind = rows.T
    assert rows[:, 3:6].max() <= 2.55, "a box is stored in centimetres, in one byte"
    light_ = np.stack([BAKED[f"files_{g}"].reshape(-1, 2) / light[g] for g in GROUPS], 2).reshape(-1, 6)
    columns = {
        "at": (np.stack([x, z, -y], 1) * 512, np.int16),
        "size": (np.stack([w, h, d], 1) * 100, np.uint8),
        "turn": (((deg + 180) % 360 - 180) * 64, np.int16),
        "kind": (kind, np.uint8),
        "light": (coarse(np.clip(light_, 0, 1) ** (1 / 3) * 255, 4).clip(0, 255), np.uint8),
    }
    about["boxes"] = {key: add(rest, np.round(a), dtype) for key, (a, dtype) in columns.items()}
    print("boxes", len(rows))
elif "files_cool" in BAKED:
    # One row for each file: bay, shelf, metres along it, how far out it stands, size, colour, light low and high.
    with open(os.path.join(OUT, "files.json")) as f:
        rows = np.array(json.load(f))
    x, y, z, w, h, _, deg, colour = rows.T
    out, side = np.radians(deg), np.radians(deg + 90)
    storey = np.floor(z / 3.5)
    light_ = np.stack([BAKED[f"files_{g}"].reshape(-1, 2) / light[g] for g in GROUPS], 2).reshape(-1, 6)
    columns = {
        "bay": ((deg + 108) / 18, np.uint8),
        "shelf": (np.round(storey * 5 + (z - 0.30 - storey * 3.5) / 0.65), np.uint8),
        "along": ((x * np.sin(side) + y * np.cos(side)) * 512, np.int16),
        "ahead": ((x * np.sin(out) + y * np.cos(out) - 12.7) * 200, np.uint8),
        "size": (np.stack([w, h], 1) * 256, np.uint8),
        "colour": (colour, np.uint8),
        "light": (coarse(np.clip(light_, 0, 1) ** (1 / 3) * 255, 4).clip(0, 255), np.uint8),
    }
    about["files"] = {key: add(rest, np.round(a), dtype) for key, (a, dtype) in columns.items()}
    print("files", len(rows))
for file, blob in (f"{PLACE}.bin", building), (f"{PLACE}-rest.bin", rest):
    with open(os.path.join(SITE, file), "wb") as f:
        f.write(blob)
with open(os.path.join(SITE, f"{PLACE}.json"), "w") as f:
    json.dump(about, f, separators=(",", ":"))
total = 0
for f in sorted(os.listdir(SITE)):
    s = os.path.getsize(os.path.join(SITE, f)); total += s
    print(f"{s/1024:8.1f} KB  {f}")
print(f"{total/1024:8.1f} KB  total")
