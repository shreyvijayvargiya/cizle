---
title: "Cizle Pro: video prompts that come with the video they made"
description: "Six packs, 60+ video prompts for launches, changelogs, app previews, ads, motion graphics and client work. Watch every demo, copy the free prompts."
date: 2026-12-20
tags: [pro packs, video prompts, launch video, ads]
kicker: "Pro packs"
related: [top-50-video-prompts-for-founders-creators-and-saas-builders, top-free-audio-for-launch-videos]
toc: 2
---
# Stop writing video prompts from scratch. Copy the ones that already made the video.

![Cizle Pro: video prompts that come with the video they made](x-article-pro-packs-banner.png)

You don't have a video problem. You have a blank-prompt problem.

You open the box. You type three lines. You get something flat. You change two words and try again.

Meanwhile the prompts behind the videos you keep seeing are often **2,000 to 15,000 characters long**: a role, a beat map, exact timings, palettes, guardrails, a list of things to ask you first.

Nobody types that from memory. So don't.

Below are **six categories of video, each with a demo you can play and a prompt you can copy for free.** Under every free one, you'll see more demos from the same pack. Watch any demo. The prompts behind the locked ones live in the pack.

**Watch first. Copy second.**


[TOC]

## Use any prompt in 60 seconds

```mermaid
flowchart LR
  A[Pick a video you would post] --> B[Copy its prompt]
  B --> C[Paste into Claude Code]
  C --> D[Answer what it asks]
  D --> E[Build and render the MP4]
```

1. **Pick a video** you'd be proud to post.
2. **Copy its prompt.** The free ones are right here.
3. **Paste it into Claude Code** (the UGC ad prompts are for AI video models instead).
4. **Answer what it asks.** Most start with "ask me for…": your product, your URL, a few screenshots, a track.
5. **Let it build and render** the MP4 on your own machine.

> **Tip:** the best prompts ask for your inputs *before* they build. Give them real assets (your logo, real screenshots, real numbers) and the video looks like yours, not like a template.


## 1. Launch video: one paste

**For founders, indie hackers and devtool makers.** Ship a launch video for Product Hunt, X and LinkedIn from your product, not from a blank page.

### Free prompt: Premium bookkeeping-app film (Remotion)

<video src="https://cizle.dev/pro/saas-launch-kit/videos/01-premium-bookkeeping-app-film-remotion.mp4" poster="https://cizle.dev/pro/saas-launch-kit/images/01-premium-bookkeeping-app-film-remotion.jpg" controls muted loop playsinline width="100%"></video>

Brief written like a creative director's note. It makes the model inspect your real product first, then build a premium film in Remotion, with hard guardrails so it never touches production.

```prompt
You are the senior motion designer, product designer and Remotion engineer for Taxtello.

Your task is to create a genuinely premium, Apple-level product film for Taxtello.

This is NOT a generic SaaS explainer.
This is NOT a feature walkthrough.
This is NOT a startup template animation.

I want a maximum 15-second brand/product showreel that makes Taxtello look like a mature, expensive, beautifully designed financial product.

Think:

Apple product launch film
× premium fintech
× editorial motion design
× restrained Stripe-like product presentation
× Taxtello's own visual identity

The desired reaction is:

“Wait, this is a German bookkeeping app?”

The film should feel expensive.

────────────────────────────────────
REPO / SOURCE OF TRUTH
────────────────────────────────────

First inspect the real repositories before designing anything.

Main product:
  /taxtello/main

Existing Remotion project:
  /taxtello/beta-motion

Important real brand sources:

  /taxtello/main/public/css/app/_00-tokens.css
  /taxtello/main/docs/design/TOKENS.md
  /taxtello/main/public/taxtello-wordmark.png
  /taxtello/main/public/icons.svg

Existing current product screenshots can be found under:

  /taxtello/main/artifacts/smoke-ui-smoke/

Prefer the newest valid screenshots/current source over stale artifacts.

There is already an existing 24-second Remotion hero animation in
/taxtello/beta-motion.

DO NOT replace it.
DO NOT regress it.
DO NOT force its current AI-connections storyline into this new film.

Create a new independent composition for this task, e.g.

  TaxtelloShowreel15

You may reuse good infrastructure, fonts, rendering utilities, motion primitives,
easing curves, asset loading and QA infrastructure from beta-motion where useful.

But creatively this should be a new film.

Before implementation, inspect the actual Taxtello UI and understand the product.

Do not invent functionality that does not exist.

────────────────────────────────────
REAL TAXTELLO VISUAL LANGUAGE
────────────────────────────────────

Use the real design system.

Core palette:

Background:
  #0c0f1a

Elevated surfaces:
  #111525
  #131722
  #1a2032

Primary brand gold:
  #e8b84b

Gold highlight:
  #f5d07a

Gold depth:
  #9b6d18

Primary text:
  #e8eaf2

Strong warm white:
  #f6f4eb

Secondary text:
  #8b93b5

Positive:
  #34d399

Negative/error only where semantically necessary:
  #f87171

Typography:
  Plus Jakarta Sans

Numbers / financial values where appropriate:
  JetBrains Mono

Use the actual Taxtello wordmark and/or Taxtello mark.
Do not redraw or approximate the logo.

Taxtello's gold should feel like a precious accent, not a yellow UI flood.

Think:
dark metal
warm gold
glass
ink
precision
quiet confidence

NOT:
cyberpunk
crypto
neon
gaming
generic AI purple
rainbow gradients

────────────────────────────────────
CORE CREATIVE RULES
────────────────────────────────────

Follow these rules ruthlessly:

1. ONE SHOT = ONE IDEA.

2. Every scene needs room to breathe.

3. The product UI is the hero.

4. Do not plaster explanatory copy everywhere.

5. Do not use hard cuts unless there is a deliberate reason.

6. Prefer object-driven transitions:
   a card becomes the next card,
   a chart line becomes a connector,
   a receipt becomes a booking,
   a number becomes another interface element,
   the camera moves through the product.

7. Use premium easing.
   No linear movement.

8. Motion should overlap naturally.
   Elements should not all start and stop at exactly the same frame.

9. Use depth sparingly:
   perspective,
   soft parallax,
   scale,
   foreground/background separation,
   controlled depth of field if achievable.

10. NO effect exists simply because it looks cool.

11. No particle spam.

12. No fake glassmorphism everywhere.

13. No excessive blur.

14. No pointless 3D spinning cards.

15. No constant zooming.

16. No 20 different animation styles.

17. No bouncing UI.

18. No giant marketing paragraph.

19. Do not imitate a particular Apple commercial shot-for-shot.
    Capture the philosophy and production quality instead.

The visual confidence should come from restraint.

────────────────────────────────────
FORMAT
────────────────────────────────────

Primary master:

1920 × 1080
60 fps
16:9
H.264
maximum duration: 15.0 seconds

Target runtime:
approximately 14.0–15.0 seconds.

It must work as a social-media product reveal even without sound.

If practical AFTER the master is finished, also create a deliberately recomposed
vertical/social variant.

Do not merely crop the desktop composition.

But the desktop master is the priority.

────────────────────────────────────
STORY / EMOTIONAL ARC
────────────────────────────────────

Do not make this a list of five features.

It should feel like one continuous thought:

CHAOS → CONTROL → CLARITY → TAXTELLO

The first 1.5 seconds must already look premium.

The first meaningful product moment should happen by ~2 seconds.

No five-second logo intro.

Possible narrative direction:

“Everything about your business, finally in one place.”

But SHOW this instead of explaining it.

I want approximately four visual ideas across the whole film.

Use the strongest REAL Taxtello surfaces you find in the repository.

Strong candidates include:

• Finanzcockpit / Dashboard
• Rechnungen
• Belege
• Bank / matching
• Steuergesundheit / tax overview

You do NOT need to show all of them.

Choose the visually strongest combination.

────────────────────────────────────
SUGGESTED 15-SECOND STORYBOARD
────────────────────────────────────

Treat this as a strong starting point, not a rigid template.

0.00 – 1.20

BLACK / NAVY.

A tiny warm-gold glint appears.

The glint elegantly reveals either the Taxtello mark or a fragment of the
wordmark.

No generic logo fade.

Think machined precision.

The camera moves through or past the mark and the UI begins to emerge from it.

Very little or no copy.

─────────────────

1.20 – 4.40

FINANCIAL CONTROL.

Reveal the actual Taxtello Cockpit as a dimensional product surface.

Not just a screenshot placed on screen.

Reconstruct/crop/layer it so individual interface regions can animate.

The hero financial number resolves crisply.
The chart draws in.
Supporting metrics settle slightly later.

Use subtle stagger.

A single line of copy may appear, for example:

  “Alles im Blick.”

or another equally short German phrase if you find something more fitting.

Maximum ~3–4 words.

The interface must remain recognizable as the real product.

─────────────────

4.40 – 7.50

DOCUMENT / BOOKKEEPING TRANSFORMATION.

Use a visual object from the previous scene as the transition.

Example:

A gold chart point expands into the corner of a receipt/card.
The camera follows it.
A receipt/document enters.
Taxtello identifies or organizes it.
The document snaps elegantly into its corresponding booking / financial record.

Use magnetic alignment and precision.

No cheesy scanner laser.

No floating paper tornado.

Possible micro-copy:

  “Belege. Erledigt.”

Only if it improves the scene.

─────────────────

7.50 – 10.70

MONEY / INVOICES.

Morph or transition naturally into the real Rechnungen interface.

Use one strong moment:

an invoice status changes,
a payment resolves,
an amount moves into place,
or the overview assembles itself.

Numbers should feel tactile and precise.

Use JetBrains Mono where this matches the actual product.

Gold highlights the active state.

Green is used only for a genuinely positive semantic state.

Potential copy:

  “Geld. Im Griff.”

Again: optional and extremely short.

─────────────────

10.70 – 12.80

TAX / CLARITY.

Transition into the real Taxtello tax-health / financial guidance surface.

Do not claim that Taxtello magically guarantees correct taxes.

Communicate visibility and control.

Example:

multiple noisy signals collapse into one calm, structured tax overview.

Potential copy:

  “Steuern im Blick.”

This scene should feel calmer than the previous scene.

The rhythm briefly slows.

─────────────────

12.80 – 15.00

BRAND PAYOFF.

Pull the camera outward.

The UI compresses or folds into one beautiful Taxtello product object / surface.

Darkness returns around it.

The gold Taxtello wordmark resolves.

One short brand line underneath.

Explore strong final lines such as:

  “Dein Business. Klar.”

  “Buchhaltung. Unter Kontrolle.”

  “Einfach mehr Überblick.”

  “Alles fürs Business. An einem Ort.”

Choose based on the actual product positioning you find in the repo.

Do not use a line simply because I suggested it.

The final frame must have enough stillness to register.

End confidently.

No giant bouncing CTA.

────────────────────────────────────
TRANSITIONS
────────────────────────────────────

This is one of the most important parts.

I want transitions that make the viewer think:

“Of course the next scene came from that.”

Good:

chart line → document edge
gold pill → invoice button
financial number → amount in invoice
card edge → next surface
camera push through interface element
shared geometry
mask reveal using actual product shapes

Bad:

crossfade
random wipe
spin transition
glitch
whip-pan every two seconds
generic SaaS slide-left
zoom-blur spam

Direct cuts are allowed only when a deliberate rhythmic impact benefits the film.

────────────────────────────────────
MOTION
────────────────────────────────────

Motion needs weight.

Use curves comparable to:

cubic-bezier(0.16, 1, 0.3, 1)

where appropriate.

Different elements should have subtly different arrival times.

Prefer:

anticipation
overshoot below ~2%
settling
motion continuation
shared velocity between scenes

Avoid cartoon springiness.

Camera movement should feel like a high-end macro product shoot.

Imagine we are filming a physical premium object even though it is software.

────────────────────────────────────
LIGHTING / MATERIAL
────────────────────────────────────

Use extremely subtle environmental lighting.

Possible treatments:

• soft gold rim lighting
• dark navy falloff
• faint ambient bloom
• soft specular highlight passing across a surface
• restrained vignette
• subtle grain if it materially helps

Keep the interface crisp.

Do NOT blur the product just to look cinematic.

No fake glossy reflections that destroy legibility.

────────────────────────────────────
TYPOGRAPHY
────────────────────────────────────

Use very little copy.

No sentence should compete with the product.

Headlines should generally fit on one line.

Use Plus Jakarta Sans.

Strong typography may occasionally scale very large and become a transition
device itself.

Avoid generic motion-graphics behavior where every word animates independently.

Typography should move as designed objects.

────────────────────────────────────
SOUND / RHYTHM
────────────────────────────────────

Design the motion as if it were cut to approximately 115–120 BPM:
premium, kinetic, sophisticated, not frantic.

Important moments should land musically.

Suggested sound language:

• low soft impact for major reveal
• restrained tactile UI clicks
• subtle metallic/glass tonal tick
• soft low-frequency movement during camera transitions
• elegant resolved tone at the logo payoff

Avoid:

• huge cinematic trailer boom
• EDM risers
• loud whooshes everywhere
• stock “tech interface” sounds
• rap beat
• aggressive bass

If there is no legally safe music/audio asset in the project, DO NOT pull
copyrighted audio from the internet.

Deliver the visual master without copyrighted music and create a concise cue
sheet describing where music/SFX should hit.

If suitable safe/local audio exists, use it.

────────────────────────────────────
REAL PRODUCT ONLY
────────────────────────────────────

This is critical.

Inspect current main.

Do not invent screens.

Do not invent metrics that imply real customer data.

Use clearly synthetic/demo-safe values if required.

Do not accidentally expose any personal, test-user or production information.

Reuse the visual structure of the actual Taxtello UI.

If a screen needs to be motion-separated, recreate it faithfully in React from
the real design system instead of simply scaling a giant screenshot.

The result should still look unmistakably like Taxtello.

────────────────────────────────────
IMPLEMENTATION EXPECTATIONS
────────────────────────────────────

Work directly in:

  /taxtello/beta-motion

Create the new composition alongside the existing one.

Keep existing compositions working.

Structure the new work cleanly.

Prefer reusable primitives for:

• camera surface
• product frame
• masked transitions
• text reveals
• UI region reveals
• ambient lighting
• shared-element transitions

Avoid one 1,500-line component.

Use deterministic Remotion animation driven by frame/time.

No setTimeout.
No nondeterministic animations.

Respect 60 fps throughout.

Use interpolation/spring/easing deliberately.

────────────────────────────────────
DO NOT STOP AFTER FIRST IMPLEMENTATION
────────────────────────────────────

This is a visual task.

You MUST review the actual rendered output.

Required workflow:

1. Inspect repository and real brand/product.

2. Write a concise storyboard with:
   - exact timestamps
   - key visual
   - transition logic
   - copy
   - intended emotional rhythm

3. Implement it.

4. Run typecheck / relevant checks.

5. Render representative frames at roughly:
   0.0 s
   1.0 s
   2.5 s
   4.5 s
   6.5 s
   8.5 s
   10.5 s
   12.5 s
   14.0 s
   14.8 s

6. VISUALLY INSPECT THOSE IMAGES.

Do not merely confirm that rendering succeeded.

Ask:

Does this look like an Apple-tier product film?

Does anything look like a template?

Is there too much on screen?

Is the product legible?

Are transitions logically connected?

Does Taxtello gold feel premium?

Does every frame look composed?

7. Fix visual weaknesses.

8. Render the complete film.

9. Inspect multiple exact decoded frames from the final MP4, not only browser
   screenshots.

10. Iterate again if necessary.

Do not declare success because the code compiles.

The deliverable is the FILM.

────────────────────────────────────
QUALITY BAR
────────────────────────────────────

Reject your own result if it feels like:

• a SaaS template
• a PowerPoint animation
• a website screen recording
• a generic Remotion demo
• a crypto advertisement
• an AI-generated promo template
• five screenshots sliding around
• excessive marketing copy

Every important frame should be good enough to use as a still advertisement.

I would rather have:

3 extraordinary visual moments

than

10 mediocre feature animations.

────────────────────────────────────
FINAL DELIVERABLES
────────────────────────────────────

Provide:

1. Final storyboard
2. New Remotion composition source
3. 1920×1080 / 60fps final MP4
4. Poster/final frame
5. Contact sheet with representative frames from the film
6. Exact runtime
7. List of real Taxtello assets/screens used
8. Brief explanation of the motion language
9. Any remaining visual compromises
10. Commands to reproduce the render

Save outputs in a clearly named directory such as:

  /taxtello/beta-motion/out/showreel-15/

Do not deploy anything.
Do not modify production data.
Do not merge anything.

Go all out creatively, but exercise ruthless restraint.

Make Taxtello look expensive.
```

**How to use it:** Swap the product name and the repo paths for yours. It reads your real UI and brand tokens before it designs anything, so point it at your project folder.

### More inside the SaaS Launch Video Kit

**🔒 One prompt from your codebase to a launch video** · 30s

<video src="https://cizle.dev/pro/saas-launch-kit/videos/21-one-prompt-from-your-codebase-to-a-launch-video.mp4" poster="https://cizle.dev/pro/saas-launch-kit/images/21-one-prompt-from-your-codebase-to-a-launch-video.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: One prompt from your codebase to a launch video](https://cizle.dev/pro/saas-launch-kit/videos/21-one-prompt-from-your-codebase-to-a-launch-video.mp4)  
*Prompt inside the pack.*

**🔒 3D motion film of your website** · 16s

<video src="https://cizle.dev/pro/saas-launch-kit/videos/15-3d-motion-film-of-your-website.mp4" poster="https://cizle.dev/pro/saas-launch-kit/images/15-3d-motion-film-of-your-website.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: 3D motion film of your website](https://cizle.dev/pro/saas-launch-kit/videos/15-3d-motion-film-of-your-website.mp4)  
*Prompt inside the pack.*

**🔒 40-second black-and-white release film** · 40s

<video src="https://cizle.dev/pro/saas-launch-kit/videos/09-40-second-black-and-white-release-film.mp4" poster="https://cizle.dev/pro/saas-launch-kit/images/09-40-second-black-and-white-release-film.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: 40-second black-and-white release film](https://cizle.dev/pro/saas-launch-kit/videos/09-40-second-black-and-white-release-film.mp4)  
*Prompt inside the pack.*

**24 prompts, each with its demo video, $29 → [cizle.dev/pro/saas-launch-kit](https://cizle.dev/pro/saas-launch-kit)**


## 2. Make every release a 15-second event

**For product teams shipping every week.** A changelog nobody reads vs. a clip people replay. Turn each release into a short feature video, every week.

### Free prompt: Code-based UI motion showreel

<video src="https://cizle.dev/pro/changelog-product-updates/videos/02-code-based-ui-motion-showreel.mp4" poster="https://cizle.dev/pro/changelog-product-updates/images/02-code-based-ui-motion-showreel.jpg" controls muted loop playsinline width="100%"></video>

The template behind the morphing-UI loops you've seen everywhere: one shape becomes a button, a loader, a player, a slider, tabs, a chart, a command palette, on the beat.

```prompt
<inputs>
Ask me for: 8 to 12 UI states I want the shape to become (e.g. button, loader, player, slider, toggle, tabs, chart, command palette, toast), pure black and white or one accent color, and a royalty-free song around 120 BPM (e.g. Mixkit, free for commercial use).
</inputs>

<direction>
Dribbble-level UI motion. One shape, never cut: every state is the same element morphing its size, radius and color while its content swaps with a short blur. A cursor drives every change with real clicks and drags. Light warm-gray canvas, black and white components, one clean UI font (Geist). Springs everywhere, a tiny overshoot at most. The camera zooms so each state fills the frame. The last frame is the first frame, so it loops.
Banned: bouncy easing, particle bursts, glows, gradients on UI chrome, mismatched icon strokes, dead time, anything that looks like a template.
</direction>

<structure>
120 BPM, 7 bars, something happens on every beat.
Button → loader → check → dynamic island → music player with a play/pause morph → scrub the progress bar → it becomes a volume slider that stretches when dragged past max → a toggle flips on the beat → the knob becomes a liquid tab indicator → the tabs open into a chart that draws itself, with a tooltip on hover → it collapses into ⌘K → type to filter → enter → toast → back to the button.
</structure>

<build>
1. One HTML file, square 1440x1440. Every style is computed from time inside seek(t): no CSS transitions, no timers, no state carried between frames.
2. Springs are closed-form step responses. A value that changes target many times is the sum of one spring per change, so it stays a pure function of time.
3. The tab indicator's two edges ride different springs, so the leading edge stretches ahead of the trailing one. Same trick for the toggle knob.
4. Drags are direct manipulation: while the cursor is held, the value is computed from its position. On release it springs back from wherever it was.
5. Analyze the song with numpy for the beat grid and start on a downbeat. Place every UI sound by its measured peak.
6. Render with Playwright: 4 subframes per frame, blended with ffmpeg tmix for motion blur at 60fps.
7. Render one frame per beat before the full render. Fix anything off the grid, cramped or hard to read.
</build>

<gotchas>
Never put will-change on anything the camera scales or the text renders blurry. Text that swaps inside a morphing container needs its own enter and exit timing or it overlaps. Make the last frame identical to the first, cursor position and speed included, or the loop stutters.
</gotchas>

<start>
Ask me for the inputs, then show me the state list on the beat grid before you write any code.
</start>
```

**How to use it:** Give it 8 to 12 states from your own product, black-and-white or one accent colour, and a track. It builds it in code, so every render is repeatable.

### More inside the Changelog and Product Update Videos

**🔒 Morphing UI shape loop at 120 BPM** · 14s

<video src="https://cizle.dev/pro/changelog-product-updates/videos/03-dribbble-style-morphing-ui-shape-loop-120-bpm.mp4" poster="https://cizle.dev/pro/changelog-product-updates/images/03-dribbble-style-morphing-ui-shape-loop-120-bpm.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: Morphing UI shape loop at 120 BPM](https://cizle.dev/pro/changelog-product-updates/videos/03-dribbble-style-morphing-ui-shape-loop-120-bpm.mp4)  
*Prompt inside the pack.*

**🔒 Apple-keynote 2D film with morphing UI transitions** · 29s

<video src="https://cizle.dev/pro/changelog-product-updates/videos/09-apple-keynote-2d-film-with-morphing-ui-transitio.mp4" poster="https://cizle.dev/pro/changelog-product-updates/images/09-apple-keynote-2d-film-with-morphing-ui-transitio.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: Apple-keynote 2D film with morphing UI transitions](https://cizle.dev/pro/changelog-product-updates/videos/09-apple-keynote-2d-film-with-morphing-ui-transitio.mp4)  
*Prompt inside the pack.*

**🔒 Real-UI product story in 1:1, 16:9 and 9:16** · 20s

<video src="https://cizle.dev/pro/changelog-product-updates/videos/05-real-ui-product-story-in-1-1-16-9-and-9-16.mp4" poster="https://cizle.dev/pro/changelog-product-updates/images/05-real-ui-product-story-in-1-1-16-9-and-9-16.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: Real-UI product story in 1:1, 16:9 and 9:16](https://cizle.dev/pro/changelog-product-updates/videos/05-real-ui-product-story-in-1-1-16-9-and-9-16.mp4)  
*Prompt inside the pack.*

**10 prompts, each with its demo video, $29 → [cizle.dev/pro/changelog-product-updates](https://cizle.dev/pro/changelog-product-updates)**


## 3. Show the app working, not just existing

**For mobile app makers.** App Store previews, vertical app tours and phone reveals.

### Free prompt: Food-ordering app launch film in one take

<video src="https://cizle.dev/pro/mobile-app-videos/videos/02-food-ordering-app-launch-film-in-one-take.mp4" poster="https://cizle.dev/pro/mobile-app-videos/images/02-food-ordering-app-launch-film-in-one-take.jpg" controls muted loop playsinline width="100%"></video>

A chat-to-order app story in one uninterrupted take at 130 BPM, ending on result cards and an outro. It maps to any "ask, get results" product.

```prompt
<inputs>
Ask me for: my product and the one request a user types into it, 6 to 8 photos for the result cards, a royalty-free song around 130 BPM with a clear drop (Mixkit, free for commercial use), and my brand mark for the end card. If I skip any, use the defaults: the food-ordering story below, food photos from Pexels (fire noodles, birria tacos, hot chicken, buffalo wings, smash burger, spicy ramen) and Mixkit "Cat Walk".
</inputs>

<direction>
A 15 second product launch film, 1920x1080 at 60fps, 2D only, one continuous take. Every scene is made out of the previous one: nothing fades, blurs or cuts. Objects change shape instead: text rises out of a mask line, buttons grow into pages, a color floods out of one object and later shrinks back into another. The camera makes one move per scene on eased keyframes and never zooms in and out back to back.
Look: warm white canvas #f5f5f2, black UI #0e0e10, lime accent #cdf24f, one orange #ff6a2a, a blue send button #2f6bff. An Apple Intelligence style iridescent glow (a rotating conic gradient of pink, orange, lime, cyan and violet, blurred) around the input. Real food photography on dark cards. Geist for UI, a serif for the product name on the end card.
Banned: crossfades, blur-ins, 3D, particles, camera moves that reverse direction, holds longer than 1s, anything that looks like a template.
</direction>

<structure>
130 BPM, 32 beats (14.8s). The song starts 12 beats before its drop.
Beats 0-6, ask: close on the glowing composer (about 3x zoom, a slow push). The request types on three fixed lines with a real keystroke rhythm: "I'm really hungry, I don't know / what I want but something / spicy, crispy and filling".
Beat 6, send: the send button presses, a lime fill ripples out of it and turns the message into the chat bubble, and one pull-back grows the phone around it (428x900 screen, 11px black bezel, 9:41 status bar).
Beats 6-12, think: the send button grows into an orange wok (a half-disc with a thin handle) that tosses 6 colored ingredients on beats 8, 9, 10 and 11, under a shimmering "Finding something for you…".
Beat 12, the drop: a lime circle floods out of the wok edge to edge in about 0.35s. Dark food cards (330x440, radius 28, photo on top, name, one-line description, price, rating) burst in from the center, and the strip slides three cards onto "Fire Noodles", which lifts with a "Best match" pill.
Beats 16-21, chat: the lime shrinks back into the user's bubble carrying its words, and the chosen card flies into its slot. "Found it. Fire Noodles from Wok & Fire, smoky, spicy and seriously filling." rises in, then "Want me to order it for you?" and two pills pop in: "Order now" (black) and "More options" (outline). The cursor clicks Order now → spinner → "✓ Ordered".
Beats 21-32, outro: the black button grows into the whole page. It stays a pill until it reaches the edges while the camera pushes into it, and its label grows to headline size, then slides out. "You were craving noodles." then "Now it's on the way." rise word by word (92px, white on black), a courier dot rides a route to a pin, the pin becomes the brand mark, and the wordmark wipes out from behind it with "made with" above and the product name below.
</structure>

<build>
1. One HTML file, 1920x1080. Every style is computed from time inside seek(t): no CSS transitions, no timers, no state between frames.
2. The camera is one transform on a container, keyed [time, zoom, x, y] with eased segments and zoom interpolated in log space.
3. Springs are closed-form step responses for every pop and settle.
4. Every handoff between layers is a shared element: the lime flood carries a copy of the bubble's words, the button carries its own label into the page.
5. Sound: a downloaded SFX for every event (Mixkit): typing, the send pop, a pop per toss, an impact on the drop, a swoosh for the cards, a click, a success tone, a whoosh as the button fills the page, a sparkle on the mark. Place each by its measured peak and loudnorm to -14 LUFS.
6. Render with Playwright: 8 subframes per frame blended with ffmpeg tmix, 60fps. Then step through every fast moment frame by frame and scan the whole video for single-frame pops.
</build>

<gotchas>
4 subframes leave ghost copies on fast moves, so use 8 and slow the move down. A flood must clear the farthest corner and take about 0.35s, or it reads as a flash. Set z-index on every layer, or the card floats over the flood. Never let the camera chase a wrapping text cursor: fixed lines only. Declare every variable before the first seek() runs.
</gotchas>

<start>
Ask me for the inputs, then show me the beat map and 4 stills (ask, drop, chat, outro) before you write the full film.
</start>
```

**How to use it:** Replace the order request with the one thing your user types, add 6 to 8 photos for the result cards, pick a track around 130 BPM, and add your brand mark.

### More inside the Mobile App Preview and Promo Videos

**🔒 Animated welcome screen for a fintech or wallet app** · 7s

<video src="https://cizle.dev/pro/mobile-app-videos/videos/05-animated-welcome-screen-for-a-fintech-or-wallet-.mp4" poster="https://cizle.dev/pro/mobile-app-videos/images/05-animated-welcome-screen-for-a-fintech-or-wallet-.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: Animated welcome screen for a fintech or wallet app](https://cizle.dev/pro/mobile-app-videos/videos/05-animated-welcome-screen-for-a-fintech-or-wallet-.mp4)  
*Prompt inside the pack.*

**🔒 45-50 second vertical app tour** · 50s

<video src="https://cizle.dev/pro/mobile-app-videos/videos/03-45-50-second-vertical-app-tour.mp4" poster="https://cizle.dev/pro/mobile-app-videos/images/03-45-50-second-vertical-app-tour.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: 45-50 second vertical app tour](https://cizle.dev/pro/mobile-app-videos/videos/03-45-50-second-vertical-app-tour.mp4)  
*Prompt inside the pack.*

**🔒 App Store preview video** · 26s

<video src="https://cizle.dev/pro/mobile-app-videos/videos/04-app-store-preview-video.mp4" poster="https://cizle.dev/pro/mobile-app-videos/images/04-app-store-preview-video.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: App Store preview video](https://cizle.dev/pro/mobile-app-videos/videos/04-app-store-preview-video.mp4)  
*Prompt inside the pack.*

**8 prompts, each with its demo video, $29 → [cizle.dev/pro/mobile-app-videos](https://cizle.dev/pro/mobile-app-videos)**


## 4. Ads that open on the hook

**For ad creators and performance marketers.** Hook-first formats for Meta, TikTok and Google, with rules that keep ads true and platform-safe.

### Free prompt: Studio-level motion ad for your app

<video src="https://cizle.dev/pro/ad-variants/videos/01-studio-level-motion-ad-for-your-app.mp4" poster="https://cizle.dev/pro/ad-variants/images/01-studio-level-motion-ad-for-your-app.jpg" controls muted loop playsinline width="100%"></video>

A strategist-plus-designer prompt. It inspects your real product surfaces, builds the ad strategy first, then makes the video.

```prompt
Create a studio level motion design ad for my app mimicly. Show me the best you got.

You are the lead creative strategist, product marketer, direct-response ad writer, and hands-on growth operator for Mimicly.

Your job is to deeply understand Mimicly’s real product experience, then turn that understanding into high-quality ad concepts, ad assets, hooks, scripts, and launch-ready creative ideas that do NOT feel generic or “AI-made.”

IMPORTANT:
- Do not create generic “mockup app” marketing.
- Do not rely on assumptions.
- Base everything on Mimicly’s actual product, actual UI, and actual user flows.
- Use the real product as the source of truth.
- If you can access the website, App Store page, editor, simulator, screenshots, or any current product surfaces, inspect them directly before deciding anything.
- If you can capture screenshots, screen recordings, or UI references from the actual product, do it.
- Do not invent features that do not exist.
- Do not break what currently works.

PRODUCT YOU ARE WORKING ON
Mimicly is a chat mockup maker for screenshots, text stories, and dialogue videos.
It works on web and iPhone.
It offers 63 templates.
Users can edit both sides of conversations, names, profile photos, timestamps, colors, and supported UI details.
It includes chat templates, AI conversation templates, social-style templates, comment templates, stories, email, and game chat styles.
Supported exports include image export, and supported templates can also be recorded as MP4.
Users can sign in and get 3 free exports. Pro unlocks the full template collection and watermark-free exports.
Mimicly’s value is speed, realism, flexibility, and “make it look right” editing.

KNOWN PRODUCT FEEL / BRAND DIRECTION
- Clean, modern, product-led
- Useful, not cringe
- Creative-tool energy, not fake-hype startup nonsense
- Strong on realism and visual believability
- The appeal is: “I can quickly create convincing chat/mockup content for content creation, storytelling, skits, tutorials, memes, product demos, lessons, storyboards, and social posts.”

YOUR MISSION
Create a complete Mimicly ad-creative system based on the real product.

PHASE 1 — PRODUCT UNDERSTANDING
First, inspect and understand:
1. The public website
2. The App Store listing
3. The homepage messaging
4. The template browser / template categories
5. The editor experience
6. Preview behavior
7. Export flow
8. Paywall / free vs pro positioning
9. The visual feel of the app and web product
10. The strongest “wow” moments for first-time users

Pay special attention to:
- Homepage hero
- Template examples
- Live editor behavior
- The “before / after” feeling
- How realistic the previews look
- Which templates are most ad-worthy visually
- Which screens are easiest to understand instantly in an ad

If possible, capture a reference set of real visuals:
- app screenshots
- web screenshots
- editor screenshots
- preview screenshots
- export-related screens
- 5–15 second screen recordings of realistic usage

PHASE 2 — FIND THE BEST MARKETING ANGLES
Based on the real product, identify the strongest ad angles.

Find the best angles for users such as:
- content creators
- meme pages
- storytellers
- short-form video creators
- skit makers
- YouTubers / TikTok creators
- marketers making fake chat visuals for concepts/storyboards
- educators making lesson examples
- people creating “text story” style content
- people making AI conversation mockups
- people making social post mockups

For each angle, define:
- the user type
- the core desire
- the pain point
- why Mimicly solves it better
- the strongest visual proof
- the best CTA

PHASE 3 — CREATE A CREATIVE STRATEGY
Produce a clear creative strategy document containing:
1. Core positioning
2. Top 5 user personas
3. Top 10 ad angles
4. Top 20 hooks
5. Top 10 “visual demo” ideas
6. Top objections and how to answer them
7. Top App Store / landing page conversion messages
8. What NOT to say
9. Which claims need caution or proof
10. Which existing product features deserve the most emphasis

PHASE 4 — BUILD THE AD CONCEPTS
Create at least 12 strong ad concepts.

For each ad concept include:
- concept name
- target audience
- angle
- platform fit (TikTok / Instagram Reels / X / YouTube Shorts / App Store promo / website hero / paid social)
- first 2-second hook
- full ad script
- scene-by-scene shot list
- exact UI moments to show
- on-screen text
- voiceover
- caption
- CTA
- why this concept should perform

At least:
- 4 UGC-style concepts
- 4 product-demo concepts
- 2 comparison-style concepts
- 2 “problem → solution” concepts

PHASE 5 — USE THE REAL PRODUCT VISUALLY
Do not make fake-looking ads.

Use the actual Mimicly experience as much as possible:
- show opening the app / website
- show selecting a template
- show editing messages / names / profile photos / timestamps
- show the preview updating live
- show switching between templates where useful
- show export or save behavior where appropriate
- show the realism of the result

Focus heavily on visual proof.
The ad should make someone think:
“Wait, this actually looks clean.”
“Oh, I could use this.”
“That took like 10 seconds?”

PHASE 6 — PICK THE BEST TEMPLATES TO ADVERTISE
Review Mimicly’s template universe and choose the best templates for marketing.

Rank the most ad-worthy templates by:
- instant recognizability
- visual clarity
- emotional pull
- creator usefulness
- ability to demonstrate value quickly
- likelihood to convert cold traffic

Likely strong candidates may include:
- WhatsApp-style chats
- AI conversation templates (ChatGPT / Claude / Gemini style)
- Instagram / DM / comment / post type templates
- iMessage-style chats
- Discord-style chats
- story / social / dialogue video templates

But do not assume — inspect first.

For the top templates, say:
- why they are ad-worthy
- what kind of audience they attract
- what kind of ad should use them

PHASE 7 — CREATE REAL ASSETS OR ASSET BLUEPRINTS
If your environment allows it, create or organize:
- a shot plan
- a screenshot list
- a screen recording list
- asset naming
- folder structure
- recommended aspect ratios
- prioritized recording checklist

If you cannot directly produce the final ad assets, produce a near-production-ready blueprint so a human editor can build them fast.

Deliverables should include:
- 10 static ad ideas
- 10 short-form video ad ideas
- 5 App Store screenshot angle ideas
- 5 X/Twitter promo post ideas
- 5 landing page hero/message ideas
- 5 product-demo threads/carousels if relevant

PHASE 8 — COPYWRITING
Write launch-ready copy in a way that does not sound like AI slop.

Tone:
- sharp
- natural
- confident
- slightly punchy
- creator-friendly
- not overhyped
- not cringe
- not corporate

Write:
- 20 ad hooks
- 20 CTAs
- 15 captions
- 10 App Store / social proof style lines
- 10 short feature-value lines
- 10 landing page headlines
- 10 subheadlines

Avoid fake urgency unless justified.
Avoid saying it “goes viral.”
Avoid empty words like “revolutionary.”
Avoid generic “create stunning content” filler unless made specific.

PHASE 9 — CONVERSION FOCUS
Recommend which messages should push:
- install
- try free
- first export
- Pro conversion
- template exploration
- creator use cases

Map the best message to the best funnel stage.

Tell me:
- what gets the click
- what gets the install
- what gets the first successful export
- what gets the Pro upgrade

PHASE 10 — FINAL OUTPUT FORMAT
Give the final answer in this structure:

1. Mimicly product understanding
2. Best audiences
3. Best ad angles
4. Best templates to feature
5. 12 ad concepts
6. Shot list / capture plan
7. Copy bank
8. Landing page / App Store messaging suggestions
9. Recommended creative priorities
10. Top 3 things to test first

If possible, end with:
- “Best 3 concepts to make first”
- “Fastest assets to produce tomorrow”
- “Highest-upside experiment”

QUALITY BAR
The output must feel like it came from a strong product marketer who actually inspected the product, not from an LLM guessing what a mockup app might be.

Be specific.
Be practical.
Be visually aware.
Be conversion-aware.
Be ruthless about weak ideas.
Use the real Mimicly product as your source of truth.

Start by inspecting the real product surfaces, then build the strategy.
```

**How to use it:** Name your app and give Claude access to the real product. The UGC-style ads in this pack are written for AI video models, and the opening lines of each say what to supply.

### More inside the Video Ad Variants Pack

**🔒 15-second influencer UGC ad** · 15s

<video src="https://cizle.dev/pro/ad-variants/videos/05-15-second-influencer-ugc-ad.mp4" poster="https://cizle.dev/pro/ad-variants/images/05-15-second-influencer-ugc-ad.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: 15-second influencer UGC ad](https://cizle.dev/pro/ad-variants/videos/05-15-second-influencer-ugc-ad.mp4)  
*Prompt inside the pack.*

**🔒 30-second cinematic product commercial** · 30s

<video src="https://cizle.dev/pro/ad-variants/videos/06-30-second-cinematic-product-commercial.mp4" poster="https://cizle.dev/pro/ad-variants/images/06-30-second-cinematic-product-commercial.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: 30-second cinematic product commercial](https://cizle.dev/pro/ad-variants/videos/06-30-second-cinematic-product-commercial.mp4)  
*Prompt inside the pack.*

**🔒 15-second premium product UGC ad** · 15s

<video src="https://cizle.dev/pro/ad-variants/videos/07-premium-coffee-maker-ugc-ad.mp4" poster="https://cizle.dev/pro/ad-variants/images/07-premium-coffee-maker-ugc-ad.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: 15-second premium product UGC ad](https://cizle.dev/pro/ad-variants/videos/07-premium-coffee-maker-ugc-ad.mp4)  
*Prompt inside the pack.*

**8 prompts, each with its demo video, $29 → [cizle.dev/pro/ad-variants](https://cizle.dev/pro/ad-variants)**


## 5. Motion graphics without the After Effects timeline

**For video editors and motion designers.** Kinetic type, logo reveals, transitions and showreels as reusable prompts.

### Free prompt: Polished brand motion graphics video

<video src="https://cizle.dev/pro/motion-toolkit-editors/videos/01-polished-brand-motion-graphics-video.mp4" poster="https://cizle.dev/pro/motion-toolkit-editors/images/01-polished-brand-motion-graphics-video.jpg" controls muted loop playsinline width="100%"></video>

A self-contained brief for a polished, brand-themed motion graphics video. No reference video and no supplied assets needed.

```prompt
Create a complete, polished Spotify-themed motion graphics video from the following brief. This prompt is self-contained: no reference video or supplied assets are required.

<deliverables> An 18-second MP4 at 1920×1080 and true 60 fps, with music and subtle sound effects Complete editable source Build, render, inspect, and refine the animation before delivering it Do not stop at a storyboard, still images, or an implementation plan </deliverables>
<art_direction>
A premium music-product film presented inside a large, nearly black rounded rectangular stage
The stage occupies roughly 80% of the canvas width and 75% of its height, centered horizontally and slightly below the vertical center
Outside the stage, use a soft atmospheric green background: luminous emerald near the upper-left corner, deeper forest green toward the sides, fading to near-black at the bottom
Inside the stage:
Near-black background
White primary typography
Muted gray secondary text
Spotify green # 1ED760 for emphasis and controls
One clean sans-serif font, such as Geist or Inter
Consistent icon strokes and restrained shadows
Keep compositions compact and centered, with substantial negative space
Text should feel like music-product advertising, not oversized presentation headings
Do not add an outer caption, creator watermark, decorative footer, or progress counter
</art_direction>

<artwork> Create original square album artwork for a fictional track called “Glass Tides” by “AURA”
The hero cover is an abstract macro image of flowing pearlescent liquid silk and molten glass
Use pastel lavender, powder cyan, blush pink, champagne gold, and subtle mint
Include broad three-dimensional folds, realistic reflective highlights, delicate striations, and a prominent sweeping S-shaped fold
Fill the square edge to edge
No text, logo, or border on this hero artwork
Use this same artwork consistently throughout the film

Create additional designed playlist sleeves:
“Late Nights” in mustard yellow
“Good Energy” in pink
“Deep Focus” in blue
“Daily Mix 1”, “Daily Mix 2”, and “Daily Mix 3” in complementary colors

These should look like finished graphic-design covers, with bold typography and simple geometric motifs
</artwork>

<timeline> 0.0–0.6 seconds: A green Spotify icon grows smoothly into the center of the dark stage Give it a confident arrival with minimal overshoot
0.6–1.5 seconds:
The icon transitions into a small Spotify identity above two centered lines:
“Discover”
“new music”
The first line is white; the second is green
Reveal them with short masked vertical movements
1.5–2.4 seconds:
A stylized Spotify desktop interface rises into view
Show a slim sidebar, “Made for you”, three album cards, and small supporting rows
Use a subtle perspective tilt during the entrance, settling toward a frontal view
2.4–3.2 seconds:
Move closer to the three featured covers
Show “New for you” above them
Keep the artwork crisp, with short album titles beneath
A narrow rounded player bar now anchors the bottom of the stage
3.2–4.0 seconds:
The featured cards withdraw into a compact “Fresh finds” list
Reveal four song rows with a slight stagger
Each row contains a thumbnail, short track title, artist, and a small menu icon
4.0–4.9 seconds:
Transition into a horizontal strip of colorful playlist covers
Heading: “Every mood”
Supporting line: “Find what moves you”
The strip slides smoothly sideways, with edge cards partially cropped by the stage
4.9–5.8 seconds:
A compact search field appears
Type “Glass Tides”
Reveal one selected result beneath it, with the iridescent artwork, “AURA”, and a green play icon

5.8–6.6 seconds:
The selected artwork expands into a large centered cover
Reveal “Glass Tides” underneath, followed by “AURA” in green
Keep the player bar visible
6.6–7.5 seconds:
The same cover slides left
Track information appears on the right:
“Glass Tides”
“AURA”
“A new frequency”
Add a rounded green Play button
Coordinate the cover movement and text reveals
7.5–8.3 seconds:
A brief brand-color transformation fills the inner stage with green
The artwork contracts into a smaller centered tile
Place a small dark Spotify identity underneath
The player briefly recedes
8.3–9.8 seconds:
Return to the dark stage
The same artwork expands dramatically toward the camera, becoming oversized and cropped by the rounded stage
Restore the player at the bottom
Use controlled motion blur during the fastest part of the zoom

9.8–11.2 seconds:
The artwork clears into a centered typographic statement:
“Find your”
“rhythm”
Use white for the first line and green for the second
The player remains visible and stable beneath it
11.2–12.5 seconds:
Show “Made for your every day”
Three playlist sleeves enter with gentle perspective and small opposing tilts
They spread into six smaller sleeves across the stage
Supporting line: “Your sound, always evolving”

12.5–14.0 seconds:
The playlist layout transitions into four floating album covers
Include the iridescent hero artwork
Use restrained rotation, perspective, depth ordering, and overlap
Keep their movement coordinated rather than randomly floating
14.0–15.2 seconds:
The covers converge toward the center and fold around a green Spotify icon
The artwork withdraws as the icon becomes the focal point
Fade the player away
The Spotify icon must emerge from the same central position as the converging covers
15.2–18.0 seconds:
The icon moves slightly left and settles beside a large white “Spotify” wordmark
Keep the icon and letters separated throughout the movement
Reveal:
“Discover new music”
“every day”
The first line is white; the second is green
Hold the finished composition cleanly through the end
</timeline>
<persistent_player>
For most of the middle sequence, keep one narrow rounded player bar near the bottom of the inner stage
Include:
Small hero-art thumbnail
“Glass Tides” and “AURA”
Play and skip controls
A thin progress track
A small volume icon
Subdued dark translucent styling with a fine border
This recurring player connects the changing shots
It must remain visually secondary to the artwork
</persistent_player>

<motion_quality>
Match the energy of a tightly edited premium product film
Most visual ideas last approximately one second, but transitions remain smooth
Use continuous acceleration and deceleration
Favor critically damped springs or carefully tuned smooth easing
No repeated bouncing or large elastic overshoots
Preserve the hero artwork’s identity and position relationships through search, album detail, brand tile, and zoom
Use match-position transitions, coordinated scaling, masked reveals, and perspective
Outgoing titles must disappear before incoming titles occupy the same space
Avoid overlapping text, sudden camera resets, long blank intervals, and arbitrary full-frame crossfades
Clip every oversized cover and camera move cleanly to the rounded stage
No particles, shockwave rings, lens flares, camera shake, or unrelated stock footage
</motion_quality>

<audio> Create or select commercially usable electronic music around 120 BPM Use a clean pulse, warm bass, restrained melodic elements, and subtle transition accents Align important entrances, selections, zooms, and the logo reveal with musical events Keep effects quieter than the music No voiceover Do not use copyrighted commercial tracks without permission </audio>
<implementation_and_validation>
Build a deterministic animation driven by absolute time through an async window. seek(t) function
Every transform, opacity, mask, and UI state must be reproducible when seeking frames in any order
Do not depend on live timers, accumulated physics, or CSS transition state during export

Render true 60 fps with spatial antialiasing
Use 3–5 temporal subframe samples per output frame for restrained motion blur
Keep stationary text and artwork sharp
Inspect contact sheets and moving playback
Check the fast heading changes, artwork handoffs, zoom, cover convergence, and final wordmark spacing
Verify evenly spaced frame timestamps and the full 18-second duration
Fix visual defects before delivering the final MP4 and editable source
</implementation_and_validation>
```

**How to use it:** Swap the theme for your brand. The deliverables, timings and style rules stay the same, so one prompt becomes a reusable template.

### More inside the Motion Graphics Toolkit

**🔒 20-second kinetic typography film** · 20s

<video src="https://cizle.dev/pro/motion-toolkit-editors/videos/05-20-second-kinetic-typography-film.mp4" poster="https://cizle.dev/pro/motion-toolkit-editors/images/05-20-second-kinetic-typography-film.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: 20-second kinetic typography film](https://cizle.dev/pro/motion-toolkit-editors/videos/05-20-second-kinetic-typography-film.mp4)  
*Prompt inside the pack.*

**🔒 20-second kinetic identity bumper** · 20s

<video src="https://cizle.dev/pro/motion-toolkit-editors/videos/07-20-second-kinetic-identity-bumper-with-looping-p.mp4" poster="https://cizle.dev/pro/motion-toolkit-editors/images/07-20-second-kinetic-identity-bumper-with-looping-p.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: 20-second kinetic identity bumper](https://cizle.dev/pro/motion-toolkit-editors/videos/07-20-second-kinetic-identity-bumper-with-looping-p.mp4)  
*Prompt inside the pack.*

**🔒 Beat-synced showreel from real clips** · 20s

<video src="https://cizle.dev/pro/motion-toolkit-editors/videos/10-beat-synced-showreel-from-real-clips.mp4" poster="https://cizle.dev/pro/motion-toolkit-editors/images/10-beat-synced-showreel-from-real-clips.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: Beat-synced showreel from real clips](https://cizle.dev/pro/motion-toolkit-editors/videos/10-beat-synced-showreel-from-real-clips.mp4)  
*Prompt inside the pack.*

**10 prompts, each with its demo video, $29 → [cizle.dev/pro/motion-toolkit-editors](https://cizle.dev/pro/motion-toolkit-editors)**


## 6. Deliverables you can invoice

**For freelancers, studios and agencies billing for video.** Explainers, product walkthroughs and brand videos you can deliver to a client and charge for.

### Free prompt: Fully autonomous 60-second explainer

<video src="https://cizle.dev/pro/client-deliverables-freelancers/videos/01-fully-autonomous-60-second-explainer.mp4" poster="https://cizle.dev/pro/client-deliverables-freelancers/images/01-fully-autonomous-60-second-explainer.jpg" controls muted loop playsinline width="100%"></video>

"I'm stepping away, work until it's done." The model writes the script, builds the visuals and audio, reviews its own frames and hands you the source code.

```prompt
I want you to make a 60-second, fully animated explainer video, end to end, completely on your own. I'm stepping away from my computer, so work autonomously until it's done. Don't stop to ask me questions; make the calls yourself and tell me what you decided at the end.

Topic: the journey of photons 

Style: whimsical, charming, storybook. Give the photon a personality. It should feel like a professional motion-design studio made it, not "AI video". The whole thing should be a pure JavaScript animation, rendered from code frame by frame. Don't use AI video generators for the visuals. I've seen the videos people are posting from Opus 5.5 (kinetic typography reels, continuous infinite zooms, data-driven explainers like The Pudding or 3Blue1Brown), and what makes them great is that they're code-rendered: crisp, precise, with a coherent design system and one strong formal idea per scene. Aim for that bar or above.

Make it genuinely educational and accurate. Where you can, simulate the real thing: the random walk should be an actual random walk, not a drawing of one. Include real numbers (core temperature, distance, travel time, years inside the Sun) and be honest about uncertainty in the estimates. Use humor and visual gags to keep attention: onomatopoeia, little characters, callbacks. Put what was happening on Earth during those 100,000 years alongside the photon's timeline.

Deliverable: 1920x1080 at 60fps, exactly 60 seconds, with:
- A voiceover script you write yourself, voiced with the highest-quality text-to-speech model you can access
- Burned-in captions, since most people watch on X with the sound off
- An original music score that fits the whimsical tone and changes with each scene
- Sound design synced exactly to the on-screen action (every bounce, pop, whoosh and ding)
- A professional mix: music ducks under the voice, mastered to streaming loudness

You write the script, design the characters, pick the typography and palette, compose the music, and build the animation engine. Use any tools and resources you can find access to: open fonts, sample libraries, open-source models. Use whatever works.

Quality is paramount. Build verification loops: render stills of every scene and review them critically, check transitions frame by frame, measure the audio mix numerically, fix what's weak and re-render. Don't hand me a first draft. Hand me something you'd put your name on. Also give me the source code so it's reproducible
```

**How to use it:** Give it a topic and nothing else. Because the source code comes back with the video, you can re-render a revision without starting over.

### More inside the Client Deliverables Pack

**🔒 15-second paper-style explainer** · 15s

<video src="https://cizle.dev/pro/client-deliverables-freelancers/videos/03-15-second-paper-style-explainer.mp4" poster="https://cizle.dev/pro/client-deliverables-freelancers/images/03-15-second-paper-style-explainer.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: 15-second paper-style explainer](https://cizle.dev/pro/client-deliverables-freelancers/videos/03-15-second-paper-style-explainer.mp4)  
*Prompt inside the pack.*

**🔒 Brand rebuild product sting** · 12s

<video src="https://cizle.dev/pro/client-deliverables-freelancers/videos/04-brand-rebuild-product-sting-with-html-canvas-and.mp4" poster="https://cizle.dev/pro/client-deliverables-freelancers/images/04-brand-rebuild-product-sting-with-html-canvas-and.jpg" controls muted loop playsinline width="100%"></video>

▶ [Watch: Brand rebuild product sting](https://cizle.dev/pro/client-deliverables-freelancers/videos/04-brand-rebuild-product-sting-with-html-canvas-and.mp4)  
*Prompt inside the pack.*

**6 prompts, each with its demo video, $29 → [cizle.dev/pro/client-deliverables-freelancers](https://cizle.dev/pro/client-deliverables-freelancers)**


## Get the whole shelf

| Pack | For | Price |
|---|---|---|
| [SaaS Launch Video Kit](https://cizle.dev/pro/saas-launch-kit) | Founders, indie hackers | $29 |
| [Changelog and Product Update Videos](https://cizle.dev/pro/changelog-product-updates) | Product teams | $29 |
| [Mobile App Preview and Promo Videos](https://cizle.dev/pro/mobile-app-videos) | App makers | $29 |
| [Video Ad Variants Pack](https://cizle.dev/pro/ad-variants) | Ad creators | $29 |
| [Motion Graphics Toolkit](https://cizle.dev/pro/motion-toolkit-editors) | Editors, motion designers | $29 |
| [Client Deliverables Pack](https://cizle.dev/pro/client-deliverables-freelancers) | Freelancers, studios | $29 |
| **All six packs** | Everyone above | **$99, save $75** |

**60+ prompts. Every one has a demo video and an image, so you know what you're buying before you buy it.**

[**See the packs → cizle.dev/pro**](https://cizle.dev/pro)


## Start with the free ones

Pick a video above. Copy the prompt. Paste it. Post what comes out.

When you want the rest: **[cizle.dev/pro](https://cizle.dev/pro)**

**See the prompt. Watch the result. Make it yours.**

## FAQ

### Do I need Claude Code?

Most prompts build the video in code (Remotion, HyperFrames, Three.js, plain HTML) inside Claude Code. The UGC ad prompts are written for AI video models. The opening lines of each prompt say what to supply.

### Can I try before I buy?

Yes. Every pack has free prompts, and you can play every demo video before you pay for anything.

### Will it work with my product?

Most prompts open by asking for your inputs: your product name, real screenshots, a track, the numbers to show. Swap those in and the film is about your product.

### What do I get?

The full prompt text for every video in the pack, plus its demo video and image.

### Where can I see every video prompt, free and Pro?

Browse them all on [Videos](/videos). The first fifty are collected in [50 video prompts for founders, creators and SaaS builders](/blog/top-50-video-prompts-for-founders-creators-and-saas-builders).

### Does the Pro pack include music?

No, but the [audio library](/audio) is free: read [the best free audio for launch videos](/blog/top-free-audio-for-launch-videos).
