# How it works

## Fill these first
| Variable | Meaning |
|---|---|
| `{{PRODUCT_NAME}}` | Product or brand name |
| `{{TAGLINE}}` | One line, what it does |
| `{{BRAND_HEX}}` | Accent colour, e.g. #ff5c2b |
| `{{CTA_TEXT}}` | What the viewer should do next |
| `{{LOGO_PATH}}` | Path to the logo, e.g. ref/logo.svg |
| `{{ASPECT_RATIO}}` | 16:9, 9:16 or 1:1 (suggested: 9:16) |

## Project
Make a video for {{PRODUCT_NAME}} ({{TAGLINE}}) at {{ASPECT_RATIO}}. Accent {{BRAND_HEX}}, logo {{LOGO_PATH}}, final call to action "{{CTA_TEXT}}".
Read ref/brand.json for facts. Put every time in timing.json and draw each frame from `renderAt(t)` in src/. Frame 1 is lit and moving.

**Goal:** remove the "this looks complicated" objection. A visitor leaves knowing exactly what they will do and what they get.

## Structure and motion
1. **Hook (2-3 s)** `title`: "<Result> in 3 steps" or "From <input> to <output> in a minute".
2. **The three steps (6-8 s)** `steps`: three numbered items, each a verb phrase of 5 words or fewer, plus an optional 8-word detail. They build one by one with the number badge first.
3. **Proof of step 1-3 (4 s each, optional)** `screenshot`: one real screen per step, captioned with the step number.
4. **The result (3 s)** `title` or `screenshot`: what the user ends up with.
5. **Outro (3 s)** `outro`: CTA and URL.

## In each style
- **Clean:** numbered list with a slow push on each screenshot.
- **Clay:** numbered clay buttons that press in one after another.
- **Glass:** frosted cards linked by a glowing line.
- **Isometric:** a staircase of blocks, step 1 at the bottom, the result on top.
- **Hand-drawn:** a numbered whiteboard flow with arrows drawn between steps.
- **ASCII:** `[1] [2] [3]` as a shell pipeline: `paste | pick | create`.

## Rules
- Steps come from the real flow in the sources (docs, README, onboarding copy). Never invent a step to reach three; two real steps beat three padded ones.
- Verbs first: "Paste your URL", not "URL input".
- If a step needs an install command or a code line, use the Quickstart type instead.
