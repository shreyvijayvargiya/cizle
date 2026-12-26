# Metrics Counter Launch

## Fill these first
| Variable | Meaning |
|---|---|
| `{{PRODUCT_NAME}}` | Product or brand name |
| `{{TAGLINE}}` | One line, what it does |
| `{{BRAND_HEX}}` | Accent colour, e.g. #ff5c2b |
| `{{CTA_TEXT}}` | What the viewer should do next |
| `{{LOGO_PATH}}` | Path to the logo, e.g. ref/logo.svg |
| `{{ASPECT_RATIO}}` | 16:9, 9:16 or 1:1 (suggested: 16:9) |

## Project
Make a video for {{PRODUCT_NAME}} ({{TAGLINE}}) at {{ASPECT_RATIO}}. Accent {{BRAND_HEX}}, logo {{LOGO_PATH}}, final call to action "{{CTA_TEXT}}".
Read ref/brand.json for facts. Put every time in timing.json and draw each frame from `renderAt(t)` in src/. Frame 1 is lit and moving.

**Goal:** Big numbers count up around a product card as it lands, ending on one headline metric and the release name.

## Format
Aspect 16:9, 10 seconds, built with canvas and gsap as one self-contained HTML page that Claude writes from the prompt below.

## Structure and motion
1. **Product card lands (0-3 s)**: product card lands.
2. **Three metrics count up in turn (3-7 s)**: three metrics count up in turn.
3. **Headline metric holds with release name (7-10 s)**: headline metric holds with release name.

## Prompt
Create a 10-second widescreen animation at 1920x1080 as ONE self-contained HTML file using CSS and GSAP. One paused GSAP timeline plus small time-driven functions: no audio, no downloads, no user input. Hold the last frame at 10s.

Look: a deep indigo backdrop (#0C0B1E) with a soft violet radial glow and a faint dot grid. In the centre sits a 520x640px product card: 36px corner radius, a bright gradient header, a simplified interface of rows and a chart sparkline, and a long soft shadow. Use a bold geometric sans for numbers and a clean system sans for labels.

Timeline:
0s to 3s: the product card drops from above the frame, overshoots slightly, settles with a springy back.out(1.4) and then floats gently. Thin orbit rings appear behind it.
3s to 7s: the three figures from {{THREE_METRICS}} appear one after another around the card (left top, right middle, left bottom), about 1.2 seconds apart. Each sits in a frosted pill with a small label, and its number counts up from zero to its target over 1.4 seconds with an expo.out curve, then gives a small pulse.
7s to 10s: the card and the three pills slide and fade back while the headline figure "{{HEADLINE_METRIC}}" scales up in the centre to 220px, with a bright glow behind it. "{{RELEASE_NAME}}" fades up beneath it in 48px with wide letter spacing, and a thin accent line draws across under it.

Parameters: {{THREE_METRICS}} (three figures with labels), {{HEADLINE_METRIC}}, {{RELEASE_NAME}}

## Example values
- `{{THREE_METRICS}}`: 12,400 teams; 99.9% uptime; 4.8 rating
- `{{HEADLINE_METRIC}}`: 3x faster
- `{{RELEASE_NAME}}`: Release 2.0

## Rules
- Fill every {{placeholder}} with your own text before sending the prompt to Claude.
- The animation is driven by time only: no audio, no downloads, no user input.
