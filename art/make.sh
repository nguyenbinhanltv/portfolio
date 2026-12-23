#!/bin/sh
# Rebuilds the places in public/hall from nothing: models, textures, light, then web files. About four
# minutes for each on an M4. Needs Blender 5.3 and cwebp.
# Usage: sh art/make.sh [place: hall, archive, dispatch, station, vault, workshop, shaft or surface] [work folder] [lightmap size] [samples]
set -e
cd "$(dirname "$0")/.."
place=${1:-hall}
out=${2:-art/out}/$place
run() { blender -b "$@"; }
mkdir -p "$out"
case $place in
  hall)
    run --factory-startup --python-exit-code 1 -P art/build.py -- "$out"
    run --factory-startup --python-exit-code 1 -P art/textures.py -- "$out"
    site=public/hall ;;
  *)
    run --factory-startup --python-exit-code 1 -P "art/$place.py" -- "$out"
    site=public/hall/$place ;;
esac
run "$out/$place.blend" --python-exit-code 1 -P art/bake.py -- "$out" "${3:-2048}" "${4:-192}"
run "$out/baked.blend" --python-exit-code 1 -P art/pack.py -- "$out" "$site"
