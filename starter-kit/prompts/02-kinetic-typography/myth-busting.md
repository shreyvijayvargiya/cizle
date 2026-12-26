# Myth-busting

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

**Goal:** authority content. A viewer learns something that corrects a belief they held, and remembers who told them.

## Structure and motion
1. **Hook (2-3 s)** `title`: "3 myths about <topic>" or the most surprising myth as a statement.
2. **Three myths (6-7 s each)** `faq`: the question reads "Myth: ..." and the answer reads "Truth: ...", each answer 20 words or fewer. The myth card enters first, the truth card follows after a clear beat.
3. **Where the product fits (3-4 s)** `bullets`: how the product acts on the truth, in three short lines.
4. **Outro (3 s)** `outro`: CTA and URL.

## In each style
- **Clean:** myth in a muted card, truth in an accent card.
- **Clay:** the myth bubble pops, then gets squashed flat and replaced by the truth.
- **Glass:** the myth card blurs out as the truth card comes into focus.
- **Isometric:** a myth block is knocked off the stack and replaced.
- **Hand-drawn:** the myth is crossed out in ink, the truth written beneath. The classic look for this type.
- **ASCII:** `MYTH: ...` then `FACT: ...` typed in.

## Rules
- Myths must be real misconceptions that the sources address (blog posts, docs, FAQs, support copy). Never invent a strawman or put words in a competitor's mouth.
- Truths come from the sources, stated plainly with the number or the condition if one exists.
- Order from the most common myth to the most surprising.
