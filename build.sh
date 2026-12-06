#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 4 ]]; then
  printf 'Usage: bash build.sh METALIO_CHECKOUT PASSPORT_CHECKOUT PASSPORT_RELEASE OUTPUT_DIR\n' >&2
  exit 2
fi

source_dir=$1
passport_source=$2
passport_release=$3
output_dir=$4
root_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
site_dir="$root_dir/site"
metalio_dir="$output_dir/metalio-e-ink4-plus"
passport_dir="$output_dir/folotoy-ai-passport"

mkdir -p "$metalio_dir/sim"
cp -R "$site_dir/." "$output_dir/"
cp -R "$source_dir/pages/." "$metalio_dir/"
patch -t -p1 -d "$metalio_dir" < "$root_dir/tools/metalio/community.patch"
cp -R "$source_dir/sim/." "$metalio_dir/sim/"
cp "$source_dir/sim/play.html" "$metalio_dir/sim/index.html"
python3 "$source_dir/tools/assets/build_official_sim.py" "$metalio_dir/official-simulator.js"
GITHUB_REPOSITORY=vangie/valet-e-ink4-plus python3 "$source_dir/tools/pages/fetch_firmware.py" "$metalio_dir"
bash "$root_dir/tools/build-passport.sh" "$passport_source" "$passport_release" "$passport_dir" "$metalio_dir"
touch "$output_dir/.nojekyll"
