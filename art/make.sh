#!/bin/sh
# Rebuilds public/hall from nothing: models, textures, light, then web files. About four minutes on an M4.
# Needs Blender 5.3 and cwebp. Usage: sh art/make.sh [work folder] [lightmap size] [samples]
set -e
cd "$(dirname "$0")/.."
out=${1:-art/out}
run() { blender -b "$@"; }
mkdir -p "$out"
run --factory-startup --python-exit-code 1 -P art/build.py -- "$out"
run --factory-startup --python-exit-code 1 -P art/textures.py -- "$out"
run "$out/hall.blend" --python-exit-code 1 -P art/bake.py -- "$out" "${2:-2048}" "${3:-192}"
run "$out/baked.blend" --python-exit-code 1 -P art/pack.py -- "$out" public/hall
