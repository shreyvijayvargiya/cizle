# Tips list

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

**Goal:** earn attention with something useful, then introduce the product as the shortcut. Ideal for Reels, Shorts and LinkedIn.

## Structure and motion
1. **Hook (2-3 s)** `title`: "5 mistakes teams make with <topic>" or "5 ways to <result> faster". Numbers work; vague promises do not.
2. **The tips (3-4 s each, 3 to 5 of them)** `bullets` or `title`: one tip per scene, 8 words or fewer, numbered "1/5". Each entrance is the same speed so the list has a beat.
3. **The shortcut (4 s)** `screenshot`: the product doing the tedious part for you, captioned with the outcome.
4. **Outro (3 s)** `outro`: CTA and URL.

## In each style
- **Clean:** a numbered card per tip, steady rhythm.
- **Clay:** numbered clay tiles that hop in one after the other.
- **Glass:** each tip a frosted card with a large number.
- **Isometric:** a staircase, one block per tip, the product on the top step.
- **Hand-drawn:** a numbered list written on a notepad, items underlined as they land.
- **ASCII:** a `tips.txt` printed line by line, then `> automate: product`.

## Rules
- Tips come from the brief's `blog_insights`, docs and FAQs. They must be accurate and actionable on their own, whether or not the viewer ever uses the product.
- No generic advice that any blog could have written ("communicate better"). Be specific to the domain.
- The product appears last, as the shortcut. Never make the tips a thin ad.
