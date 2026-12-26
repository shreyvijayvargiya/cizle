# Cizle Motion Studio Kit v1

Make product videos as code with Claude Code, and render them to MP4 on your own machine.

## Needs
Claude Code, Node 22+, Python 3, ffmpeg (with libx264) and Google Chrome or Chromium. No npm install.
Built and tested on macOS. Linux should work with Chromium; on Windows use WSL.

## Quickstart
```bash
bash scripts/doctor.sh
python3 scripts/generate-starter-sfx.py
bash scripts/export-mp4.sh out/demo.mp4
python3 scripts/qa-check.py out/demo.mp4
```
Then put your facts in `ref/brand.json` and your logo in `ref/`, open the folder in Claude Code and say:

> Use the director agent. Make a 15 second launch video for my product from prompts/01-product-launch-demos/launch.md.

## Files
| Path | What it is |
|---|---|
| `CLAUDE.md` | The rules Claude Code follows |
| `.claude/agents/` | director, animator, reviewer, sound-editor |
| `ref/` | Your facts: brand, logo, house rules, tones |
| `timing.json` | The one clock: scenes and sound cues |
| `src/` | The template. `?t=2.5` shows one frame |
| `prompts/` | 30 prompts, see `prompts/README.md` |
| `sfx/`, `scripts/` | Sound cues, render, QA, voice, model routing |

## Good to know
- `bash scripts/export-mp4.sh --still 2.5 --aspect 9:16` renders one frame at another shape.
- Prompts are starting points: the video you get depends on the model, your facts and your edits.
- Three.js prompts ask you to vendor the library into your project; it is not included.
- Voice and model services are yours: your account, your key, their terms. See `.env.example`.
