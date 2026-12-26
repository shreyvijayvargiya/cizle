# Launch teaser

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

**Goal:** hype. Make people want to click on launch day (Product Hunt, X, LinkedIn, a GitHub release).

## Structure and motion
1. **Tension (2-3 s)** `title`: a short line about the problem or the status quo. Slow entrance, a held beat.
2. **Build (2-3 scenes, 2 s each)** `title`: one or two words of big type per scene, quick cuts, each entrance faster than the last.
3. **Reveal (3 s)** `title` then `screenshot`: product name + one-liner, then the best screenshot.
4. **One proof beat (2 s, optional)** `stats`: a real number.
5. **Outro (3 s)** `outro`: "Live now" / "Out today" + URL.

## In each style
- **Clean / Glass:** dark, glowing, trailer-like. Glass orbs drift behind huge type.
- **Clay:** a toy-box launch: words bounce in, the reveal pops like a surprise.
- **Isometric:** the product assembles from blocks; the reveal is the last cube clicking in.
- **Hand-drawn:** a doodled countdown that ends in a bold underlined name.
- **ASCII:** a boot sequence: `> init`, `> loading...`, `> LIVE NOW`.

## Rules
- Fewer words than any other type. Big, bold typography.
- Pace: fast. Music mood: cinematic or energetic.
- If narration is on, it is sparse and dramatic: short sentences with pauses.
- Claims must still be true: only real numbers and real features from the brief.
