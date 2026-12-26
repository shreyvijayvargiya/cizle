# Integrations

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

**Goal:** answer "does it work with my stack?" in 20 seconds. Strong for B2B pages where integration is a buying criterion.

## Structure and motion
1. **Hook (2-3 s)** `title`: "Works with <the 2-3 best-known tools>" or "Plugs into your stack".
2. **The names (6-8 s)** `bullets`: groups of up to four integration names per scene, in real spelling, grouped by purpose (Chat, Code, Data). Names enter in a quick stagger.
3. **The best one (4-5 s)** `screenshot`: the integration that matters most, with a caption naming what it does ("Deals post to Slack").
4. **Count (2-3 s, optional)** `stats`: "40+ integrations" only if the site says so.
5. **Outro (3 s)** `outro`: "See all integrations" and the URL.

## In each style
- **Clean:** neat grouped lists, the hero integration in a screenshot.
- **Clay:** name pills that pop in like building blocks, clicking together.
- **Glass:** frosted chips orbiting a central product card.
- **Isometric:** the product as the centre block with connector blocks attached around it.
- **Hand-drawn:** the product in the middle with arrows to each tool.
- **ASCII:** `connect --list` output.

## Rules
- Only integrations named on the site, in the docs or in the README. Never claim a connector exists because it is common.
- Use each tool's official name and capitalisation (GitHub, not Github).
- No logos are drawn; the names carry the scene.
