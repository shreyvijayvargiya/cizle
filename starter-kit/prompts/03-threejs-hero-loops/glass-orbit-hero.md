# Glass orbit hero loop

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

**Goal:** Three frosted shapes orbit the logo on a dark stage.

## Scene
Three rounded glass solids (torus, icosahedron, capsule) orbit {{LOGO_PATH}} on a near-black stage, lit by a {{BRAND_HEX}} key light and a cool rim light. Headline {{PRODUCT_NAME}}, sub line {{TAGLINE}}.

## Loop rules
- Three.js in one self-contained page. Vendor the library locally; no CDN calls at render time.
- Exactly 8 seconds and seamless: every motion is a function of `(t % 8) / 8`, using full turns or sine waves so frame 0 equals frame 480.
- No `Math.random()` at render time: seed all positions once. No `requestAnimationFrame` clock: `renderAt(t)` draws the frame.
- Renderer with `preserveDrawingBuffer: true`, pixel ratio 1, fixed size for {{ASPECT_RATIO}}.
- End with "{{CTA_TEXT}}" only if this is used as a video, not as a website background.
