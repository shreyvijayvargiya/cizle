# Pitch teaser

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

**Goal:** make an investor, accelerator reviewer or partner want the full deck. Short enough to open from a cold email and rewatch.

## Structure and motion
1. **Problem (4 s)** `title`: one painful, specific problem, stated for the buyer ("Agencies lose deals in spreadsheets").
2. **Solution (4-5 s)** `title` then `screenshot`: the product in one line, then the best screen.
3. **Traction (5-6 s)** `stats`: two to four real numbers (users, repos, stars, revenue, growth) with exact labels. Numbers count up as they land.
4. **Proof (3-4 s, optional)** `quote`: one real customer or user quote.
5. **Where it goes (3-4 s, optional)** `timeline`: Now, Next, Later from the real roadmap.
6. **Outro (3 s)** `outro`: "Let's talk" and the contact URL from the sources.

## In each style
- **Clean:** investor-deck clarity, big numbers, calm pacing.
- **Clay:** approachable and human; works for consumer and prosumer products.
- **Glass:** premium and cinematic, big numbers on a dark glow. The default choice for AI products.
- **Isometric:** a growing stack of blocks as the traction visual.
- **Hand-drawn:** a founder sketching the thesis on a whiteboard.
- **ASCII:** a terminal dashboard: `metrics --now`.

## Rules
- Only numbers that appear in the sources, with the same wording. Never invent revenue, growth, market size, funding or customers. If the brief has no traction, show product proof (shipped features, stars, usage) and say nothing about money.
- No claims of being "the first" or "the only" unless a source says so.
- Never state an ask amount or a valuation. The call to action is to get in touch.
