# Glossary explainer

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

**Goal:** an educational short that makes the viewer smarter about the space, and positions the product as the expert.

## Structure and motion
1. **Hook (2-3 s)** `title`: "3 terms every <audience> should know" or a confusing term as a question.
2. **3-4 terms (5-6 s each)** `glossary`: the term enters big first, then the plain-English definition (18 words or fewer), then an optional one-line example. Label them "Term 1/3".
3. **Tie-in (3-4 s)** `screenshot`: the product handling one of the terms.
4. **Outro (3 s)** `outro`: CTA.

## In each style
- **Clean:** large term, definition card beneath.
- **Clay:** the term is a big clay lettering block, the definition a soft card that rises beneath it.
- **Glass:** the term floats over the glow, the definition on a frosted card.
- **Isometric:** the term sits on a block; the definition unfolds on the block's side.
- **Hand-drawn:** a teacher at a whiteboard: the term is written, underlined, then explained. The best style for abstract ideas.
- **ASCII:** a man-page: `NAME`, `DESCRIPTION`, `EXAMPLE`.

## Rules
- Take terms from the brief's `glossary` (docs, blog posts, llms.txt). Define them in plain language, no jargon inside definitions.
- Each definition must be accurate for the general concept, not marketing copy.
- Order from most familiar to most advanced.
