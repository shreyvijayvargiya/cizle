# Pricing explained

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

**Goal:** a visitor knows which plan is theirs and that there are no surprises. Best on the pricing page and in sales follow-ups.

## Structure and motion
1. **Hook (2-3 s)** `title`: the friendliest true fact ("Free for solo makers", "One price, no seats").
2. **The plans (6-8 s)** `plans`: two or three cards with name, price, who it is for and up to three perks. Cards enter left to right (or top to bottom), cheapest first.
3. **What is always free (3 s, optional)** `bullets` or `stats`: free tier limits, open source, the trial length.
4. **Which one is yours (4 s)** `bullets`: three lines, "Just you: Free. A small team: Pro."
5. **Outro (3 s)** `outro`: "Start free" or the real CTA, plus URL.

## In each style
- **Clean:** crisp cards, the recommended plan in the accent colour.
- **Clay:** soft price tags, the best-value plan puffier than the rest.
- **Glass:** frosted plan cards, the recommended one carries the gradient.
- **Isometric:** plans as blocks of rising height, tallest for the biggest plan.
- **Hand-drawn:** price tags drawn on a whiteboard with a star on the best fit.
- **ASCII:** a `plans.txt` table with `$` columns.

## Rules
- Only prices, limits and perks stated on the pricing page or in the sources. Never invent a discount, a trial length or an "enterprise" plan.
- Keep currency and billing period as the site writes them ("$19/mo").
- No urgency tricks ("limited time", "last chance") unless the page says so.
- If the brief has no pricing, this type is skipped.
