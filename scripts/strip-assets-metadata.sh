#!/usr/bin/env bash
# Removes embedded metadata (EXIF, XMP, IPTC, ICC profile, etc.) from bundled images.
# Requires: brew install exiftool
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
IMG="$ROOT/assets/images"
if [[ ! -d "$IMG" ]]; then
  echo "Missing $IMG" >&2
  exit 1
fi
if ! command -v exiftool &>/dev/null; then
  echo "exiftool not found. Install: brew install exiftool" >&2
  exit 1
fi
exiftool -recurse -ext jpg -ext jpeg -ext png -ext webp -all= -overwrite_original "$IMG"
echo "Metadata stripped: $IMG"
