#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 2 ]]; then
  printf 'Usage: bash build.sh METALIO_CHECKOUT OUTPUT_DIR\n' >&2
  exit 2
fi

source_dir=$1
output_dir=$2
site_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/site
metalio_dir="$output_dir/metalio-e-ink4-plus"

mkdir -p "$metalio_dir/sim"
cp -R "$site_dir/." "$output_dir/"
cp -R "$source_dir/pages/." "$metalio_dir/"
cp -R "$source_dir/sim/." "$metalio_dir/sim/"
cp "$source_dir/sim/play.html" "$metalio_dir/sim/index.html"
python3 "$source_dir/tools/assets/build_official_sim.py" "$metalio_dir/official-simulator.js"
GITHUB_REPOSITORY=vangie/valet-e-ink4-plus python3 "$source_dir/tools/pages/fetch_firmware.py" "$metalio_dir"
touch "$output_dir/.nojekyll"
