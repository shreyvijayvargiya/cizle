# Problem to solution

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

**Goal:** a founder's default first video. The viewer recognises their own pain in 3 seconds and sees the way out in 15.

## Structure and motion
1. **The pain (3 s)** `title`: the most specific frustration from the brief, as a short line ("Deals die in spreadsheets").
2. **The cost (4 s)** `bullets`: three symptoms, 6 words each. Items enter one after another, a beat apart.
3. **The turn (2 s)** `title`: "Now: <product>" or the one-liner. The shortest scene; it should feel like a click.
4. **The after (6 s)** `comparison` with the columns "Before" and the product name (3 rows), or a `screenshot` of the fix with an outcome caption.
5. **Outro (3 s)** `outro`: CTA and URL.

## In each style
- **Clean:** dim, tense first half; the turn brightens the frame.
- **Clay:** the pain items sag in grey blobs; the product pops in colourful and puffy.
- **Glass:** the glow is cold for the pain and warms up on the turn.
- **Isometric:** a wobbling tower of blocks becomes a tidy flat stack.
- **Hand-drawn:** crossed-out scribbles, then a clean circled answer.
- **ASCII:** `ERROR` lines in the terminal, then `OK` after the product line.

## Rules
- Pains and outcomes come from the brief's `pains` and `features`. No invented statistics ("saves 10 hours a week" only if a source says so).
- The "before" is a real alternative (spreadsheets, manual process), never a named competitor unless the brief has competitor facts.
- Three bullets at most. If it needs a fourth, it is two videos.
