# Quickstart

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

**Goal:** activation. A new user watches 30 seconds and does the first useful thing without reading the docs. Best embedded in onboarding emails, the docs home and the README.

## Structure and motion
1. **Promise (2-3 s)** `title`: "Your first <result> in 30 seconds".
2. **The steps (10-12 s)** `steps`: three or four short imperative steps. If a step is a command, follow it with a `code` scene (at most 14 lines, from CODE_FILES or the README).
3. **First result (4-5 s)** `screenshot`: what success looks like on screen, captioned "You should see this".
4. **Next step (3 s)** `bullets`: two follow-ups from the docs ("Add a teammate", "Connect GitHub").
5. **Outro (3 s)** `outro`: the docs URL, not a sales line.

## In each style
- **Clean:** steps beside real screens, code in a dark panel.
- **Clay:** big friendly numbered buttons, each one pressing in.
- **Glass:** a frosted terminal card over a soft glow.
- **Isometric:** the steps as a path of blocks leading to the result block.
- **Hand-drawn:** a numbered cheat sheet with the command underlined.
- **ASCII:** the real shell session: `$ npm i ...`, output lines typed in. The best style for developer tools.

## Rules
- Commands, flags and file names must be exactly as in the sources. Never invent a command or an option.
- Prefer the shortest path to a visible result, not the full feature tour.
- Say what the user should see at the end, so they know it worked.
