# Feature highlights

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

**Goal:** show as many genuinely useful features as possible without losing clarity.

## Structure and motion
1. **Hook (2 s)** `title`: "N things <product> does that <alternative> can't" or a sharp pain line.
2. **Features (3-4 s each, 3-5 of them)**: feature name as big on-screen text, plus the screenshot that shows it. Number them ("1/4", "2/4"...). Same length for every feature scene so the rhythm feels like a metronome.
3. **Tally (2-3 s, optional)** `stats`: only real numbers from the brief (integrations, speed, price).
4. **Outro (3 s)** `outro`: CTA.

## In each style
- **Clean:** screenshot per feature with a slow push; caption pill on top.
- **Clay:** each feature is a clay card that squashes in; the number badge rolls in first.
- **Glass:** a glass card per feature, the screenshot inside a frosted device; subtle parallax glow behind.
- **Isometric:** features as stacked blocks, the number on the top face; good for "N layers/modules" products.
- **Hand-drawn:** a numbered checklist that is drawn in, tick by tick; arrows point from the pain to the feature.
- **ASCII:** a terminal changelog: `[x] feature - benefit`, each line typed.

## Rules
- Pick features from the brief that have a visible screenshot first; skip ones you cannot show.
- Each caption pairs feature and benefit in 6 words or fewer ("Auto-sync, zero data entry").
- Keep a steady rhythm: every feature scene has the same length.
- No feature without a source in the brief.
