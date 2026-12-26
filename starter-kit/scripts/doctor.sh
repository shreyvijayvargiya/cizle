#!/usr/bin/env bash
# Checks this machine can render the kit.
cd "$(dirname "$0")/.." || exit 1
fail=0
ok(){ echo "PASS  $1"; }
bad(){ echo "FAIL  $1"; fail=1; }
note(){ echo "NOTE  $1"; }
if command -v node >/dev/null && node -e 'process.exit(+process.versions.node.split(".")[0] >= 22 ? 0 : 1)'; then ok "node $(node -v)"; else bad "Node 22 or newer is needed"; fi
for t in ffmpeg ffprobe python3; do if command -v $t >/dev/null; then ok "$t"; else bad "$t not found"; fi; done
ffmpeg -hide_banner -encoders 2>/dev/null | grep -q libx264 && ok "ffmpeg has libx264" || bad "ffmpeg has no libx264"
chrome=""
for c in "${CHROME:-}" "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" /usr/bin/google-chrome /usr/bin/chromium /usr/bin/chromium-browser; do [ -n "$c" ] && [ -x "$c" ] && chrome="$c" && break; done
[ -n "$chrome" ] && ok "Chrome: $chrome" || bad "Chrome not found (set CHROME=/path/to/chrome)"
for f in CLAUDE.md timing.json ref/brand.json schemas/timing.schema.json src/index.html; do [ -f "$f" ] && ok "$f" || bad "$f is missing"; done
[ -f .env ] && ok ".env present" || note ".env not found (only needed for OpenRouter or a voice)"
ls sfx/*.wav >/dev/null 2>&1 && ok "sfx cues" || note "no cues yet: python3 scripts/generate-starter-sfx.py"
[ $fail -eq 0 ] && echo "Doctor: ready" || echo "Doctor: fix the FAIL lines"
exit $fail
