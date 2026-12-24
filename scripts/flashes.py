"""Counts light flashes in a clip, because nothing on the site may flash more than three times a second.

    python3 scripts/flashes.py src/content/lab/*/play.mp4      (needs ffmpeg)

As WCAG 2.3.1 has it: a flash is a pair of opposite changes of a tenth of the relative luminance, whose darker
side is under 0.8. It counts when a quarter of any field a third of the screen wide and high does it together.
"""

import subprocess
import sys

WIDE, HIGH = 32, 18
FIELD = (10, 6)
MOST = 3


def luminance(byte):
    c = byte / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


LUMINANCE = [luminance(i) for i in range(256)]


def turns(values):
    """The frames at which one cell has changed its brightness enough, up and down in turn."""
    low = high = values[0]
    way, out = 0, []
    for t, v in enumerate(values):
        low, high = min(low, v), max(high, v)
        if way >= 0 and high - v >= 0.1 and v < 0.8:
            way, low = -1, v
            out.append(t)
        elif way <= 0 and v - low >= 0.1 and low < 0.8:
            way, high = 1, v
            out.append(t)
    return out


def most_flashes(frames, rate):
    cells = [turns([f[i] for f in frames]) for i in range(WIDE * HIGH)]
    worst = (0, 0)
    for start in range(max(1, len(frames) - rate + 1)):
        flashes = [sum(start <= t < start + rate for t in cell) // 2 for cell in cells]
        for y in range(0, HIGH - FIELD[1] + 1, 2):
            for x in range(0, WIDE - FIELD[0] + 1, 2):
                field = [flashes[(y + j) * WIDE + x + i] for j in range(FIELD[1]) for i in range(FIELD[0])]
                together = sorted(field, reverse=True)[len(field) // 4]
                worst = max(worst, (together, -start))
    return worst[0], -worst[1]


def read(path):
    ask = ["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=r_frame_rate", "-of", "default=nk=1:nw=1"]
    top, bottom = subprocess.run([*ask, path], capture_output=True, text=True, check=True).stdout.strip().split("/")
    small = ["-vf", f"scale={WIDE}:{HIGH}:flags=area,format=gray", "-f", "rawvideo", "-"]
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, *small], capture_output=True, check=True).stdout
    size = WIDE * HIGH
    frames = [[LUMINANCE[b] for b in raw[i : i + size]] for i in range(0, len(raw) - size + 1, size)]
    return frames, round(int(top) / int(bottom))


failed = False
for path in sys.argv[1:]:
    frames, rate = read(path)
    count, start = most_flashes(frames, rate)
    failed |= count > MOST
    print(f"{path}: at most {count} flashes a second, from {start / rate:.1f} s" + (" TOO MANY" if count > MOST else ""))
sys.exit(failed)
