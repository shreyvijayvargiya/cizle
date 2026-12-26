# Phone Unboxing Reveal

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

**Goal:** A phone slides up from the bottom, tilts to face the viewer and its screen lights with the app's home view while a one-line promise types in above.

## Format
Aspect 9:16, 8 seconds, built with css and gsap as one self-contained HTML page that Claude writes from the prompt below.

## Structure and motion
1. **Phone rises and tilts into place (0-2 s)**: phone rises and tilts into place.
2. **Screen wakes with the app view (2-6 s)**: screen wakes with the app view.
3. **Promise line types in, soft glow pulse (6-8 s)**: promise line types in, soft glow pulse.

## Prompt
Create an 8-second vertical animation at 1080x1920 as ONE self-contained HTML file built with CSS and GSAP. Use a single GSAP timeline that autoplays on load. The animation must be driven only by time, with no audio, no downloads and no user input. Hold the final frame at 8s.

Look: a deep charcoal background (#0E0F13) with a faint radial vignette. Build the phone purely in CSS: a 520x1060px rounded rectangle with a 72px corner radius, a graphite bezel with a thin top-edge highlight, a pill camera cutout and a long soft drop shadow. The screen starts black. Use a rounded geometric sans throughout.

Timeline:
0s: The phone starts 900px below the frame inside a 1600px perspective, tilted at rotateX 35deg and rotateY -18deg. It rises with power3.out and untilts to face the viewer, settling with a gentle back.out(1.2) overshoot by 1.9s.
2s: The screen wakes. It flashes from black to {{BRAND_HEX}} over 0.4s. Then the home view assembles: a status bar, "{{PRODUCT_NAME}}" in bold at the top, a 2x3 grid of rounded tiles and a bottom tab bar. Each element fades up 30px with a 0.08s stagger on expo.out.
4s: Hold the view. The tiles breathe with a 1.5% sine scale loop and the phone floats 8px up and down.
6s: Above the phone, "{{TAGLINE}}" types in at about 22 characters per second, in white at 64px, with a blinking caret. When the line is complete, a soft {{BRAND_HEX}} glow pulses once behind the phone and the text (80px blur, opacity 0 to 0.6 to 0.3, sine.inOut).

Parameters: {{PRODUCT_NAME}}, {{TAGLINE}}, {{BRAND_HEX}}

## Example values
- `{{PRODUCT_NAME}}`: Tidy
- `{{TAGLINE}}`: Your whole week, sorted in one tap.
- `{{BRAND_HEX}}`: #5B6CFF

## Rules
- Fill every {{placeholder}} with your own text before sending the prompt to Claude.
- The animation is driven by time only: no audio, no downloads, no user input.
