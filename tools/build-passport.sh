#!/usr/bin/env bash
set -euo pipefail

source_dir=$1
release=$2
output_dir=$3
shared_styles=$4
tools_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
repo=vangie/ai-passport-agent
stage=$(mktemp -d)
trap 'rm -rf -- "$stage"' EXIT
downloads="$stage/downloads"

mkdir -p "$downloads/release" "$downloads/history"
gh release download "$release" --repo "$repo" --dir "$downloads/release" \
  --pattern release-manifest.json --pattern '*.bin'
jq -e --arg tag "$release" --arg commit "$(git -C "$source_dir" rev-parse HEAD)" \
  '.tag == $tag and .commit_sha == $commit' "$downloads/release/release-manifest.json" >/dev/null

# Match the standalone studio's catalog for recognizing previously installed builds.
gh release list --repo "$repo" --exclude-drafts --exclude-pre-releases --limit 12 \
  --json tagName --jq '.[].tagName' > "$downloads/tags"
while IFS= read -r tag; do
  if [[ ! "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ || "$tag" == "$release" ]]; then continue; fi
  gh release download "$tag" --repo "$repo" --dir "$downloads/history/$tag" \
    --pattern release-manifest.json --pattern SHA256SUMS.txt --pattern '*.bin'
done < "$downloads/tags"

python3 "$source_dir/tools/web.py" firmware --from-release "$downloads/release" --release-history "$downloads/history"

# Apply the Valet presentation to a temporary copy of the pinned studio.
mkdir -p "$stage/web"
cp "$source_dir/web/"{index.html,package.json,package-lock.json} "$stage/web/"
cp -R "$source_dir/web/"{src,public} "$stage/web/"
(cd "$stage" && git apply "$tools_dir/passport/studio.patch")
cp "$tools_dir/passport/valet.css" "$stage/web/src/"
cp "$shared_styles/"{language-switch.css,project-link.css} "$stage/web/src/"
cp "$tools_dir/../site/"{community.css,community.js} "$stage/web/src/"
cp "$tools_dir/../site/assets/valet.png" "$stage/web/src/"
(
  cd "$stage/web"
  npm ci --ignore-scripts --no-audit --no-fund
  npm run build
)
python3 "$source_dir/tools/check_web_public.py" "$stage/web/dist" --require-firmware
mkdir -p "$output_dir"
cp -R "$stage/web/dist/." "$output_dir/"
