# cizle design spec

Status: proposed for sign-off. Visual board: [`screens.html`](screens.html) (open in a browser; desktop, tablet and mobile for home, gallery, prompt detail, sign-in wall).

Stack stays as it is: Vite, React 19, TanStack Router and Query, Tailwind v4 (`@theme inline`), shadcn-style components over Radix (`site/src/components/ui`), Hugeicons (`@hugeicons/core-free-icons` through `components/Icon.tsx`), Sonner toasts, Stack Sans fonts. **No visual redesign.** The existing look ("sheet and biro": white sheet, grey tiles, black ink, tiles separated by tone, never by lines) is coherent and stays. What this spec fixes is layout per device, behaviour for a cold visitor, and sizes for touch.

All token values below are read from `site/src/index.css`. If this file and the CSS disagree, the CSS wins and this file is wrong.

## 1. Principles

1. **The video is the product.** Every screen leads with a playing demo. Chrome stays quiet.
2. **Tone, not lines.** Separate areas with `--surface` / `--tile-2`. No borders except form fields (`--input`).
3. **One action per screen.** Copy prompt on a prompt, Browse on the hero, Continue with Google on the wall.
4. **A cold visitor is never stopped on arrival.** The wall appears on an action, not on page load.
5. **Same components everywhere.** A device changes layout, never the component.

## 2. Design tokens

### 2.1 Colour (semantic, light / dark)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--background` | `#ffffff` | `#0b0b0c` | Page sheet |
| `--surface` | `#f4f4f4` | `#151516` | Tiles, nav pills, code blocks (`.tile`) |
| `--tile-2` | `#e8e8e8` | `#212123` | Hover / pressed tile, accent surface |
| `--foreground` | `#111111` | `#f2f2f2` | Text |
| `--muted-foreground` | `#595959` | `#a3a3a8` | Secondary text |
| `--muted` | `#ededed` | `#1b1b1d` | Secondary button fill |
| `--input` | `#c9c9c9` | `#3b3b40` | Field borders only |
| `--primary` | `#18181b` | `#7c96ff` | Default button |
| `--field-1` / `-ink` | `#18181b` / `#fff` | `#7c96ff` / `#0b0b0c` | Accent tile, active nav, brand button |
| `--field-2` / `-ink` | `#111` / `#fff` | `#f2f2f2` / `#0b0b0c` | Ink tile |
| `--field-3` / `-ink` | `#dcdcdc` / `#111` | `#26262a` / `#f2f2f2` | Poster fallback, tan tile |
| `--ring` | `#71717a` | `#7c96ff` | Focus ring (2px, offset 2px) |
| `--success` | `#1d6b3a` | `#7ed49d` | Success |
| `--warning` | `#8a4b00` | `#e0a44f` | Warning |
| `--danger` | `#b3261e` | `#f08a80` | Destructive |

Contrast: `--muted-foreground` on `--background` ≈ 7:1 and on `--surface` ≈ 6.4:1 (both pass AA). The blue (`#7c96ff`) exists only in dark mode; light mode has no hue, so the demo videos carry all the colour. Keep it that way.

### 2.2 Type

| Role | Family | Size | Weight | Tracking | Line height |
|---|---|---|---|---|---|
| `.display` (hero) | Stack Sans Headline | `clamp(3.25rem, 11.5vw, 11.5rem)` | 300 | -0.04em | 0.92 |
| h1 / h2 / h3 | Headline | per page | 400 | -0.022em | 1 |
| `.statement` | Headline | 1.5rem (1.625rem ≥640) | 400 | -0.02em | 1.15 |
| Body (`--text-base`) | Stack Sans Text | 1.0625rem (17px) | 400 | normal | 1.55 |
| `--text-sm` | Text | 1rem | 400 | normal | 1.5 |
| `--text-xs` (floor) | Text | 0.8125rem (13px) | 400-500 | .005em | 1.4 |
| Mono | `ui-monospace` | .85em | 400 | normal | 1.55 |

Rules: nothing under 13px. Headline weights stay 300-400; never bold a display line. Use `text-wrap: balance` on headings (already global).

Page titles by device: Desktop 44-60px, tablet 40-54px, mobile 34-40px (use `clamp`, not breakpoints).

### 2.3 Space, radius, depth

| Token | Value | Notes |
|---|---|---|
| `--margin` | 16px | Page side padding, all devices (`.board`) |
| `--gap` | 8px | Grid and tile gap, all devices |
| `--radius-tile` | 14px | Tiles, hero, dialogs |
| Control radius | 8px (`rounded-lg`) | Buttons, fields, cards, nav pills |
| Pill radius | 999px | Chips, tags |
| `--shadow-1/2/3` | soft layered | Controls / menus / dialogs. Never a hard line. |
| `--glass` | `background 76% + transparent` | Sticky header and bottom bar, with `backdrop-blur` |

Z-index scale in use: sticky nav 40, skip link 60, dialogs and wall 70. Do not add new layers; reuse these.

### 2.4 Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.23,1,.32,1)` | Enter, press, lift, reveal |
| `--ease-in-out` | `cubic-bezier(.77,0,.175,1)` | Movement on screen |
| `--ease-drawer` | `cubic-bezier(.32,.72,0,1)` | Sheets and drawers |
| `.press` | 140ms, scale .97 on active | Every tappable |
| `.lift` | 220ms, -3px, **hover devices only** | Cards |
| `.reveal` | 450ms, 14px rise, 50ms stagger | Sections on enter |

Reduced motion already collapses all durations in `index.css`; keep it. Videos autoplay muted and loop only while on screen; the "Pause videos" control stays.

### 2.5 Breakpoints

Tailwind defaults: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`. The product has **three layouts**:

| Layout | Width | Nav | Filters | Grid columns |
|---|---|---|---|---|
| Mobile | < 768 | Logo, search icon, menu | Search + Filters button, chips row, bottom Sheet | 2 |
| Tablet | 768 - 1279 | Logo, search, menu | Search + Filters button (popover), chips row | 3 |
| Desktop | ≥ 1280 | Logo, nav pill, search ⌘K, theme, sign in | Left rail 230px + chips | 4 with rail, 5 without |

(The navbar today switches to the full nav at `lg` 1024; keep that, the gallery rail starts at `xl` 1280 so 1024-1279 uses the tablet filter pattern with the full nav.)

## 3. Components (shadcn variants, no new ones)

| Component | Spec |
|---|---|
| `Button` | Variants `default`, `brand`, `outline`, `secondary`, `ghost`, `danger`. 13px / 500. Heights `sm` 32, `default` 36, `lg` 40. **New for touch:** under `(pointer: coarse)` every button, field, chip and icon button is at least 44px tall (add a `touch` size or a `@media (pointer:coarse)` min-height in `index.css`, not per page). |
| `Input` / `Select` | 36px, `--input` border, 8px radius. 44px on touch. Font at least 16px on iOS to stop zoom on focus. |
| `PromptCard` | The video only, 8px radius, `.lift` on hover devices, Save overlay top right. Natural aspect (0.5-2) in masonry, 16/10 in fixed grids. Title lives in the dialog. |
| Chip (`CategoryChips`) | Pill, `--surface`, active `--field-1`. Horizontal scroll on mobile, no wrap, no scrollbar. |
| Dialog / Sheet | Desktop and tablet: centred dialog, 14-16px radius, `--shadow-3`. Mobile: full-screen sheet from the bottom (`--ease-drawer`), 44px close button, sticky bottom action bar. |
| Toast (Sonner) | Bottom right on desktop, bottom centre on mobile with safe-area offset (already set). |

### Icons

Hugeicons only, through `components/Icon.tsx`: default size 16, stroke 1.7. Sizes: 15 menu rows, 16 buttons, 17-20 standalone, 24 empty states. Icons never carry meaning alone on mobile: pair with text, or give `aria-label`. Do not mix other icon sets.

## 4. Screens

### 4.1 Home (`/`)

- Order: nav, hero (one real demo + "the prompt behind this video" + Copy / Open / Next), category chips, 24-card gallery preview, subscribe, footer.
- Hero height: desktop about 55% of viewport, tablet about 46%, mobile fills the first screen but the chips row must peek under it so the page reads as scrollable.
- Hero headline stays "The prompt library for creators". The CTA pair is Browse prompts (primary) and Get new prompts (secondary); on mobile only Browse is shown, Subscribe moves under the grid.
- Do not show Pro, Pricing or Films in nav while `premiumLaunched` is false.

### 4.2 Gallery (`/gallery`, `/videos`, `/images`)

- Header: page title, one-line sub, search + sort. Chips directly under (Video, Motion graphics, Explainers, 3D, Cinematic, ...).
- Desktop ≥ 1280: left rail (languages, tools, topics, countries, sort) in one `.tile`, 230px, sticky. Tablet: a single **Filters · n** button opening a popover. Mobile: **Filters** opens a bottom Sheet with the same fields and an Apply bar. **Replace the six stacked dropdowns** that currently push the first video below the fold on mobile.
- The count of active filters shows on the button. "Clear" lives in the sheet footer.
- Grid: masonry columns per section 2.5, 8px gap.

### 4.3 Prompt detail (`/prompts/$slug`)

- Desktop: two-column dialog (video 60%, panel 40%), prompt text in a `--surface` mono block, actions pinned to the bottom of the panel.
- Tablet: stacked dialog, video on top (about 40% of height), panel below.
- Mobile: full-screen sheet: video, title, creator and tags, prompt, **sticky bottom bar** with Copy prompt (flex 1, 44px), Save, Share. Respect `env(safe-area-inset-bottom)`.
- Keep: original post link, "Are you the creator and want this removed?", language chip.
- **This is the cold landing page from X, Reddit and search.** It must load fully for a guest: video, title, creator, the prompt text and a visible Copy button. See 4.4.

### 4.4 Sign-in wall (behaviour change)

Today `/gallery` opens the sign-in modal on first load (`Gallery.tsx` line 116 calls `openGate("see every prompt")` for any guest). A visitor from a shared link sees a wall before a single video.

New rule:

| Moment | Guest sees |
|---|---|
| Page load, any page | Content. No modal. |
| Cards 1-24 | Play, open, read the prompt |
| After card 24 | Inline locked tile in the grid ("See all 2,184 prompts", Continue with Google, 44px) with the next row softly blurred |
| Save, search, filters, Shuffle, Copy beyond the free allowance | Modal (existing `GateProvider`, "Free account, no card.") |
| Crawlers | Never gated (already so) |

Product decision for you to confirm: a guest on a **prompt detail page** can read the prompt and copy it (so shared links convert and rank), and the wall triggers on Save and on browsing. If you want Copy itself gated, the page still shows video, title, creator and the first lines of the prompt.

The modal keeps its current form: Create account / Sign in tabs, Google first, email below. On mobile the primary buttons are 44px.

### 4.5 Other pages

Docs, FAQ, Terms, Privacy, Rights, Refund use `.prose-cizle` / `.prose-docs` (68ch measure). `/login`, `/settings`, `/saved`, `/connect` reuse the same tiles and buttons. No new templates needed for launch.

## 5. Device behaviour matrix

| Concern | Mobile | Tablet | Desktop |
|---|---|---|---|
| Nav | Logo + search + menu (sheet) | Same as mobile | Full nav pill, ⌘K, theme, sign in |
| Card hover lift | Off (`hover: hover` only) | Off on touch | On |
| Video play | Only in view, muted, loop; tap card to open | Same | Same, plus hover keeps playing |
| Targets | 44px min | 44px min | 32-36px ok |
| Filters | Sheet | Popover | Rail |
| Detail | Full-screen sheet + sticky bar | Stacked dialog | Two-column dialog |
| Keyboard | n/a | n/a | `/` and ⌘K search, Esc closes, arrows move between prompts |
| Data | Posters first, video on view; respect `prefers-reduced-data` | Same | Same |

## 6. Accessibility floor

- One `h1` per page, skip link, focus ring on every control (2px, offset 2px, already global).
- Video has an `aria-label` ("Demo video: <title>"); decorative posters use `alt=""`.
- Never rely on colour alone for the active chip; it also gets the filled pill.
- Dialogs trap focus and return it on close (Radix already does).
- Targets 44px on touch; text at least 13px; body 17px.

## 7. Change list (design to code)

In order of launch impact:

1. Stop auto-opening the wall on `/gallery` load (`site/src/pages/Gallery.tsx:116`); add the inline locked tile after card 24.
2. Mobile and tablet filters: Filters button + Sheet / popover instead of six stacked selects (`FilterSidebar.tsx`, `Gallery.tsx`).
3. Touch sizing: 44px minimum under `(pointer: coarse)` in `index.css`.
4. Prompt detail on mobile: full-screen sheet with sticky bottom bar (`PromptDialog.tsx`).
5. Hide `/pro` from the navbar until Pro launches (`site/src/lib/config.ts`: filter it with `PREMIUM`).
6. Hero on mobile: single CTA, chips peeking under the hero.
7. Optional: `Share` button on the prompt detail (copy link, native share on mobile), since sharing is the distribution loop.

Nothing in this list changes tokens, fonts, icons or the component set.

## 8. Open decisions

1. Guest **Copy** on prompt pages: allowed (recommended for distribution) or gated?
2. Is 24 the right free allowance, or should it be 48 on desktop so the grid fills a big screen?
3. Do you want a dark-mode screenshot set before launch? The tokens exist; the board shows light only.
