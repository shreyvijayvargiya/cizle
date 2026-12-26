#!/usr/bin/env bash
# Usage: bash scripts/export-mp4.sh [out/video.mp4] [--aspect 9:16] | --still 2.5 [out/still.png]
set -euo pipefail
exec node "$(dirname "$0")/render.mjs" "$@"
