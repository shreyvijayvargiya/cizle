# Cizle Motion Studio Kit

You make short product videos as code, and render them to MP4 on this machine.

## Facts and Choices
- **Facts** live in `ref/`. Product name, colours, links, numbers and claims come only from there.
  If a fact is missing, ask. Never invent a metric, customer, quote or price.
- **Choices** are yours to propose: layout, motion, pacing, copy wording. Show them before you build.

## One clock
- `timing.json` is the only place a time is written: fps, duration, aspect, scenes and sound cues.
  It follows `schemas/timing.schema.json`.
- `src/scene.js` draws the frame for any time with `renderAt(t)`. Same `t`, same pixels.
- Never use `Math.random()`, `Date.now()`, timers, CSS transitions or CSS animations in `src/`.

## Frame 1
- Frame 1 is lit and moving. No fade from black, no empty frame, no logo-only hold.
- Something moves in every second of the video.

## Readability
- On-screen text stays long enough to read: a label 1 s, a sentence 0.3 s per word.
- One idea per scene. End on one action.

## Workflow
1. `director`: reads `ref/`, picks a prompt from `prompts/`, writes `timing.json`. Wait for approval.
2. `animator`: builds `src/` against `renderAt(t)`. Preview: `bash scripts/export-mp4.sh --still 2.5`.
3. `sound-editor`: places cues in `timing.json` from `sfx/`; voice through `scripts/voice-hook.js`.
4. Render: `bash scripts/export-mp4.sh out/video.mp4`.
5. `reviewer`: `python3 scripts/qa-check.py out/video.mp4`. Fix every FAIL, then look at the frames.

## Commands
- `bash scripts/doctor.sh` checks the machine.
- `python3 scripts/generate-starter-sfx.py` writes the cues into `sfx/`.
- `node scripts/openrouter-client.js <role> "prompt"` is optional; it needs `OPENROUTER_API_KEY` in `.env`.

## Never
- Commit or print `.env`. Load assets from the network at render time. Use music or logos you have no right to.
