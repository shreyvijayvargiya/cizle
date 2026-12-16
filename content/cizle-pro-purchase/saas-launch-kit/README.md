# SaaS Launch Video Kit

**For:** SaaS founders, indie hackers, devtool makers  
**Promise:** Ship a launch video for Product Hunt, X and LinkedIn from just your product URL.  
**Prompts:** 24, each with a demo image and video  

## How to use

1. Open a prompt below (or the matching file in `prompts/`).
2. Replace the `[BRACKETS]` with your product, URL or brief.
3. Paste it into Claude Code. Compare with the demo video in `videos/`.

## What is inside

| # | Prompt | Format | Demo | Credit |
|---|---|---|---|---|
| 1 | [Premium bookkeeping-app film (Remotion)](#1) | Remotion, 16:9 | 14s | Daniel Haida |
| 2 | [Cinematic launch film for a new release](#2) | 16:9, 1920x1080 | 100s | @AbhinavXJ |
| 3 | [20-second all-code SaaS launch film](#3) | 20s, 16:9, one HTML file | 20s | dawood46 |
| 4 | [70-second SaaS launch film with voiceover](#4) | 70s, 1920x1080, voiceover | 71s | dawood46 |
| 5 | [22-second square launch film with typed captions](#5) | 22s, 1440x1440 | 22s | zero |
| 6 | ["Frame by Frame" prompt-box launch video](#6) | 1080x1080 | 12s | dawood46 |
| 7 | [Apple-style launch video, zero external tools](#7) | 1440x1440, code-only | 29s | zero |
| 8 | [30-second SaaS launch video in Remotion](#8) | 30s, Remotion | 30s | Axel Schapmann |
| 9 | [40-second black-and-white release film](#9) | 40s, 1920x1080, 60fps | 40s | Abdul Shakoor |
| 10 | [25-second square launch trailer, loud poster style](#10) | 25s, 1440x1440, 60fps | 25s | @twoclipping |
| 11 | [Looping product launch template with morph transitions](#11) | 24s, 1440x1440 loop | 24s | @twoclipping |
| 12 | [Website URL to motion showreel](#12) | Showreel, 16:9 | 65s | @0xPaulvibe |
| 13 | [URL to launch video in HyperFrames, plus the v2 feedback prompt](#13) | HyperFrames Studio project | 40s | @kaolti |
| 14 | [HyperFrames launch template](#14) | HyperFrames | 40s | @noahxops |
| 15 | [3D motion film of your website](#15) | 1920x1080, 30fps, Blender | 16s | klöss |
| 16 | [Research-first product showreel (Reactive Resume)](#16) | Under 60s, 60fps, Remotion | 48s | @KingOKings |
| 17 | [15-second launch video from a real brand kit](#17) | 15s | 15s | @iuditg |
| 18 | [Landing page to 9-scene vertical video](#18) | 9 scenes, vertical, 60fps | 20s | @ponzponz15 |
| 19 | [3D fly-over of your landing page](#19) | 14.5s, 1440x1152, 60fps | 15s | zero |
| 20 | [Prompt-to-website reveal](#20) | 7.5s, 1920x1080 | 8s | dawood46 |
| 21 | [One prompt from your codebase to a launch video](#21) | 30s | 30s | @FloWritesCode |
| 22 | [Developer-tool launch film (TanStack AI)](#22) | 15s, 1920x1080, Remotion | 30s | @HowDevelop |
| 23 | [GitHub repo to product promo (Gouo Canvas)](#23) | 1920x1080, Playwright + ffmpeg | 63s | @xgouoo |
| 24 | [Turn one technical decision into a blueprint animation](#24) | ~40s, HyperFrames | 41s | Vox |

---

<a id="1"></a>
## 1. Premium bookkeeping-app film (Remotion)

A "make it look expensive" brief: Apple-level product film for a finance SaaS, with hard guardrails so the model never touches production.

**Credit:** Daniel Haida · **Format:** Remotion, 16:9 · **You bring:** Your product name and brand

![Demo image](images/01-premium-bookkeeping-app-film-remotion.jpg)

**Demo video:** [videos/01-premium-bookkeeping-app-film-remotion.mp4](videos/01-premium-bookkeeping-app-film-remotion.mp4)

**Prompt**

````text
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
````

---

<a id="2"></a>
## 2. Cinematic launch film for a new release

A full GTM launch film brief written as a creative-director role prompt. Built around the arrival of a new piece of technology, not an ad.

**Credit:** @AbhinavXJ · **Format:** 16:9, 1920x1080 · **You bring:** Swap the product name for yours

![Demo image](images/02-cinematic-launch-film-for-a-new-release.jpg)

**Demo video:** [videos/02-cinematic-launch-film-for-a-new-release.mp4](videos/02-cinematic-launch-film-for-a-new-release.mp4)

**Prompt**

````text
PROMPT:
You are an elite creative director, motion designer, product filmmaker, frontend engineer, and cinematic storyteller.

Your task is to CREATE A COMPLETE, POLISHED, PRODUCTION-READY GTM LAUNCH VIDEO FOR:

# CLAUDE SONNET 5.5

This should NOT feel like a generic AI explainer, SaaS promo, Canva presentation, or slideshow.

It should feel like a **premium cinematic technology launch film** produced by a world-class studio.

Think:

* Apple product launch film
* high-end AI research visualization
* cinematic title sequence
* sophisticated motion graphics
* premium brand campaign
* futuristic but restrained
* extremely polished
* visually mesmerizing
* editorial typography
* dramatic pacing
* exceptional sound-design thinking

The viewer should finish the video thinking:

**“This is not just a faster model. This is a fundamentally more capable everyday AI system.”**

---

# 1. CORE MESSAGE

The central narrative:

**Claude Sonnet 5.5 takes the intelligence of the Claude 5.5 generation and makes it faster, more efficient, and more practical for everyday work.**

The story should revolve around three ideas:

**INTELLIGENCE**
**SPEED**
**EFFICIENCY**

Then demonstrate what those mean in the real world:

**Code.**
**Reasoning.**
**Computer use.**
**Visual understanding.**
**Knowledge work.**
**Design.**
**Collaboration.**

Do NOT dump features onto the screen.

Instead, make the viewer EXPERIENCE the capabilities.

---

# 2. LENGTH

Create a cinematic film approximately:

**75–100 seconds**

The pacing should feel intentional.

First 10 seconds:
HOOK.

10–25 seconds:
INTRODUCE SONNET 5.5.

25–65 seconds:
CAPABILITY JOURNEY.

65–80 seconds:
SPEED + COST.

80–95 seconds:
POSITIONING + ENDING.

Do not make every section the same length.

Use pauses and negative space.

Let important statements breathe.

---

# 3. OPENING — THE HOOK

Do NOT begin with:

“Introducing Claude Sonnet 5.5”

That is boring.

Begin with a visual metaphor.

Black screen.

Almost total silence.

A tiny point of light appears.

It begins processing.

The point becomes thousands of rapidly moving particles.

The particles form fragments of:

code,
documents,
charts,
UI,
terminal commands,
images,
graphs,
text.

Everything moves extremely fast.

Then—

**silence.**

Everything freezes.

A single sentence appears:

> “What happens when intelligence gets faster?”

Pause.

Then:

# CLAUDE SONNET 5.5

Minimal.

Beautiful.

Large typography.

Subtle motion.

No cheesy effects.

---

# 4. PRODUCT POSITIONING

Introduce Sonnet 5.5 as:

**A faster, lower-cost complement to Claude Opus 5.5.**

Visually establish the Claude 5.5 family:

OPUS 5.5
SONNET 5.5
HAIKU 5.5

But Sonnet should become the visual focus.

Communicate that:

Opus 5.5 → complex work requiring sustained judgment

Sonnet 5.5 → well-scoped everyday tasks, fixing bugs, creating polished documents, slides and spreadsheets

Haiku 5.5 → high-volume, cost-sensitive applications

Do not spend too much time explaining this.

Use elegant visual hierarchy instead.

Source: Anthropic describes Sonnet 5.5 as the second model in the Claude 5.5 family and positions it as a faster, lower-cost complement to Opus 5.5.

---

# 5. THE BIG PERFORMANCE REVEAL

Create a dramatic data visualization sequence.

Start with:

SONNET 5

Then introduce:

SONNET 5.5

Show Terminal-Bench 4.0:

**10.3% → 70.6%**

Do not simply display a bar chart.

Make the number physically transform.

10.3%

The number fractures.

Explodes into particles.

Reassembles as:

70.6%

Then cut directly into visual representations of an agent working inside a terminal.

Terminal commands appearing.

Files changing.

Tests running.

Code being inspected.

Errors appearing.

Claude fixing them.

The system keeps moving.

Voiceover / typography:

**“From 10.3% to 70.6% on Terminal-Bench 4.0.”**

Then:

**“Agentic coding performance, dramatically upgraded.”**

Important:
Do not claim Sonnet 5.5 is universally superior to every model.

The source explicitly notes that benchmark scores capture only one facet of capability and that Opus 5.5 remains stronger for complex, open-ended work requiring sustained judgment.

---

# 6. CODING SEQUENCE

This should be one of the hero sequences.

Visual language:

A developer's environment.

Dark terminal.

Code.

Git diff.

Architecture diagrams.

Test results.

Logs.

Multiple windows.

Instead of showing static screenshots, create the feeling of an AI actually working.

Show:

READ

UNDERSTAND

PLAN

EDIT

RUN

TEST

FIX

SHIP

These words appear briefly as kinetic typography.

Then accelerate everything.

The interface begins moving faster.

The camera pushes through the screen.

We transition from terminal → code → architecture → finished application.

On-screen statement:

**“Understand the codebase.
Make the change.
Check the work.”**

Mention that early testers reported Sonnet 5.5 understood codebases quickly and often batched tool calls into fewer steps, reducing cost.

---

# 7. KNOWLEDGE WORK

Transition away from code.

A large pile of information appears:

PDFs

spreadsheets

earnings reports

transcripts

charts

documents

slides

The information overwhelms the screen.

Then Sonnet cuts through the noise.

Everything gets organized.

Information flows into:

ANALYZE

SYNTHESIZE

STRUCTURE

CREATE

The output becomes a beautifully designed presentation.

Show a polished operating-review deck being assembled.

Use the Anthropic example:

A public company's quarterly earnings materials + call transcripts + slide template

→

10-slide operating review.

The source says two experts judged one internal test's first draft ready to send as-is. Present this as an example, not a universal guarantee.

---

# 8. VISUAL UNDERSTANDING

Create an elegant sequence involving charts and images.

Start with a complicated chart.

Camera moves toward it.

The chart breaks apart into visual components.

Sonnet identifies relationships.

Numbers transform into explanations.

The visualization becomes understandable.

Use:

**“See the information.”**

Then:

**“Understand the information.”**

Then:

**“Act on it.”**

Reference the published Chartography score:

**61.6%**

versus

**15.6%**

for Sonnet 5.

Also show:

**80.1% OSWorld**

and the broader computer-use story.

Keep benchmark visuals tasteful.

No giant dashboard.

No spreadsheet aesthetic.

---

# 9. LONG-HORIZON / UNEXPECTED CAPABILITY MOMENT

This should be one of the film's most memorable moments.

Introduce:

**Pokémon Red**

But do it cinematically.

Old-school pixel aesthetic appears.

The camera flies into the game world.

A screenshot becomes the environment.

Sonnet interprets what it sees.

Moves.

Adapts.

Continues.

Then pull back from the pixel world into modern AI visuals.

Typography:

**“The first Sonnet model to beat Pokémon Red using only screenshots.”**

This is directly supported by Anthropic's launch page.

---

# 10. SPEED

Now change the energy of the entire film.

Everything becomes faster.

Cursor.

Terminal.

Documents.

Animations.

Responses.

Tool calls.

Words.

Then everything stops.

Huge typography:

# 30%+

A second line:

**FASTER OUTPUTS**

Then:

**Sonnet 5.5 generates outputs more than 30% faster than Sonnet 5.**

This is Anthropic's published positioning.

Use visual motion to communicate speed instead of relying on narration.

---

# 11. COST / EFFICIENCY

This should feel like the “surprise” section.

Show two parallel paths.

SONNET 5

Longer path
More tokens
More steps
Higher task cost

SONNET 5.5

Shorter path
Fewer tokens
Fewer steps
Lower task cost

Then merge the two paths into a single number:

**UP TO 30% LESS PER TASK**

The pricing should appear separately:

INPUT

**$2 / 1M tokens**

OUTPUT

**$10 / 1M tokens**

CACHE READS

**$0.20 / 1M tokens**

CACHE WRITES

**$2.50 / 1M tokens**

Do not imply the list price itself was reduced versus Sonnet 5.

The key point is task efficiency.

## Anthropic states the token prices are the same as Sonnet 5, while Sonnet 5.5 typically requires fewer tokens per task and costs up to 30% less per task in testing.

# 12. EFFORT LEVEL

Create a beautiful visual metaphor for effort.

A single Claude interface.

A slider moves:

LOW → MEDIUM → HIGH

At LOW:

FAST

At HIGH:

DEEPER REASONING

Communicate:

**Choose how much effort Claude spends.**

Show the tradeoff:

Speed ↔ Cost ↔ Quality

Anthropic notes that lower effort produces faster, lower-token responses, while higher effort allows longer reasoning and more checking.

Keep this section under 6 seconds.

---

# 13. COLLABORATION

Show a person working with Claude.

Not “human versus AI.”

Instead:

human → AI → human → AI

Rapid iteration.

A rough idea becomes:

code

document

spreadsheet

presentation

design

finished product

Use the message:

**“Better collaboration.
Faster iteration.”**

Anthropic says early testers described Sonnet 5.5 as a better collaboration partner than Sonnet 5, with speed supporting rapid iteration on less complex tasks.

---

# 14. SAFETY

Do NOT turn this into a scary cybersecurity montage.

Keep it elegant.

Show the system approaching a boundary.

A glowing perimeter appears.

Certain high-risk paths are blocked.

Routine work continues uninterrupted.

Typography:

**CAPABLE**

then:

**CONTROLLED**

Then:

**BUILT WITH SAFEGUARDS FOR HIGH-RISK USE**

Communicate that Sonnet 5.5 launches with cyber safeguards and fallbacks similar to those developed for more capable models.

Do not overstate this.

## Routine software development and most life-sciences work are described by Anthropic as unaffected by these safeguards.

# 15. FINAL SEQUENCE

Return to the original point of light.

But now it is enormous.

It contains everything we saw:

code

documents

charts

images

interfaces

terminal

research

design

All orbiting around one point.

The system contracts into a single elegant symbol.

Silence.

Then:

# CLAUDE SONNET 5.5

Underneath:

**Faster.
More capable.
More efficient.**

Then one final line:

**Built for the work between the big breakthroughs.**

Hold.

Fade to black.

Anthropic logo / Claude wordmark treatment.

End.

---

# 16. VISUAL DIRECTION

The visual quality is critical.

Use:

* cinematic depth
* volumetric light
* subtle particles
* glass interfaces
* realistic screen reflections
* macro details
* sophisticated typography
* smooth camera movement
* 3D space
* depth of field
* subtle grain
* elegant transitions
* premium UI animation
* kinetic typography
* data visualizations
* procedural motion
* intentional negative space

Avoid:

* cheesy AI imagery
* robots
* glowing brains
* generic humanoid AI
* stock footage
* cliché “future city” visuals
* excessive neon
* overused holograms
* template-style transitions
* random particles everywhere
* corporate PowerPoint aesthetics
* excessive text

The visual language should feel **intelligent, restrained, premium and modern.**

---

# 17. COLOR / BRAND

Use a restrained Anthropic-inspired palette.

Primarily:

deep blacks
warm whites
soft neutrals
subtle Claude orange accents

Orange should be used strategically.

Do not turn the entire video orange.

Typography should be editorial and premium.

Use extremely large type for important statements.

Use small precise typography for benchmark data.

---

# 18. SOUND DESIGN

Treat sound as a major part of the experience.

Create a conceptual soundscape that evolves with the intelligence of the system.

Beginning:

near silence

low-frequency ambience

tiny digital clicks

Middle:

keyboard sounds

terminal activity

subtle system pulses

data movement

rising tension

Speed section:

rapid rhythmic elements

compressed transients

increasing tempo

Final reveal:

everything drops away

single tonal hit

silence

then the final title.

The audio should feel like a film, not background music.

---

# 19. EDITING LANGUAGE

Use:

hard cuts where impact is needed

slow cinematic transitions where context matters

match cuts

particle transformations

camera push-ins

screen-to-world transitions

typographic wipes

data morphing

light-based transitions

motion blur

depth transitions

Do NOT over-transition.

Every transition should communicate a conceptual connection.

---

# 20. BENCHMARKS TO FEATURE

Prioritize the benchmarks visually instead of showing every benchmark.

Use:

Terminal-Bench 4.0
70.6%

Sonnet 5:
10.3%

FrontierCode:
46.2% Max

CursorBench:
55.5%

GDPval-AA:
1844

AA-Briefcase:
1811

Humanity's Last Exam:
64.5% with tools

OSWorld:
80.1% partial

Chartography:
61.6% no tools

These figures come from Anthropic's published benchmark table.

Do not misleadingly imply that one benchmark proves overall intelligence.

---

# 21. ACCURACY RULE

This is extremely important.

Do NOT invent:

benchmarks

customers

quotes

performance numbers

capabilities

pricing

features

comparisons

scientific claims

Do not make unsupported claims like:

“best model in the world”

“beats every model”

“AGI”

“human-level”

“revolutionary”

“the smartest AI ever”

unless explicitly supported by the provided source.

Use the supplied Anthropic source as the factual source of truth.

---

# 22. PRODUCTION QUALITY

Do NOT simply produce a storyboard.

Actually build the complete experience.

If this is being implemented as code:

1. Inspect the existing project.
2. Determine the best technology for cinematic motion.
3. Build reusable animation primitives.
4. Build the timeline as modular scenes.
5. Keep typography perfectly synchronized.
6. Make every animation deterministic.
7. Optimize rendering performance.
8. Avoid unnecessarily heavy assets.
9. Ensure the result runs smoothly.
10. Make the entire film feel authored rather than procedurally random.

The final result should feel like an actual professional launch film.

---

# 23. RESPONSIVENESS / EXPORT

Design the composition primarily for:

**1920 × 1080**

16:9 cinematic master.

But structure the scene system so it can later be adapted to:

9:16

1:1

without rewriting the entire animation.

---

# 24. IMPORTANT CREATIVE PRINCIPLE

Do not explain AI.

**SHOW AI WORKING.**

Instead of saying:

“Sonnet 5.5 is good at coding.”

Show:

problem → codebase → reasoning → changes → tests → working result.

Instead of:

“Sonnet 5.5 is good at knowledge work.”

Show:

chaotic information → understanding → synthesis → polished deliverable.

Instead of:

“Sonnet is faster.”

Show the entire world accelerating.

Make the audience FEEL the improvement.

---

# 25. NARRATION

Use extremely sparse narration.

The film should work even with the sound off.

Narration should feel like a premium technology documentary.

Short sentences.

Confident.

No marketing fluff.

Example style:

“What happens when intelligence gets faster?”

“Code.”

“Reasoning.”

“Understanding.”

“Creation.”

“Then everything moves faster.”

“Same model family.”

“Less waiting.”

“Fewer tokens.”

“More work done.”

“Claude Sonnet 5.5.”

Do NOT narrate every fact.

Let visuals carry the story.

---

# 26. FINAL EXPERIENCE

The finished result should have:

**A killer first 5 seconds.**

**A memorable middle.**

**A visually spectacular climax.**

**A clean final brand lockup.**

It should be good enough to publish as:

* an Anthropic-style launch film
* X/Twitter launch content
* a website hero video
* Product Hunt launch material
* developer marketing
* conference screens
* YouTube

The viewer should understand three things by the end:

### 1.

**Sonnet 5.5 is substantially more capable than Sonnet 5 in many evaluated tasks.**

### 2.

**It is significantly faster and more efficient.**

### 3.

**It is designed for practical, everyday professional work.**

Build the experience around those three ideas.

Do not make this feel like an advertisement.

Make it feel like **the arrival of a new piece of technology.**
````

---

<a id="3"></a>
## 3. 20-second all-code SaaS launch film

Problem headline, a Mac dock of apps, a chat composer, "zero" proof beats, then the logo. Includes a render check that scans every timing table for one-frame glitches.

**Credit:** dawood46 · **Format:** 20s, 16:9, one HTML file · **You bring:** Product name, logo, brand colours, five app names, the line a user types

![Demo image](images/03-20-second-all-code-saas-launch-film.jpg)

**Demo video:** [videos/03-20-second-all-code-saas-launch-film.mp4](videos/03-20-second-all-code-saas-launch-film.mp4)

**Prompt**

````text
<inputs> Ask me for: my product name, a logo (or draw a simple mark), my brand colours (or pull them from the logo), five app names for a Mac dock, the name of my chat app, the line a user types into its composer, a 7-word headline about the problem, two "Zero ___" words, two "Every ___." lines, the closing line, and a music track. If I skip any, use these defaults: product "Frame by Frame" (an AI motion-video course); a viewfinder mark (four corner brackets around a bold "FF" and a four-point sparkle top-right) in a navy rounded-square badge; dock apps Murmur (coral chat), Loupe (amber camera), Folio (paper notes), Cache (teal files), Stacks (sky boards); composer line "make a launch video for my app"; headline "Your launch video takes too many weeks."; "Zero keyframes" → "Zero timeline"; "Every camera move." / "Every transition."; closing line "All in one prompt"; and new synthesized music at 100.4 BPM. </inputs> <direction> A 20 second 16:9 launch film, 1920x1080 stage rendered at 3840x2160, frame numbers at 29.97 fps (f0–f596). Mac-desktop-to-brand story with a premium SaaS-ad feel: warm off-white, navy and sky blue, real photo wallpapers, crisp UI. Motion law for EVERY entrance and settle: p(n) = 1 − 0.61·0.78^(n−1). That is 39% of the distance on the first frame, then the remainder decays 22% per frame. Fast snap, soft landing. Exits do the opposite: they accelerate about 1.5× per frame into the cut, and the next shot starts already moving the same way. Background and UI always ride separate cameras. Zooms are crisp (no blur). Whips stay crisp too unless stated. Palette: page #F3F1EE, ink #121212, navy #294376, blues #42699D #5A82B4 #769CC2, teal #57D0B4, sky #7CC9E4. Type: Inter 400/500/600. No purple, violet or magenta anywhere. Story: a dock grows on a sunset desktop → the cursor clicks app after app (chat, video call, board), whip after whip → every window flies onto the desktop at once → the desktop shrinks into a laptop under "Your launch video takes too many weeks." → "Zero keyframes" rolls to "Zero timeline" over a living blue colour field → the logo spins in and the wordmark washes on → the product's own chat app types the request and sends it → split screens: "Every camera move." / "Every transition." → "All in one prompt" over the field → the badge → the ink end mark. Banned: crossfades, ease-in-out on any measured move, smoothing keyframes, frozen frames (except the final hold), real public figures, stock UI kits, Math.random, copying any real brand's words. </direction> <structure> Coordinates are px on the 1920x1080 stage. Music grid: eighth notes every 8.97 frames, phase 0.433 s. Hard cuts at f52, 76, 94, 118, 153, 188, 225, 246, 281, 335, 357, 419, 509, 548, 570: keep these exact frames. S1 f0–51, dock on the desktop: Wallpaper: a calm sunset photo (still water, distant islands), softened 3 px, on its own camera. Camera scale 1.0 (f0) → 1.15 (f1) → 1.25 (f2) → 1.33 (f3) → 1.45 (f5) → 1.57 (f8) → 1.66 (f12) → 1.74 (f18) → 1.77 (f23), jump to 1.87 on f24, hold. Camera x (screen px of the scene origin): 0 → −473 (f6) → −627 (f12) → −680 (f18) → −645 (f23) → −735 (f24) → −520 (f30) → −480 (f36) → −466 (f42). f43–51 y whips −480 → −481 → −486 → −492 → −507 → −523 (accelerating). Dock: a frosted pill (white 14%, backdrop blur 18, 1.2 px rim at white 32%, radius 26% of height) at scene x663–1387, y468–632 (f0: a smaller empty pill x632–1288, y490–596). Five 120 px squircle icons (radius 22.5%, soft shadow) with centres at x754 + 135.4·i, y550. Icons pop on f1, 3, 4, 6, 7. Every icon after the first lands 18 px right and settles in 2 frames. The dock rides its own camera at 0.75× the wallpaper's scale until f23, then exactly 1.0 from f24. In the f43–51 whip it leads the wallpaper by up to 50 px. Cursor: black macOS arrow with white outline, 25 px tall at scene scale. f0 at screen (1686,728), off-screen right f2–14, re-enters f15 at (1800,782) decelerating to the icon-1 lower-right edge (1003,617) by f37. Click f36–44: the icon scales to 0.83 (origin 50% 80%) by f40 and back by f45. The cursor shrinks 12% with it. A 5 px white running dot appears under the icon at f40 and is full size by f42. S2 f52–75, chat app: A huge white window, radius 24, wide soft shadow, cropped by the frame: right edge x1713, bottom y997 at f52. Chat list x0–500: rows 134 px tall, cut-off circular avatars, name 27 px/600, preview 25 px grey, time right-aligned. Selected row #F1EFEC. Thread x501–1713: pale dotted background. Incoming bubbles are white from x523–533; outgoing bubbles are pale coral #FFE1D6 ending at x1690. 25.5 px text, radius 14, small grey times, coral double ticks. Composer bar y897–997: "+", a 61 px pill input, emoji, mic. The whole window scrolls up 203 px: −137 (f53), −175 (f55), −193 (f58), −201 (f62), −203 (f66). At f56 a new outgoing bubble "Works best." pops from its bottom-right corner: scale 0.47 (f56), 0.86 (f58), 1 (f60). f66–75: whip left −12, −24, −48, −62, −85 px (accelerating). S3 f76–93: the same dock and wallpaper at scale 1.87. The camera settles left −117, −143, −154 … −168 (f85). The cursor clicks icon 2 at f84 (same click curve). f85–93: whip down −6, −14, −38, −107 px. S4 f94–117, video call: A dark window 1286x648 (radius 14, #1C1C1E) on the plain page at x317, rising y391 → 326 → 300 → 280 → 265 → 253 → 244 → 236 → 228 → 226 → 223 → 220 → 219 → 218. Inside: a top bar with traffic lights and an amber shield; five 137x76 participant tiles from x292 with name tags; a speaker tile 826x464 at (230,120) with a 2 px amber border holding a black-and-white stock portrait (never a real person); a toolbar y590–650 with 10 labelled icons, an amber "Present" and a red "Leave". f106–117: slides left −1, −2, −2, −2, −3, −4, −4, −6, −9, −12, −21 px per frame. S5 f118–152: the dock at scale 1.87; the camera pans x −92, −196, −329, −400, −438, −459, −469 (f139); the cursor travels to icon 5 and clicks at f138. f136–152: zoom 1.0 → 0.90 accelerating, x +100. S6 f153–187, desktop fills: The wallpaper zooms out on its own camera (1.12 → 1.0 by f175). The windows layer keeps x fixed and glides up: offset 166, 117, 94, 78, 65, 54, 45, 37, 31, 25, 20, 16, 12, 9, 6, 4, 2, 1, 0 (f171). Final rects: chat 652x552 at (310,143); call 954x482 at (486,252); notes 818x465 at (690,206); files (dark) 555x394 at (216,374); board 712x425 at (985,155). Fly-ins start at +150 px x and +300 px y with rotateX 58°, rotateY −28°, scale 0.82, perspective 1600 and origin bottom-centre. Progress per frame: call 0 (f153), .3, .7, .9, .97, 1 (f158); notes f156→160 (.3, .65, .9, 1); files f159→163; board f163→168. The dock rises 90 px with an ease-out f153–158 and sits at x730–1190, y945–1031 with 72 px icons at an 89 px pitch. Menu bar 42 px, translucent navy, drops in f164–166: "⌘ [App] File Edit View Go Window Help", "12:43 PM" right. f176–187: the whole desktop pulls out on scale 0.98 → 0.70, accelerating, and gets a 14 px rounded screen edge. S7 f188–224, laptop: The desktop becomes the screen (590x398 inside a 610x418 black bezel) of a silver laptop (762 wide; a deck trapezoid 882 wide below). One camera scales the laptop and the headline together: laptop x0..x1 = 375..1556 (f188), 490..1436 (f191), 541..1383 (f195), 568..1354 (f200), 577..1344 (f204), 579..1341 (f207), bottom y821. Headline 64 px, letter-spacing −0.03em, word gap 48 px, centred on x954, cap top y220 in the settled layout. Words pop at f191, 194, 198, 201, 204, 208, 211, each fading in over 2 frames. Colours: launch #4F78CF, takes #2C3550, too #7CC9E4, many #57D0B4, weeks. #294376, the rest #4B4A4A. f210–224: the laptop's left edge 578 → 577 → 574 → 568 → 557 → 544 → 516 (accelerating), with everything riding it. S8 f225–280, "Zero": Colour field everywhere from here: a horizontal ramp #57D0B4 (0) → #7CC9E4 (.28) → #7AA6E6 (.5) → #4F78CF (.74) → #2C428F (1) under a soft wavy top edge (gaussian σ ≈ 65 px). The edge sits around y650–860 here, with crests drifting 2–8 px per frame. f225–245: the giant word, cap height 542 px, navy #294376, cap top y314, left edge 634 → 479 → 421 → 382 → 353 → 330 → 311 → 290 → 266 → 230 → 152 (every 2 frames). The field washes the bottom of the letters. f246: cut to a small line, 94 px, −0.058em, cap top y495. Left edge 1080, 921, 853, 810, 778, 754, 735, 720, 708, 698, 690, 683, 678, 675, 672, 671, 670, 669. f250: " keyframes" appears whole (not typed). f262–266: slot roll. The old word moves −1, −4, −8, −16, −32 px and fades; the new word "timeline" comes from +44, +20, 0 (f267). Blur = |offset|/14. f267–280: the line shrinks into the centre: width 644 → 627 (f272) → 597 (f276) → 546 (f279) → 502 (f280). S9 f281–334, logo: Badge 218 px (radius 22.5%, navy gradient #2B477C → #78A0C6, a 45% white ring, white glyph) centred at (956,533). Rotation per frame: −90, −64, −52, −43, −36, −30, −25, −21, −18, −15, −12, −10, −8, −6, −5, −3, −2, −1, 0 (f300). Scale per frame: 1.96, 1.68, 1.53, 1.43, 1.36, 1.29, 1.24, 1.19, 1.15, 1.12, 1.09, 1.07, 1.05 … 1.0. f299–319: the badge slides left so badge + 33 px gap + wordmark centre on x960. Slide progress: 0, .06, .15, .35, .66, .82, .90, .95, .98, 1. Wordmark 88 px Inter 600, −0.02em, appears whole at f301 at 55% opacity, full by f303. A colour wash crosses it left→right over 22 frames: each letter goes teal → sky → blue → cornflower in 2-frame steps, then ink #16181D. f321–334: the lockup rises 0 → −5 → −16 → −28 → −44 → −73 px (accelerating). S10 f335–356, hero app: The product's own chat app, 1006x715, radius 12: title bar: navy #1F3566, nav icons, a "Search [Product]" pill; an 86 px navy rail: logo badge, Home/DMs/Activity/Later/Options, "+" circle, avatar; a channel list panel #EEF2F8, 196 px: workspace name, channels, DMs with greyscale avatars, apps; a white pane with "# general", a date pill, three messages with reactions and reply threads, and a composer with a blue send button #42699D. Over an aerial ocean photo on its own camera (scale 1 → 0.85, ease-out). Window top-left per 3 frames: (457,340), (457,252), (457,220), (455,202), (451,191), (442,185), (423,182), (364,182) at f356. S11 f357–418, composer close-up: The window at scale 2.97, top fixed (window local y → screen y·2.97 − 1357). x: the avatar status dot (local x58) sits at screen 271 → 172 → 140 → 121 → 101 (f382). Typing "make a launch video for my app" from f359 at ~1.4 chars per frame, caret on. f383–389: accelerating whip left (steps grow −20, −25, −32, −41, −54, −78, then the big final leap) landing the send button (local x943) at screen x1745 (f389), 1548 (f391), 1387 (f395), 1292 (f400), 1231 (f405), 1134 (f410), 788 (f418). Press f403–405: the button brightens to 155% with an 18 px glow, then releases over 5 frames. S12 f419–508, split: White page. An ocean card holds the app window (window x 404 → 321 → 272 → 241 → 220 → 207 → 200 → 199 (f442) → 206 → 214 → 227 → 246 → 283 (f460), y182). The card's right edge is the panel boundary at x1649 (f419) → 1469 → 1401 → 1359 → 1331 → 1313 → 1302 → 1297 (f440), then back out to 1369 (f458). Text 52 px Inter, −0.03em, left = card right + 90, cap top y513: "Every camera move." types f422–434. f461–478: the card (1380 wide) slides right, left edge 53, 132, 346, 399, 432, 457, 477, 494, 508, 520, 531, 540, 548, 555, 562, 567, 572, 576 → 596 (f488), pushing the old line off-frame. "Every transition." types 1 char per frame from f466 in the new left panel at x128. f491–508: everything rises 0 → −2 → −6 → −12 → −21 → −35 → −59 → −120 px. S13 f509–547, closing line: The full colour field (top edge around y80–410, a bowl shape, drifting). "All in one prompt" 88 px white, left edge fixed at x665, cap top 700 (f510) → 668 → 644 → 624 → 606 → 588 → 571 (f516) → 536 (f520) → 508 (f526) → 499 (f530) → 495 (f534). About 1 letter per frame. The newest 1–3 letters are dark navy #0C1A36, turning white on the next frame. Complete and all white by f527. S14 f548–569: page #F3F1EE, the badge 190 px centred, still. S15 f570–596: the ink version of the badge (#121212 square, white glyph, no ring) 220 px centred. Final hold (the only frozen stretch). </structure> <build> 1. One HTML page drawn by seek(t) as a pure function of the frame number. No CSS transitions, no timers, no Math.random (seeded hashes only). Shots register as {f0, f1, render(F)}. 2. Every value comes from keyframe tables kf(F, [[f, value], ...]) or per-frame lookup tables with linear interpolation. Never smooth these tables. 3. Separate camera transforms per layer (wallpaper, dock/windows, cursor). Cursor = one SVG macOS arrow reused everywhere. The colour field is an SVG path through 33 edge points per frame with a gaussian blur, filled by the ramp gradient. 4. Before rendering, scan every table for one-frame outliers and bad first/last values. A single bad numbe

[Closing instruction: ask me for the inputs, then show me the beat map and 4 stills before you render the full film.]
````

---

<a id="4"></a>
## 4. 70-second SaaS launch film with voiceover

Timestamped script for a lead-finding product: three signals, an offer, a CTA. Hard rule: never show the product posting or messaging on the user's behalf, no invented stats.

**Credit:** dawood46 · **Format:** 70s, 1920x1080, voiceover · **You bring:** Product name, logo (SVG/PNG), colours, one-line pitch, the three signals, the end offer

![Demo image](images/04-70-second-saas-launch-film-with-voiceover.jpg)

**Demo video:** [videos/04-70-second-saas-launch-film-with-voiceover.mp4](videos/04-70-second-saas-launch-film-with-voiceover.mp4)

**Prompt**

````text
<inputs>
Ask me for: my product name, my logo (SVG or high-res PNG), my brand colours (or pull them from my logo), what my product does in one line, the 3 signals it finds, and the offer for the end ("100 free leads"). If I skip any, use the defaults: product "athra", a simple white mark, a calm blue family (hue ~211, X blue #1D9BF0 for X UI), "finds high-intent people on X and shows the post that proves it", signals "hiring posts" / "asking for recs" / "competitor complaints", offer "100 free leads, no subscription".
</inputs>

<direction>
A 70.8 s product launch film, 1920x1080, 60 fps (f0–f4245), with voiceover and music. Feeling: a founder's bad day turning into relief. Clean white SaaS world, soft 3D, everything tilts in real perspective.
Palette: my brand colours mapped onto these roles; if I give none: white page, soft blue gradients (#FFFFFF → #EAF3FC → #BFDCF6), mid blue #8EC1F0, deep blue #2F6FC0, X ink #0F1419, grey #536471, border #EFF3F4, X blue #1D9BF0 only on X UI. Captions in Poppins 600, UI in Inter. No purple, no orange.
Background for brand scenes: a 160 px tile grid (2 px white lines at 55%) over a soft radial gradient, a few tiles slightly brighter, slowly breathing.
Captions: short lines centred above the action, one accent phrase per line in the brand blue, words reveal as they are spoken.
Motion law: arrive fast, land soft. Nothing freezes. Real 3D (perspective, rotateX/Y, translateZ) on cards, tables and tiles. Blur follows speed. Every scene cut sits on the voiceover.
</direction>

<script>
Voiceover lines start at these times (s): 0.00 "Hm." · 1.08 "Okay." · 2.14 "Sent." · 3.04 "After a hundred DMs today, maybe someone will reply?" · 6.62 "Oh." · 9.74 "Let's be honest." · 11.14 "Your problem isn't what you sell." · 13.14 "It's spending hours building lists," · 15.56 "DMing people who are not interested," · 17.72 "and hoping volume will fix the problem." · 20.28 "It's time to change." · 23.06 "[Product] finds high-intent people on X" · 25.82 "and shows you the exact post that proves they're ready to buy." · 30.50 "You ask in plain English," · 31.78 "[Product] understands your offer, your market, and clearly defines who you should target and why they'd buy." · 37.78 "It then scans posts and bios on X to spot the words that signal intent," · 42.22 "like hiring posts, asking for recommendations, and complaining about a competitor." · 46.88 "[Product] checks every person and keeps only the ones it can prove" · 49.96 "and saves them to your pipeline, with the post, the link, and why they fit." · 54.64 "You stop wasting time on cold prospects." · 57.38 "You get a hundred free leads, each one with proof, without a subscription." · 61.78 "All of this from one prompt." · 64.22 "Find buyers when they're ready." · 65.98 "Try [Product] free." · 67.52 "Works in Claude and ChatGPT."
Never show the product sending, posting or messaging for the user. No invented stat

[Closing instruction: ask me for the inputs, then show me the beat map and 4 stills before you render the full film.]
````

---

<a id="5"></a>
## 5. 22-second square launch film with typed captions

Glass-UI launch trailer with real ElevenLabs voice takes, typed captions and a beat-synced drop. It asks you to pick one of four voice takes and approve 8 stills before the full render.

**Credit:** zero · **Format:** 22s, 1440x1440 · **You bring:** Pitch, logo, 3-6 screenshots, 40+ output images, brand colours and font, ElevenLabs key, a track

![Demo image](images/05-22-second-square-launch-film-with-typed-captions.jpg)

**Demo video:** [videos/05-22-second-square-launch-film-with-typed-captions.mp4](videos/05-22-second-square-launch-film-with-typed-captions.mp4)

**Prompt**

````text
<inputs>
Ask me for: my product's name, a one-line pitch, my logo, 3-6 screenshots of my product, 40+ images of what it makes (or photos of it), my brand colours and font, an ElevenLabs API key and voice ID, and a royalty-free song with a clear drop (the file and the drop's timestamp). If I skip any, use the defaults: "Ora 2", "an image model made for taste", free Unsplash and Pixabay images, Geist, ink #111214, the voice Samara X (19STyYD15bswVz51nqLf) on eleven_v4, and Pixabay "Cascade Breathe" (129.83 BPM, drop at 75.39s).
</inputs>

<script>
Write a 9-line voiceover in this shape and map every line to my product:
"This is [name]. A [category]... made for [value]. [Verb] in ANY style. Show it a [input] — and it just... gets you. The more you use it, the BETTER it gets. Tune its [setting]. Its [setting]. Its [setting]. Every [output] — exactly how you see it. [Name]. Out now."
Light emotion tags only: [softly] on the quiet lines, [excited] on the [Verb] line. The opener gets no tag and a plain full stop.
</script>

<voice>
Call the ElevenLabs API directly with my key, no MCP. Generate 4 takes of the whole script in one read and let me pick. If one line is off, regenerate only that line 4 times and splice the best one into my take.
Cut every pause over 0.28s down to 0.2s, then level each phrase 85% of the way to the median level, changing gain only inside the pauses.
For word timings, cut the read at every pause of 100ms or more, transcribe each chunk on its own with Whisper and pin each chunk's first word to its measured onset. One Whisper pass puts words up to half a second late.
</voice>

<direction>
A 22 second square launch film, 1440x1440 at 60fps, in the style of an AI lab's launch: a white page, one typeface, black ink, real images, and every caption typed word by word at the exact moment it's spoken.
Every control (the prompt bar, the settings panel, the caption pill) is liquid glass: the scene behind it frosted, its edge bending that scene like thick glass, a top sheen, a bright rim and a soft lift shadow. Glass on plain white shows nothing, so put a slow pastel aura in my brand colours, or a blurred wash of the photo, behind it.
The one word she stresses types in a gradient of my brand colours with a faint glow behind it.
Motion rules: the camera always drifts (a 1.0 to 1.04 push per scene, and when one scene hands its content to the next, the next starts at the zoom the last one ended on), nothing pops in (fades of at least 0.3s, eased), images switch on 16th notes with a click each, scene changes land on phrase starts, and the music's drop lands on the [Verb] line. No full stops on screen.
Banned: selection-box highlights, beat-snapped slams, white flashes, 3D, templates.
</direction>

<structure>
Seven scenes, each hung on the voice:
1. "This is [name]": a collage of my images drifts out as the name types in big, then the category line replaces it.
2. "made for [value]": full-bleed flashes of my best images on 16th notes into the drop, with the line typed over them in white.
3. The drop: a glass prompt bar types a short prompt, then the result card switches style on every 16th, with a black style chip that rolls to each new name and a strip of thumbnails.
4. "Show it a moodboard": 9 images fly into a 3x3 grid, then ring around the result as "It gets you" types.
5. "The more you use it, the better it gets": two typed lines, the stressed word in the gradient.
6. The settings: a glass panel of 3 sliders, each moving as she names it. The picture shifts hue, rolls new seeds on 16ths, then turns poster, and a blurred wash of its own colours shifts with it behind the glass.
7. "Every [output], exactly how you see it": 120 of my images burst from the centre behind a glass caption pill, then collapse into my logo as the name types, with "Out now" underneath. Hold 2s.
Swap the prompt bar, the results and the sliders for my product's real input, outputs and settings.
</structure>

<sound>
Start the song so its drop lands on the [Verb] line, and anchor the beat grid there.
Duck the music under the voice with a 3-band sidechain (lows 30%, mids 85%, air 55%; 0.3s hold, 50ms look-ahead, 0.5s release), then move each phrase's mids until the voice sits about 9 dB over the music between 300 Hz and 4 kHz.
One downloaded Mixkit SFX per event, placed by its measured peak: a click on every image switch, a key on every typed letter, a soft landing on the stressed word, whooshes, and impacts on the drop and the logo, trimmed around their peak (many are 4 second risers). Fade the music on a dB curve under the end card. Loudnorm to -14 LUFS.
</sound>

<build>
1. One HTML canvas. Every frame is a pure function of time inside seek(t), and every caption and cut reads the word table.
2. The glass: snapshot the canvas behind the shape, blur it about 14px for the body, draw a lightly blurred copy magnified about 1.06x in a 12px band along the edge, then add the milk, sheen, rim and shadow.
3. Render with Playwright at 60fps with 8 motion-blur subframes, then encode with ffmpeg.
4. Before you show me anything: a contact sheet of stills, a frame-diff scan for single-frame pops (only the 16th-note runs may jump), and the voice-over-music ratio for every phrase.
</build>

<gotchas>
A [warmly] opener comes out whispered and [excited] sounds fake. A highlight box behind a word looks like a Windows text selection. If a scene's camera restarts at 1.0 mid-handoff, the zoom snaps. A 0.05s fade reads as a pop-in.
</gotchas>

<start>
Ask me for the inputs, write the script, send me 4 voice takes to pick, then show me 8 stills before the full render
````

---

<a id="6"></a>
## 6. "Frame by Frame" prompt-box launch video

The product story told through one prompt box: the user types a request, a page answers it, two feature cards stack. Great for AI products and search tools.

**Credit:** dawood46 · **Format:** 1080x1080 · **You bring:** Product name, logo, the prompt line, the answer page text, two feature names, a track

![Demo image](images/06-frame-by-frame-prompt-box-launch-video.jpg)

**Demo video:** [videos/06-frame-by-frame-prompt-box-launch-video.mp4](videos/06-frame-by-frame-prompt-box-launch-video.mp4)

**Prompt**

````text
<inputs>
Ask me for: my product name, a logo (or let you draw a simple mark), the one-line thing a user types into the prompt box, the page that answers it (title + 2–3 sentences with one key phrase), two feature names for the stacked cards, and a music track. If I skip any, use the defaults: product "Frame by Frame" living inside its Whop hub, a viewfinder mark (four corner brackets around a bold "FF"), prompt "Make a launch video for my app", a lesson page titled "2.1 Choose a reference", cards "Launch" and "Sound", and Mixkit's free house track "Rising Forest" slowed to 124 BPM.
</inputs>

<direction>
A 12 second square product sting, 1080x1080, frame numbers at 29.97 fps (f0–f359), master rendered at 59.94 fps. Apple-keynote feel: soft, white, bright blue, glassy. The camera never cuts on a still frame: every shot enters already moving (exponential ease-out, 12–19% of the remaining distance per frame) and leaves on an accelerating move or a blur ramp. Blur follows speed and direction on every move.
Palette: page #FDFDFB, haze #B7CFEB, ice #E6F0FA, deep blue #294376 → #769CC2 sky gradient, navy #1E2F52, accent blues #2F6BFF / #3CC8F0 / mint #4ED6A0, white. Type: Inter (400/500/600/700). No purple, violet, magenta or orange anywhere.
Story: the product header rises out of a blue haze inside a light app window → a cursor glides in, turns to face where it's going, grows on hover and clicks the logo → hard cut on the music drop to the app icon with four squares orbiting into a cross → the icon collapses into a Mac menu bar → the cursor clicks the menu-bar icon, a frosted glass prompt box springs out and the prompt types → whip-tilt up through a light-blue flash into the answer page scrolling into place → a card rises over it → blur-dissolve to two stacked cards with giant frosted-glass titles → blur-dissolve to the lone logo disc → hard cut to a black end card with a glowing wordmark.
Banned: crossfades, frozen frames (except one hold in S7), stock UI kits, glows on UI text, Math.random, anything that looks like a template.
</direction>

<structure>
Coordinates are px on the 1080 stage. Music beat k = 0.048 + 0.4838·k s (124 BPM, one beat = 14.5 frames). The three hard cuts f72, f101, f159 land 2 frames before a beat: keep these exact frames.
S1 f0–71, header + window + click: haze #B7CFEB fading to #FDFDFB by f28, keep a blue floor glow #DBEEFD at the bottom. Header on one line: logo disc ⌀132 (#FBFCFE, 1px rim #E8E8EA, dark mark), the product name (Inter 500), a dark capsule pill "on Whop" (#2F2E2F, white text); the whole lockup spans x474–1063, centre line rises y932 (f0) → 776 (f2) → 683 (f5) → 608 (f10) → 546 (f24) → 536 (f37), drifting 1 px/frame after. Name appears f2 blurred, pill f4–5 heavily blurred and sliding 15 px left as it sharpens. A light hub window (radius 93, fill #FCFDFF, top band #F1F6FF, blue inner floor glow) fades in around it: opacity 0 to f14, 0.53 f15, 0.7 f19, 1.0 f24; top-left corner (408,405), runs off the right and bottom. Inside: a search pill in the top band, a left icon column (Courses icon at (537,739), faded Chat icon at (537,900)), and a course card from (764,700) off-frame with its cover image, title and "Course · 8 lessons". Cursor (black macOS arrow, white outline, 32x39) appears f27 at (891,393), glides left decelerating to (770,383) f44, rotates to point down-left f47–51 as it dives, lands on the disc's lower right (629,564) f56 → (587,546) f59 → (555,531) f71; grows ×1.55 on hover from f56; a soft ice ring (#D5F3FF → #F7FEFF, outer ⌀174) lights around the disc from f53. Camera zooms about (540,540): 1.0 f46 → 1.2 f60 ease-in-out, holds f61, then eases out accelerating to 1.04 at f71 while the cursor presses (shrinks 15% f69–71).
S2 f72–100, icon + orbit: navy squircle app icon (#294376 → #1E2F52, white mark), 276 px at f72 shrinking ease-out to 178 px by f86, radius 28% of width, on a grey halo disc #E9E9E7 growing ⌀240 (f75) → 326 (f86). Four 92 px squares (radius 26) spin in counter-clockwise, decelerating, and lock into a cross at orbit radius ≈216 by f86: white (1px #E3E8EF edge + faint shadow) left, #2F6BFF top, #3CC8F0 right, #4ED6A0 bottom. f88–100: the icon shrinks accelerating to ≈40 px, the squares slide into a row on its right (white slips behind the icon), blur ramps 0.3 → 6 px.
S3 f101–158, menu bar + prompt: white page above a black laptop bezel band (y425–475, top highlight #686866), a dark navy menu bar (y477–538), wallpaper below = the blue sky gradient with thin white line art (one big circle, two horizontal lines, one vertical, a four-point sparkle at a crossing, soft teal glow top-right). Menu bar right cluster in white: Wi-Fi, battery, toggles, the product mark at x531–584, three ⌀36 dots #2F6BFF / #3CC8F0 / #4ED6A0 at x612, 661, 709, "Mon Jun 22  9:41 AM" 34 px. Enters blurred 3 px and settling by f110. Cursor rises from below (f102), sits on the mark, presses f113–117. Camera pans content right +125 px f115–130 (fastest f118–120). A frosted glass box (white-blue glass over the sky, bright top rim, radius 60) springs out from under the mark f116: width peaks 744 at f126 and settles 726x228 by f138 around x196–922, y568–797. The prompt types from f121 (first legible "Make ") to f150 (complete) at about 1 char/frame with a 1-frame hold every 2–3 chars; caret always on; three white outline icons along the bottom; send button #2F6BFF ⌀51 with a white up arrow. From f136 the whole scene drifts up, accelerating into a whip-tilt (f158 moving ≈25 px/frame, vertical blur ≈6–8 px) while the page tints #E6F4FE over f154–158.
S4 f159–186, answer page: a light course lesson page (breadcrumb, title, body): text column x120, body 47 px Inter 400 grey #BCBCBA, line pitch 58, one key phrase ("frame for frame") in black 600. It arrives smeared and 420 px low, scrolls up with offsets 420, 315, 210, 170, 140, 116, 96, 81 (f166) … 14 (f175) … 0 (f180), then creeps −6 px by f186. Blur 24 px (f159) → 1.5 (f165) → 0. Flash #E2F4FE fading to #FDFDFB by f165. A cursor pointing straight up rides the scroll and stops under the key phrase (≈(450,591) f180), then drifts right.
S5 f187–214, card: a white card (x203–878, runs off the bottom) rises over the page: cover image 627x536 inset 24 px, radius 64, a light grabber bar at its top centre, caption semibold 38 px black, sub-caption grey 23 px. Cover top y642 (f187) → 456 (f191) → 395 (f196) → 369 (f200) → 348 (f205), then keeps drifting up ~4 px/frame. Card blur peaks 3.8 px at f189, sharp by f201; the page behind blurs to ≈2.5 px. Exit f207–214: card shrinks ~5% and rises while the whole frame blurs 1 → 7 px; cut at the blur peak.
S6 f215–244, two cards: white page, two stacked cards 538x348 (radius 57, gap 36) centred on x540, top card settling at y168 by f230, bottom at y552. Each: cover art (no text baked into it), a frosted pill top-left ("Module 3" / "Module 5"), a frosted round "•••" top-right, and a huge bold title along the bottom edge made of frosted glass (a blurred, lightened copy of the image clipped to the letters, cut off by the card's bottom edge): "Launch" and "Sound". Both enter blurred 12 px and sharp by f224; the top card enters 8% large and rises from y264; the bottom card rises from y927, staggered behind it. They drift up 3 px/frame f230–238, then accelerate up and blur out into the cut.
S7 f245–300, logo disc: page #FDFDFB, disc ⌀168 #F6F6F6 with the dark mark, rises into the centre (top y569 f245 → 491 f250 → 468 f255 → 456 f269) with a vertical smear on the cut frame, holds still f269–287 (the only frozen stretch), then shrinks accelerating to ⌀123 at f300.
S8 f301–359, end card: black radial background (#020204 corners, ≈#272729 around the word), the wordmark in Inter 600, white #F3F3F5 with a tight glow plus a wide soft halo, centred (540,540). Word width: ≈1650 px f301 (horizontally smeared, zoom streaks) → 1350 f302 → 1110 f303 → 1049 f304 → 734 f309 → 678 f311 → 563 f320 → 516 f342 (≈1 px/frame shrink) → 492 f350, then collapses ease-in: 450 f355 → 267 f359 with blur rising to 3.5 px. The film ends mid-collapse.
</structure>

<build>
1. One HTML page, 1080x1080, drawn by seek(t) as a pure function of the frame number. No CSS transitions, no timers, no Math.random (seeded hashes only). Shots register as {f0, f1, render(localFrame)}.
2. Every value is continuous in the frame number (the 59.94 master renders half frames): animate with keyframe tables kf(frame, [[f, value], ...], ease) and per-frame lookup tables with linear interpolation. No Math.floor on motion.
3. Blur: CSS filter blur for round blur, SVG feGaussianBlur with separate x/y stdDeviation for directional smears. Zoom smear on the end card = 20–30 scaled, faded copies of the word. Frosted glass = a blurred, lightened copy of what's behind, clipped to the shape.
4. Cursor: one SVG macOS arrow (black fill, white outline, soft shadow) with rotation and scale, reused in S1, S3, S4.
5. Sound (no voice), exactly 12.075 s: music at 124 BPM, soft intro, the drop at 2.47 s (beat 5, the f72 cut leads it by 2 frames). Synthesized SFX: soft impact 0.10 s; whooshes peaking at the cuts 2.402, 3.370, 5.305, 10.043 s; transition hits exactly on 6.240 s and 8.175 s; clicks at 2.33 and 3.83 s; very quiet key ticks every ~32 ms over 4.04–5.00 s; a soft shimmer at 10.05 s. Master to −14 LUFS, true peak −1 dBTP, no fade except the last 60 ms.
6. Render with Playwright (one screenshot per frame, fonts loaded first), encode H.264 yuv420p at 60000/1001, mux the audio.
</build>

<gotchas>
Measure text only after the fonts load. A long product name won't fit where a 5-letter name did: scale the whole lockup (disc gap, name, pill) to fit the span x474–1063, don't let the pill fall off-frame. A white orbit square vanishes on the white page without a 1px edge and a faint shadow. Don't put images with their own text inside the S6 cards, or the glass title doubles up. Keep the cut frames exact even where they don't sit on a beat. Nothing freezes except S7 f269–287. Heavy blur tables can wipe a shape out completely: if a frame looks empty, lower the blur until the shape still reads.
</gotchas>

<start>
Ask me for the inputs. Then show me 4 stills (f40 header in the window, f86 icon cross, f150 finished prompt, f230 the two cards) before you render the full film.
</start>
````

---

<a id="7"></a>
## 7. Apple-style launch video, zero external tools

Pure-code keynote-style launch: opening wordmark, glass UI, a stage, a wall of results. It shows you the beat map and four stills before it commits to a full render.

**Credit:** zero · **Format:** 1440x1440, code-only · **You bring:** Brand name, photos, a royalty-free track

![Demo image](images/07-apple-style-launch-video-zero-external-tools.jpg)

**Demo video:** [videos/07-apple-style-launch-video-zero-external-tools.mp4](videos/07-apple-style-launch-video-zero-external-tools.mp4)

**Prompt**

````text
<inputs>
Ask me for: a one-word brand name for the wordmark (a verb works best), 9 to 12 high-res photos, a royalty-free song around 120 BPM with a drop and a quiet breakdown (Mixkit, free for commercial use), and a free stock clip of a plain wall with moving plant shadows (Pexels).
</inputs>

<direction>
An Apple-keynote launch film, 2D only, one continuous take. Every scene is made out of the previous one: nothing fades, blurs or cuts. Objects change shape instead: text rises out of a mask line, icons pop from zero on a spring, bars draw across, pages push, and a black shape floods the whole frame and contracts into the next scene. Warm off-white canvas, black UI, iOS 26 liquid glass over the photos. Archivo (wdth 125, weight 800) for the wordmark, Geist for UI. A cursor drives every change with real clicks, drags and long-presses. The camera zooms screen-studio style so each moment fills the square, and the cursor scales with it.
Banned: crossfades, blur-ins, brightness "developing", 3D flips, particles, glows, holds longer than 1s, anything that looks like a template.
</direction>

<structure>
120 BPM, 54 beats, something happens on every beat.
Open: the wordmark squeezes into its own period like an accordion, the dot grows into a black pill, a label rises inside it. Click: six iris blades close over the label and snap open onto a photo. The circle becomes a square, shrinks, the grid unfolds from behind it like a paper map (center, plus, corners), reflows into a bento, and a click zooms into one tile, landing exactly on the drop.
Glass: a glass word pops in letter by letter, melts into a droplet that stretches into a glass toolbar. The adjust icon turns it into a slider. Dragging relights the photo from day to golden hour (two aligned shots), and the knob turns into a glass lens while held. It lifts into a glass orb, the next photo opens inside it as a circle, and the orb expands into a lock screen: glass clock digits, date, and a home bar that stretches into a glass music player.
Stage: the lock screen pulls back into a phone (the bezel grows out of the screen edge). The Dynamic Island stretches like liquid, pinches off, flies over and grows into a Mac window that rolls up like a blind. Long-press the wallpaper, drag it onto a Safari tab, the page pushes in, drop it and it becomes the hero of a landing page. Scroll: the hero morphs into a framed print on a product card, with the mat and molding growing out of the photo's edge. Pick a frame color (it paints across) and a size, then the nav button flies down into "Order print".
Order: one black shape keeps morphing: Ordered ✓ → Printing % → On its way (a van on a route) → Delivered ✓.
Wall: the delivered circle floods the frame edge to edge, holds black for a beat, and contracts into the framed print hanging on the real wall footage. The same iris opens onto the print, closes again, the frame floods the screen and contracts into the pill → the dot → the letters spring back out, landing on the beat return. Last frame = first frame.
</structure>

<build>
1. One HTML file, square 1440x1440. Every style is computed from time inside an async seek(t): no CSS transitions, no timers, no state between frames.
2. Springs are closed-form step responses. A value with many targets is the sum of one spring per change, so it stays a pure function of time.
3. Liquid glass: each glass element holds its own clone of the scene behind it, filtered with an SVG feImage displacement map (a rounded-rect distance field) through three feDisplacementMaps at slightly different scales for chromatic edges, plus a rim light. Glass letters: a canvas distance field per glyph gives the map, mask and highlights.
4. Goo: blur + alpha threshold, then composite the source atop it so the glass stays sharp inside.
5. Iris: 6 blades around a hexagonal aperture. Each blade is its two vertices, both edge extensions and the SHORT arc between them.
6. Wordmark squeeze: every letter moves toward the dot by the same factor and its drawn width follows (narrow the wdth axis, scale the rest), so the letters stay touching.
7. Footage: re-encode all-intra (ffmpeg -g 1), load it as a blob URL, await 'seeked' before drawing each frame.
8. Sound: a downloaded SFX for every event (Mixkit), never synthesized, each placed by its measured peak. The song starts on a downbeat: the zoom lands on the drop, the wall sits in the breakdown, the wordmark returns with the beat. Loudnorm to -14 LUFS.
9. Render with Playwright: 4 subframes per frame blended with ffmpeg tmix, 60fps. Check one frame per beat, then scan for single-frame pops (frame-difference spikes 3x their neighbours).
</build>

<gotchas>
backdrop-filter: url() misreads displacement maps in Chromium, so clone the scene instead. A flood must overscale past the corners and take about 0.3s, or half the screen changes in one frame. A child with visibility: visible shows through a hidden parent, so use inherit. Text that swaps inside a morphing shape needs its own mask. python http.server can't range-seek video, so use the blob URL.
</gotchas>

<start>
Ask me for the inputs, then show me the beat map and 4 stills (open, glass, stage, wall) before you write the full film.
</start>
````

---

<a id="8"></a>
## 8. 30-second SaaS launch video in Remotion

The shortest strong launch prompt in the set. It reads your landing page and codebase to pull the real copy, colours, font and logo, then checks its own frames before showing you.

**Credit:** Axel Schapmann · **Format:** 30s, Remotion · **You bring:** Your landing page and repo

![Demo image](images/08-30-second-saas-launch-video-in-remotion.jpg)

**Demo video:** [videos/08-30-second-saas-launch-video-in-remotion.mp4](videos/08-30-second-saas-launch-video-in-remotion.mp4)

**Prompt**

````text
Act as a senior motion designer and build a 30-second launch video for [product] in Remotion, entirely in code so I can edit and re-render it: first read my landing page and codebase to pull the real story, copy, colors, font and logo file (trace the logo to SVG so it stays sharp and can be animated), then write the video as one story (why the market matters, why it's painful today, how [product] fixes it, what you get) in 4 to 5 scenes with one short title each, animate everything like a premium product film (kinetic typography word by word, spring easing, smooth camera pushes and pans, depth and glow, elements that build in on the beat instead of just appearing), keep each scene on screen long enough to read, add one soft sound effect for every element that appears and silence otherwise, and end on a memorable animated logo reveal with the tagline and URL, then render it, check the frames yourself and fix anything that overlaps, clips or feels rushed before showing me the result.
````

---

<a id="9"></a>
## 9. 40-second black-and-white release film

Beat-by-beat structure for a model or tool release: research and cite every fact first, then eclipse, terminal, benchmark bars, pricing, end card. Swap the product, keep the structure.

**Credit:** Abdul Shakoor · **Format:** 40s, 1920x1080, 60fps · **You bring:** The product, its facts and real benchmark sources

![Demo image](images/09-40-second-black-and-white-release-film.jpg)

**Demo video:** [videos/09-40-second-black-and-white-release-film.mp4](videos/09-40-second-black-and-white-release-film.mp4)

**Prompt**

````text
Make a 40-second launch film for Grok 4.7 (released Sept 21, 2026), 1920x1080, 60fps, pure code.

Research first: verify every fact and benchmark from real sources. Put nothing on screen you can't cite.

Style: black and white only, xAI look. Wide heavy font (Archivo, width 125, weight 800) for headlines, Geist for UI. Use the real Grok logo. Every transition is the Grok slash sweeping across the frame.

Structure (120 BPM, 20 bars, something happens on every beat):
0-8s: an eclipse ignites. "Some problems take hours." A timer races. "Grok 4.7 was trained for them." A slash cuts the eclipse and it becomes the Grok logo on the first hit.
10-20s: a Grok Build terminal. A prompt types. Plan. Search. Build (8 agents in parallel). Verify.
20-24s: breakdown. Code lines pull back into a galaxy. Counter to 500K tokens.
24-28s: word slams: Coding. Agents. Knowledge work. Then half a beat of silence.
28-32s: drop. Benchmark bars slam in, with the source on screen.
32-40s: pricing, "Available now", then the logo end card.

Build: one HTML file where every frame is computed from time (seek(t)), animated with spring physics. Compose the music yourself in Python at 120 BPM with a breakdown and a drop. Place every sound effect on its beat. Render with Playwright, 4 subframes per frame for motion blur, encode with ffmpeg. Check one frame per beat before the full render.
````

---

<a id="10"></a>
## 10. 25-second square launch trailer, loud poster style

Cobalt-and-cream poster look, a 3-step product story, launch date and domain on the end card. Defaults show the shape of a good input set.

**Credit:** @twoclipping · **Format:** 25s, 1440x1440, 60fps · **You bring:** Product name, 4-word tagline, 3-step story, launch date and domain, a track, creator clips

![Demo image](images/10-25-second-square-launch-trailer-loud-poster-styl.jpg)

**Demo video:** [videos/10-25-second-square-launch-trailer-loud-poster-styl.mp4](videos/10-25-second-square-launch-trailer-loud-poster-styl.mp4)

**Prompt**

````text
<inputs>
Ask me for: my product's name (one lowercase word), a 4-word tagline, the 3-step story of what it does, a launch date and domain, a royalty-free song with a clear drop, 4 vertical talking-to-camera clips and 12 portrait photos. If I skip any, use the defaults: "castr", "ugc ads, cast by ai", write a brief → scan 1,000 creators → cast 4, Mixkit "Cat Walk" (129.6 BPM, drop at 29.7s), free Pexels clips and portraits, and transparent stickers from Pixabay (serum, mic, megaphone, vintage camera, spotlight, lips).
</inputs>

<direction>
A 25 second square launch trailer, 1440x1440 at 60fps, loud poster style. Cobalt #2B3BFF, ink #0E0F1F, cream #F6E4C6, pink #FF7DC7, tangerine #FF5A1F. Archivo 900 extra-condensed for names, expanded for headlines, Geist and Geist Mono for labels. Op-art sunburst, scrolling waves, film grain. Real media only: the clips play inside the design, and the stickers get a white die-cut border and a soft shadow.
Motion rules: the camera never stops (a slow 1.03-1.07 push on every scene), nothing pops in (letters rise through a mask line one by one), nothing snaps to the beat (patterns rotate continuously), swaps are carousel glides of about 0.55s, colour changes fade over about 0.35s, stickers ease in and then keep a slow sway. No full stops after the wordmark or any headline.
Banned: beat-snapped rotations, pop-in slams, white flashes, crossfades between scenes, hard cuts, templates.
</direction>

<structure>
54 beats. The song starts 8 beats before its drop.
Beats 0-8: a cobalt sunburst turns around a breathing cream disc. The wordmark types in with a gliding caret and the tagline pill rises. The disc floods the frame into the drop.
Beat 8, the drop: the cream becomes the face of a 3D box and "ONE BRIEF" rises letter by letter. The camera pulls back to the box floating on waves. On beat 12 it turns to "1,000 CREATORS" (stacked, with outlined echoes), on beat 14 to "ZERO DMs".
Beats 16-22: a whip to a dark desk. A tangerine "BRIEF #042" ticket types its rows (product, vibe, cast, due), stickers drift on, a polaroid of a real clip drops onto the corner, and a "NOW CASTING" stamp presses down on beat 20.
Beats 22-34: the casting stage. A crowd of black and white portraits in an arc, a 3D stage block, and the creators gliding through like a carousel. Each plays live in a big disc in black and white, with their name in pink on the stage, their followers, and a MATCH % that counts up. One beat later a "CAST ✓" stamp lands and the clip fades to colour. A counter rolls 1/4 to 4/4.
Beats 34-39: pink floods out of the last disc. The disc morphs into a phone screen (the clip keeps playing) and fans into 4 phones playing all 4 creators, with views counting up. "4 ADS" and "BY FRIDAY" rise.
Beats 39-44, the music's break: the pink floor drops away and a cream "JOIN THE WAITLIST" ticket glides down onto the sunburst. On the pickup its stub tears off.
Beats 44-54: the ticket body morphs into a poster arch. The wordmark rises in, then the tagline, then an info bar slides up in 3 blocks (date, numbers, domain) and a ticker runs round the frame edge. Then it all folds back into the opening disc, so the last frame is the first.
</structure>

<build>
1. One HTML canvas. Every frame is a pure function of time inside seek(t).
2. A beat map in beats, B = 60/BPM, with the song placed so its drop lands on beat 8.
3. The 3D box is an orthographic projection: each face is a 1440px offscreen canvas drawn with an affine transform and shaded by its normal.
4. Cut the clips to 30fps JPEG sequences with ffmpeg, draw frame floor(t*30), and do the black and white with ctx.filter.
5. Trim the sticker PNGs and add the die-cut border by dilating their alpha.
6. Sound: a downloaded SFX for every event (a shutter on every cast, whooshes on the glides, key clicks on the typing), each placed by its measured peak. Loudnorm to -14 LUFS.
7. Render with Playwright at 60fps with 8 motion-blur subframes. Scan for single-frame pops, then compare its motion against a reference video (hard jumps per second, share of still frames).
</build>

<gotchas>
A pattern that rotates one notch per beat reads as stutter: rotate it continuously, and pick each ring's speed so it lands on the same pattern at the last frame. 4 subframes ghost on fast whips, so use 8. A layer whose background is a huge flood circle still covers the screen after sliding down one frame height, so switch it to a full-frame rect once it has flooded. Counters read the frame's time, not the subframe's. The disc must morph inside the same camera transform as the scene it leaves, or it jumps.
</gotchas>

<start>
Ask me for the inputs, then show me the beat map and 6 stills (open, box, brief, casting, phones, poster) before you render.
</start>
````

---

<a id="11"></a>
## 11. Looping product launch template with morph transitions

"One job in, three results by morning" told as a 24-second loop where every scene morphs into the next. Works for any automation or agent product.

**Credit:** @twoclipping · **Format:** 24s, 1440x1440 loop · **You bring:** Product name, the one job, three results, a night and a day photo, a song

![Demo image](images/11-looping-product-launch-template-with-morph-trans.jpg)

**Demo video:** [videos/11-looping-product-launch-template-with-morph-trans.mp4](videos/11-looping-product-launch-template-with-morph-trans.mp4)

**Prompt**

````text
<inputs>
Ask me for: my product's name (one lowercase word, it becomes a black wordmark with a period), the one job a user hands it before bed, the three results it reports by morning, two photos of the same place at night and by day (aligned, so a crossfade reads as a real sunrise), one sunny daytime photo for outside the logo, and a song with a big hit near its start. If I skip any, use the defaults: "nightshift", "book 10 sales calls this week", 200 leads found / 200 emails sent / 10 calls booked.
</inputs>

<direction>
A 24 second square product launch video, 1440x1440 at 60fps, 2D only, one continuous take that loops. The whole video happens inside the period of the wordmark. Outside it's daytime (the sunny photo behind a black wordmark). Inside it's the night photo under iOS-style glass panels (the blurred photo behind each panel, a tint, a rim light). Nothing cuts: every scene grows out of the last, shapes morph, dots fly, colours change under floods. Every morph glides 0.8s on cubic-bezier(.45,0,.15,1) and the camera zoom rides the same curve. Geist, the real macOS pointer, soft shadows that grow with each shape's height.
Banned: flat or gradient backgrounds made in code, camera zooms into tiny points, hard cuts, crossfades between scenes, bouncy springs, particles, glows, holds longer than 1s, cropped type.
</direction>

<structure>
Beats are the song's. The song enters on its big hit as the first pill appears.
Open: the letters slide into the period and vanish into it while it glides to the middle. The period opens like an iris onto the night inside it, and "you log off at 6", then "[product] doesn't", roll through one mask line over the night photo.
Ask: a glass "Ask [product]" pill springs in. The cursor clicks it, it glides into an input and the job types out.
Find: send shrinks the input to a dot that ripples into a 23x15 grid. A scan line sweeps it, 200 dots light up and a counter counts them.
Write: the lit dots pour into a glass email composer. A second, purple cursor labelled "[product]" types a personal opener and presses Send, and the counter runs to 200/200.
Night: the composer becomes a glass orb with a progress ring. A clock chip swaps 11:42 PM, 3:17 AM, 5:02 AM, 6:59 AM while the sky relights from night to dawn and "while you sleep" rolls in.
Results (beat 20): the orb turns black and goo-splits into the three result pills. The checks pop green.
Morning: the pills merge into a Dynamic Island that grows into a phone lock screen: the day photo, the date, a big 7:00, the bezel growing out of the screen edge. Three glass notifications stack in, and the cursor taps the first, which opens like iOS.
Proof: a week calendar (10 meetings pop in, a hover shows one's time), then a pipeline chart ($48,200 counts up, the line draws, a hover follows it). A black flood from the line's end becomes "Start your night shift →" and the cursor clicks it.
Out: the button shrinks into a dot, the whole scene closes down into it like an iris, and the letters slide back out of the period. The tagline rises. Last frame = first frame.
</structure>

<build>
1. One HTML canvas. Everything is a pure function of time inside seek(t): no timers, no state between frames.
2. One element morphs through every state (size, radius, colour, material) from a table of beat times, so retiming is one edit.
3. Render the inside world into an offscreen canvas and reveal it through the period with a circular mask. Never zoom the camera into the dot.
4. Glass: a pre-blurred copy of the photo clipped to the shape, then a tint and a gradient rim.
5. Goo: blur + alpha threshold on an offscreen layer for the split and the merge.
6. Sound: a downloaded SFX for every event, each placed by its measured peak. The song enters on its hit. Loudnorm to -14 LUFS.
7. Render with Playwright at 60fps with 4 motion-blur subframes. Scan every frame for single-frame jumps and fix each one.
</build>

<gotchas>
A camera zoom into an off-centre dot swings sideways and spikes, so open the dot instead. Ease a closing iris by area, not radius, or its first frames jump. A helper that sets globalAlpha must restore the caller's, or fading cards pop. Counters read the frame's time, not the subframe's, or the digits smear.
</gotchas>

<start>
Ask me for the inputs, then show me the beat map and 6 stills (open, find, write, results, phone, out) before you render.
</start>
````

---

<a id="12"></a>
## 12. Website URL to motion showreel

Paste your site and the model first explores the product, audience and visual identity, then builds the film. The most reused URL-to-video pattern in the library.

**Credit:** @0xPaulvibe · **Format:** Showreel, 16:9 · **You bring:** Your website URL

![Demo image](images/12-website-url-to-motion-showreel.jpg)

**Demo video:** [videos/12-website-url-to-motion-showreel.mp4](videos/12-website-url-to-motion-showreel.mp4)

**Prompt**

````text
make a dynamic motion graphics video about [PASTE YOUR WEBSITE HERE] that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.

First explore and understand the product, its audience, visual identity and what makes it interesting.

Turn that understanding into an insanely creative motion graphics film.

Keep it as short and concise as possible while still telling a compelling story and showcasing the product properly. Maximum duration: 60 seconds. Never stretch the video just to reach 60 seconds.

Don't make a generic product demo or SaaS explainer.

Don't just animate screenshots.

Use the actual product as inspiration for the story, visuals and animation.

Show what the product does through creative visual metaphors, UI animation, kinetic typography, cinematic camera movement, unexpected transitions, morphing interfaces, 2D and 3D motion and whatever other techniques make the film spectacular.

Use the product's existing branding, website and visual identity as inspiration.

Give yourself complete creative freedom. Don't follow a predictable storyboard. Surprise me.

The product should be understandable, but the main objective is to demonstrate how insanely good your motion design can be.

Actually create the finished video, not a storyboard, concept or explanation.

Make it feel like an award-winning motion designer created a personal showreel piece for this product.

Make every second count.

go absolutely wild.
````

---

<a id="13"></a>
## 13. URL to launch video in HyperFrames, plus the v2 feedback prompt

Two prompts in one: research the site and build a HyperFrames project, then a second pass that fixes slow, boring spots. The follow-up is the real trick.

**Credit:** @kaolti · **Format:** HyperFrames Studio project · **You bring:** Your website URL

![Demo image](images/13-url-to-launch-video-in-hyperframes-plus-the-v2-f.jpg)

**Demo video:** [videos/13-url-to-launch-video-in-hyperframes-plus-the-v2-f.mp4](videos/13-url-to-launch-video-in-hyperframes-plus-the-v2-f.mp4)

**Prompt**

````text
Create a launch video for [YOUR PRODUCT URL] using HyperFrames. Research [YOUR PRODUCT URL] yourself and identify its unique value proposition, then communicate that proposition accurately. Make the video exciting, engaging, modern, and worthy of a contemporary product launch. Its UI, colors, typography, branding, design language, and motion language should feel unmistakably Cosmos. Choose the concept, story, copy, pacing, imagery, and animation yourself. Build a complete, playable HyperFrames Studio project in this folder, review it at normal speed, and give me the Studio link.

Needed this prompt 2 to improve it:

I want you to examine your result visually. I want you to examine the rhythm of it, the speed of it, everything, and look for ways to improve it. Remember that the goal is to make it exciting, more energetic, and more fit for social media, meaning probably quicker cuts and just more subtle detail and more subtle polish across the board.

As I'm looking at it, in some places it feels a bit slow. In some places it feels a bit boring. I need you to make it 5x more exciting. Think about using maybe 3JS, maybe some shaders, maybe whatever you need, or something to make it more exciting and more creative. Just make it much more creative, clever, fun to watch, and more exciting to watch, so that even if you're 10 years old and you have no idea what the video is about, you still want to watch to the end because it's just so fun and so exciting. Please create a v2 of it based on this feedback. You need to visually inspect your result and find the gap between what I described and what you currently have.
````

---

<a id="14"></a>
## 14. HyperFrames launch template

The clean version of the URL-to-launch prompt with the "make it exciting, faster cuts" revision built in.

**Credit:** @noahxops · **Format:** HyperFrames · **You bring:** Your brand and website

![Demo image](images/14-hyperframes-launch-template.jpg)

**Demo video:** [videos/14-hyperframes-launch-template.mp4](videos/14-hyperframes-launch-template.mp4)

**Prompt**

````text
Create a launch video for (ur brand) using HyperFrames. Research (ur website) yourself and identify its unique value proposition, then communicate that proposition accurately. Make the video exciting, engaging, modern, and worthy of a contemporary product launch. Its UI, colors, typography, branding, design language, and motion language should feel unmistakably Cosmos. Choose the concept, story, copy, pacing, imagery, and animation yourself. Build a complete, playable HyperFrames Studio project in this folder, review it at normal speed, and give me the Studio link.
want you to examine your result visually. I want you to examine the rhythm of it, the speed of it, everything, and look for ways to improve it. Remember that the goal is to make it exciting, more energetic, and more fit for social media, meaning probably quicker cuts and just more subtle detail and more subtle polish across the board.
````

---

<a id="15"></a>
## 15. 3D motion film of your website

Turns a site into an 8-bar 3D film rendered in Blender. A Python timeline file is the single clock for capture, 3D and sound.

**Credit:** klöss · **Format:** 1920x1080, 30fps, Blender · **You bring:** Site repo or live URL, a hero model or views

![Demo image](images/15-3d-motion-film-of-your-website.jpg)

**Demo video:** [videos/15-3d-motion-film-of-your-website.mp4](videos/15-3d-motion-film-of-your-website.mp4)

**Prompt**

````text
Make an 8-bar 3D motion design film of my website: 1920x1080, 30 fps, Blender Cycles on GPU, headless, built entirely from code, in this folder.

INPUTS
SITE: [path to your site's repo, or its live URL]
HERO: [a .glb, 3 to 4 views of your character, or "the site's logo mark"]
AUDIO: [a WAV you own or licensed, with a clear drop, or "synth"]
LINE: [the one sentence the film proves]

STORY
Bar 1, hook: the site fills the frame, flat, and something alive inside it moves within 2 seconds. No title card.
Bar 2, premise: the hero breaks out of the page and the page splits into its sections as floating slabs.
Bar 3, drop: the first landing hits the music's drop.
Bars 3 to 5, proof: each landing switches one real section on. A landing that changes nothing gets cut.
Bar 6, breadth: every section lit in one frame.
Bar 7, thesis: the slabs fly back into one page.
Bar 8, close: a clean poster frame. Make the last frame match the first so it loops.

TRUTH
- Real pixels only. Capture each section of the running site with headless Chrome. Replace every clock the page uses (the performance timer, requestAnimationFrame, setTimeout and CSS animations) with a stepper so every frame is reproducible. Measure every target from the DOM.
- Never draw a screen, logo, number or claim that is not on the site. Cut empty sections.
- The look comes from the site: color, type, radius and easing tokens (from the code, or computed styles for a live URL), written into a style guide with the source of each. Anything not on the site is marked as a film choice.
- Banned: dark chrome, iridescent porcelain, a centered title over a gradient, fade-in on everything, particles that mean nothing.

TIMING
- One Python timeline file is the only clock: every event in beats at the track's tempo, with a check that fails on gaps. Capture, Blender and sound all read its JSON.
````

---

<a id="16"></a>
## 16. Research-first product showreel (Reactive Resume)

Tells the model to research the product, reuse the logo and icon assets from the app and render at 60fps with motion blur on text transitions.

**Credit:** @KingOKings · **Format:** Under 60s, 60fps, Remotion · **You bring:** Product name; your app running locally

![Demo image](images/16-research-first-product-showreel-reactive-resume.jpg)

**Demo video:** [videos/16-research-first-product-showreel-reactive-resume.mp4](videos/16-research-first-product-showreel-reactive-resume.mp4)

**Prompt**

````text
Do your research on Reactive Resume. Make a dynamic under-a-minute motion graphics video on Reactive Resume that shows what an incredible motion designer you are, like it's your showreel - Go all out!

If you need an idea as to how the UI looks inside the application, screenshots of every screen are available in a branch "ui-capture-2026-09-24" under /artifacts.

Provide me with questions and suggestions on how the theme and overall direction of the video should be, wait for my answers and then start building the video.

You may use Hyperframes or Remotion to generate the video, pick the one you feel most confident that you can get the best results out of.

The video must be super smooth, render at 60fps. Use motion blur on text between transitions to make it feel cohesive. Use the logo/icon assets that are already in the app.
````

---

<a id="17"></a>
## 17. 15-second launch video from a real brand kit

Animates the real SVG logo strokes, brand colours, font and UI components. All demo data fake, only real product claims, something moves on every beat. Names FirstSales; swap it.

**Credit:** @iuditg · **Format:** 15s · **You bring:** Your logo, colours, font

![Demo image](images/17-15-second-launch-video-from-a-real-brand-kit.jpg)

**Demo video:** [videos/17-15-second-launch-video-from-a-real-brand-kit.mp4](videos/17-15-second-launch-video-from-a-real-brand-kit.mp4)

**Prompt**

````text
Make a 15-second launch video for http://firstsales.io, an AI SDR (sales rep) for cold email. Make it showreel-grade: dynamic, kinetic motion graphics. Go all out.

Use the real brand: the FirstSales SVG logo (animate its strokes), the app's colors, Manrope type, icons, and UI components. The logo is a short stinger.

The product is the hero.

Rules: all demo data is fake (made-up people and companies, no real leads). Show only real product claims. Something moves on every beat. Text is never covered.
````

---

<a id="18"></a>
## 18. Landing page to 9-scene vertical video

Breaks your landing page into nine scenes, resets the copy word for word in web fonts and redraws the logo as SVG. Great for repurposing a page into Reels or Shorts.

**Credit:** @ponzponz15 · **Format:** 9 scenes, vertical, 60fps · **You bring:** Your landing page

![Demo image](images/18-landing-page-to-9-scene-vertical-video.jpg)

**Demo video:** [videos/18-landing-page-to-9-scene-vertical-video.mp4](videos/18-landing-page-to-9-scene-vertical-video.mp4)

**Prompt**

````text
1. Break the LP (landing page) down into 9 scenes and make it the structure of a vertical video. Reset the copy word for word in web fonts, and redraw the logo in SVG.

2. The people photos in the original image are about 150px and fall apart when enlarged -> regenerate in high resolution, calling Codex

3. Write the motion in HTML/CSS/JavaScript (the hair sway in WebGL), capture it frame by frame in the browser and make it 60fps. Do not use video editing software. BGM is Lyria 3 Pro.
````

---

<a id="19"></a>
## 19. 3D fly-over of your landing page

A 14.5-second camera flight over your real page, with a two-part closing line. It shows stills at seven timestamps before rendering.

**Credit:** zero · **Format:** 14.5s, 1440x1152, 60fps · **You bring:** Landing page link, brand name and logo, closing line

![Demo image](images/19-3d-fly-over-of-your-landing-page.jpg)

**Demo video:** [videos/19-3d-fly-over-of-your-landing-page.mp4](videos/19-3d-fly-over-of-your-landing-page.mp4)

**Prompt**

````text
<inputs>
Ask me for: my landing page link, my brand name and logo mark, a two-part closing line (a statement, then a short italic tail), and a 15 second track (optional).
</inputs>

<direction>
A 14.5 second 3D fly-over of my landing page, 1440x1152 at 60fps. The page lies flat on a bright studio floor (#f9fbfb in the middle, #f2f3f6 in the corners) with a soft wide shadow around it and 24px rounded corners. One continuous camera, never a cut: it starts low over the hero and glides backwards down the page at one steady speed while looking up it, rises straight overhead to show the whole page as one strip, dives into the hero and lands it as a card under a two-line title. Focus is razor thin in front of the subject and almost none behind it, so everything near the lens melts. Cards float a little above the page with soft shadows; photos, chips and the testimonial lift off and stand up toward the lens as the camera passes them. Four small tiles of my logo lift off beside the hero button and stay with the film until the end card. The title is Geist 500, the italic tail Instrument Serif.
Banned: cuts, crossfades, stops or surges in the glide, the camera turning or swinging sideways, zooming in and back out, glows, any text laid over the page before the end card.
</direction>

<structure>
14.5 seconds: flight 0-8.2s, rise 7.75-9.25s, overhead 9.25-9.47s, dive 9.47-9.97s, title card 9.97-14.5s.
The camera 56° off straight-down and 1360px from the point it looks at, centred on the top half of the hero, the phone or product mockup sharp, four 32px logo tiles beside the button → 0-0.6: the glide eases in from rest → 0.1-1.35: the tiles lift, grow to 140-200px and hang just outside the page's top corners while the hero's chips rise to 60-80px and stand up 30° → 1.25-1.6: the glide doubles to cruising speed as the hero falls behind → 1.6: the second section's title passes the centre of the frame, its photos blurred near the lens → 1.35-2.7: that section's main photos lift to 100-130px and stand up 46°, two of its chips fly up to about 200px, stand up 54° and pass the left and right edges at 2.5 → 1.2-2.4: the tiles trail the camera 300px down the page, then drift out of the top → 3.0-7.3: every following section passes through at the same steady speed, each one sharp as it crosses the middle of the frame and soft below it; a logo tile drifts past the left edge close and blurred at 5.4 → 5.45-6.3: the testimonial card rises from 22 to 112px, stands up 30° and shows a 34px white edge → 7.3-8.2: the glide eases off as the footer arrives, the footer title sharp at 8.0 → 7.75-9.25: the rise, zooming out at an even rate while the tilt flattens (8.15-8.95) and the page's bottom edge settles 42px above the frame bottom → 9.25-9.47: the whole page as one centred strip, creeping 3.5% closer → 9.47-9.97: the dive, the page's top edge pinned to the frame top while it grows, everything below the hero fading out, then the top drops to y 283 so the hero lands as a 1018px wide card with 38px corners and a soft shadow; two logo tiles sit on its top corners, one crisp at the right edge, two huge soft blurs drift in at the bottom corners → 10.02: a white badge pill (logo + brand, 21px) fades in at y 44 → 10.12: line 1 at 74px, one word every 0.06s → 10.36: the italic tail at 82px in grey #8b8b92, one word every 0.05s, each word rising 16px out of a 12px blur in 0.34s → 10.6-14.5: hold, the card creeping 2% closer, the tiles drifting a few px.
</structure>

<build>
1. Open my link in headless Chromium (Playwright) at 1440px wide, device scale 2, and scroll to the bottom once so lazy images and scroll animations finish. Mark the pieces that lift (cards, phone or product mockups, chips, feature photos, the testimonial, the hero button) with data-layer. Screenshot the full page with them hidden, then each piece alone on a transparent background with 28px padding, and save every piece's page position to a JSON.
2. One WebGL2 film page, 1440x1152, every frame computed from time inside seek(t): no timers, no CSS transitions. The page is a textured quad on the floor and each piece its own quad at its height, drawn lowest first with no depth buffer. Use mipmaps and 16x anisotropic filtering or the far text shimmers.
3. Drive the camera from one speed curve, never from a position key every half second. Focal length 1880px, 56° tilt, distance easing out from 1360 to 1700px and never back in, no turning. Speed down the page as a share of cruise (cruise is about 770 page px/s): 0 at 0s, 0.5 by 0.6s, held at 0.5 to 1.25s, 1.0 by 1.6s, held between 0.94 and 1.1 to 7.3s, then easing to 0.12 by 8.3s. Integrate it into the page position.
4. Depth of field per pixel: blur radius = 75 x (focus - depth) / depth in front of the focus and 6 x (depth - focus) / depth behind it, capped at 120px, 40 taps on a golden-angle disc, each tap read from a mip level matched to the blur. Keep the focus on whatever crosses the middle of the frame.
5. A lifted piece stands up by turning about its own middle, top edge rising toward the lens. Each casts a shadow on whatever is under it: the same picture in flat #1a2133, offset (0.10z, 4 + 0.36z), blurred 7 + 0.5z, 26% opacity.
6. Rise: zoom out in log scale with a smooth trapezoid speed (speeding up 7.75-8.35s, even 8.35-8.95s, slowing to a stop at 9.25s) and hand the glide over to a camera that holds the page's bottom edge at that 42px line from 8.3 to 8.65s. Dive: log scale on a quadratic ease in-out, then solve the look-at point from the pinned edge. A rounded-rect mask morphs from the full page to the hero, 24px to 38px corners.
7. Render with Playwright on the real GPU (--use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist): 60fps, 16 subframes across 0.7 of a frame for motion blur, H.264 MP4. The track's hit goes on 9.97s, whooshes on 8.66 and 9.80.
</build>

<gotchas>
If you can't run code on my computer, tell me straight away that you can only make a live preview here and that the MP4 needs Claude Code. Phones or cards that fade out with transparency show whatever is behind them, so fade them into the haze colour first and only cut to transparent at the very end. Keep most lifts tiny (20-40px) and lock the page before timing anything, because any change in a section's height shifts everything after it. Before the final render, measure a quick 30fps preview with optical flow: the speed down the page must never dip and the zoom must never turn into a zoom-in during the flight.
</gotchas>

<start>
Ask me for the inputs, capture my page, then show me stills at 0, 1.6, 2.5, 5, 6.5, 9.3 and 11 seconds before you render.
</start>
````

---

<a id="20"></a>
## 20. Prompt-to-website reveal

A user types a prompt, the page builds itself, the camera pulls back. The perfect clip for AI site builders and generators.

**Credit:** dawood46 · **Format:** 7.5s, 1920x1080 · **You bring:** Your product, the prompt, hero photo, background photo

![Demo image](images/20-prompt-to-website-reveal.jpg)

**Demo video:** [videos/20-prompt-to-website-reveal.mp4](videos/20-prompt-to-website-reveal.mp4)

**Prompt**

````text
<inputs>
Ask me for: the product the landing page is for, the prompt a user types, a hero photo for the page, a background photo behind the prompt box, and my model name for the label. If I skip any, use the defaults: a meme landing page "Monke" for a monkey who takes selfies, the famous public-domain monkey selfie from Wikimedia Commons as the hero, the CC0 "Baby goat jumping" photo from Wikimedia Commons as the background (mirrored so the goat leaps on the right), the model label "Opus 5.5", and Mixkit's free track "Voxscape".
</inputs>

<direction>
A 7.5 second prompt-to-website reveal, 1920x1080 at 30fps (226 frames), one continuous take: a prompt types, the send button is pressed, and the box itself becomes the finished landing page.
Look: blue-graded sky #294376→#769cc2 with thin white line graphics (two circles, two horizontal and two vertical lines, two diagonals, 4-point sparkles at the crossings, a blurred violet→yellow→teal rainbow glow top-right, light film grain). The background subject is a crisp, opaque, full-colour cut-out (hand-traced mask, 2–3 px feather) on the right. White prompt box, radius 18, soft shadow; Inter 34.8px/44.4px #121212; black send button with a white arrow; a grey "Opus 5.5 ⌄" label beside it. Freshly typed characters arrive indigo #24249a, pass through blue and maroon, and settle to #121212 over ~13 frames.
Page: full-bleed hero with the subject cut out on the right over a steel-blue sky #3b5876→#75a2c4, and a horizontal motion-blur smear of the subject trailing left. White Inter UI: logo top-left, nav Features/Pricing/FAQ/Download, an outline pill top-right, bold 63px headline, 23px paragraph, white pill CTA, three muted feature rows with icons, three muted wordmarks bottom-left.
Default page copy: logo "Monke"; pill "Made with Claude Opus 5.5"; headline "Smile Harder. Selfie / Smarter, Week by Week"; paragraph "Monke tracks grins, bananas, selfies and naps—then turns every photo into clear, motivating progress you'll actually feel."; CTA "Get the Banana"; features "Grin zones (Z1–Z5 time & trends)", "Banana scores (coach-ready)", "Auto-sync from any camera you steal"; wordmarks BANANA CO. / JUNGLE / OPUS 5.5. Give the monkey white shield sport sunglasses with a mirrored lens (yellow→orange→red→magenta→orange→yellow, vertical streaks, top highlight, drop shadow) along his eye line (25° tilt).
Banned: crossfades between scenes, stock UI kits, glows on the text, anything that looks like a template.
</direction>

<structure>
Default prompt typed: "Build a premium, modern meme-tech landing page for a monkey who takes selfies. Create a full-screen cinematic hero featuring a grinning macaque in sport sunglasses, positioned on the right side with generous negative space on the left. Use a bold white headline about taking better selfies, a short supporting paragraph, and a clean rounded "Get the Banana" CTA. / Add a minimal top navigation with logo."
f0–29, type: the box starts at x884 y635 709x112 and eases out to x570 y477 778x130 (90% there by f12) while the whole scene pulls back 7%. Typing starts on f4 with a real keystroke rhythm, reaches 30 characters by f26, then stalls. Four white selection handles hug the box corners.
f29–44, charge: a violet solarised wash floods the scene (peak f36). The box tilts back up to 12° (rotateX, peak f36), the handles fly out to the frame corners, and an ASCII field of % @ # ⨸ glyphs appears at the left and right edges. The box grows to a tall card x541–1374, y425→227. On f40–48 the rest of the prompt bursts in (about 50 characters per frame) and fills ~12 lines.
f48–63, settle: the tall card lands at x575 y227 766x626. The camera eases back toward the subject. A black cursor appears on f55 at (1455,595), pointing up-left, and grows to 112 px.
f64–96, press: hard cut to a 3.19x zoom on the send button (75 px becomes 239 px on screen), a pale pink wash across the top. The cursor swings in from the right (f64–68) and glides to the button (f68–80). Press f80–86: the cursor squashes to 0.9, the button inflates 12% and flashes Claude terracotta #D97757, and the box edge bulges under it. f93–96 the frame blurs 6 px under a lavender veil.
f97–120, reveal: wide shot. The page's hero photo zooms slowly behind (1.1% per frame). The box (763x596) drops from y60 to y245 with an ease-out, settled by f110. On f106–110 it turns grey, then goes dark from the bottom while a cyan band sweeps down through it (f111–121), wiping the text away.
f121–145, morph: the box grows into the page, from x576 y245 763x596 to full frame on a fast ease-out (half the distance by f127, full by f145). Its fill is glass: a dark veil at the top, a cyan→white band sweeping down and out, white fading away. Every page element slides from inside the box to its final place on one progress curve (50% at f130, 90% at f147, done at f161). The headline types two lines at once from f122 to f158.
f161–224, pull back: the page shrinks around its centre onto a flat #dddddd background, from 1920 px wide to 1344 px (1634 by f173, 1404 by f190, 1344 by f214). The hero's motion blur strengthens as it goes. f225 is black.
</structure>

<build>
1. One HTML file, 1920x1080, rendered from seek(t). Every style is a pure function of the frame: no CSS transitions, no timers, no Math.random. Use seeded hashes.
2. Animate with keyframe tables, kf(frame, [[f, value], ...], ease), interpolating numbers or arrays. Every move above is a table of these keyframes.
3. Cut-outs are SVG masks from hand-traced polygons with a 2–3 px Gaussian feather. The motion-blur smear is a scaleX-stretched copy through an SVG horizontal blur (feGaussianBlur stdDeviation="40 0").
4. The press, the grey-to-dark box and the glass card are layered linear gradients whose stop positions are driven by the band value.
5. Sound: no voice.
   - Music: cut Voxscape so its first bass step lands at 1.72 s (source 38.76 s) and its big bass attack at 4.11 s (source 47.36 s, splice at 3.41 s).
   - Low-pass sweeps: the music dips to 400 Hz from 2.4 to 2.78 s and to 150 Hz from 3.41 to 3.58 s, reopens by 4.08, and fades out 6.6–7.5 s.
   - Synthesized sound effects: keystroke ticks on the typing (0.13–1.97 s) and on the headline (4.3–5.1 s); whooshes at 1.35, 2.18 and 3.30 s; a click at 2.78 s; a shimmer rising to 4.08 s; a sub boom at 4.09 s; a pop at 5.15 s; a settle at 6.54 s.
   - Master to -14 LUFS, true peak -1 dBTP.
6. Render with Playwright, one screenshot per frame, then encode h264 at 30 fps and mux the audio.
</build>

<gotchas>
Measure text only after the fonts load, or the words collide. The cut-out subject must be opaque and crisp; blending it into the sky makes it look like a ghost. The zoom shot is a hard cut, not a zoom animation. Keep the page content inside the card while it grows (overflow hidden), except the nav, which sits above the box early on. Frame 225 is black.
</gotchas>

<start>
Ask me for the inputs. Then show me 4 stills (f20 typing, f82 the press, f125 mid-morph, f200 the pull-back) before you render the full film.
````

---

<a id="21"></a>
## 21. One prompt from your codebase to a launch video

The shortest "go all out" showreel prompt: real screenshots, logo and assets broken into components and animated, music matched to motion.

**Credit:** @FloWritesCode · **Format:** 30s · **You bring:** Product name and URL; a repo with screenshots

![Demo image](images/21-one-prompt-from-your-codebase-to-a-launch-video.jpg)

**Demo video:** [videos/21-one-prompt-from-your-codebase-to-a-launch-video.mp4](videos/21-one-prompt-from-your-codebase-to-a-launch-video.mp4)

**Prompt**

````text
Make a dynamic 30-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.
Make it a video to introduce [YOUR PRODUCT] ([YOUR PRODUCT URL]). Use actual product screenshot/logo/assets Must have music and motion must match the music Do it like a real professional production video, not like a demo or prototype. Add more animation and motion design; avoid using screenshots as raw; instead, break them down into components/ icons so we can animate those too. Make the motions more juicy. Use the best motion design techniques you can.
````

---

<a id="22"></a>
## 22. Developer-tool launch film (TanStack AI)

A premium dev-tool launch film brief: fast, precise, visually surprising. It reviews its own frames for clipped text and weak transitions before delivering.

**Credit:** @HowDevelop · **Format:** 15s, 1920x1080, Remotion · **You bring:** Your library name and what it does

![Demo image](images/22-developer-tool-launch-film-tanstack-ai.jpg)

**Demo video:** [videos/22-developer-tool-launch-film-tanstack-ai.mp4](videos/22-developer-tool-launch-film-tanstack-ai.mp4)

**Prompt**

````text
❯ Create and render a 15-second motion graphics video introducing TanStack AI. Make it feel like a premium            
  developer-tool launch film produced by Studio1: fast, precise, visually surprising, and polished enough to open a   
  keynote or lead a social campaign.                                                                                  
                                                                                                                      
  Use the TanStack AI feature details below as the source of truth. Studio1 is presenting the film; do not imply      
  Studio1 built TanStack AI.                                                                                          
                                                                                                                      
  Format and deliverables                                                                                             
  - 1920×1080, 30 fps, exactly 15 seconds; keep important content within a 9:16-safe central area.                    
  - Deliver the rendered MP4 and the editable project/source. Use Remotion or another code-based motion graphics      
  workflow if available.                                                                                              
  - Use real, editable typography and vector-style graphics. Do not rely on AI-generated text inside images.          
  - Add an original electronic sound design: a restrained opening pulse, tightly synchronized transition hits, rising 
  - Add an original electronic sound design: a restrained opening pulse, tightly synchronized transition hits, rising 
  momentum, and a satisfying final resolve. The story must also work muted.                                           
                                                                                                                      
  Visual direction                                                                                                    
  Dark graphite canvas; luminous gradients and controlled flashes inspired by TanStack’s identity. Crisp typography,  
  kinetic code, layered interface fragments, streaming data, branching paths, and smooth camera moves with convincing 
  depth. High contrast and immaculate spacing. Every transition should visually demonstrate a feature, rather than    
  simply replace one title card with another. Keep all on-screen wording brief and legible. Avoid generic stock       
  footage, spinning logos, fake dashboards, excessive glitch effects, and tiny code nobody can read.                  
                                                                                                                      
  Exact 15-second sequence                                                                                            
  - 0:00–0:02 — Hook: A single prompt cursor blinks. It sends one signal that expands into a network of               
  possibilities. On-screen: “What can one AI API become?”                                                             
  - 0:02–0:04 — Core and providers: The signal resolves into chat(); provider nodes connect and swap rapidly without  
  breaking the central flow. On-screen: “chat() · 24 providers”                                                       
  - 0:04–0:06.5 — Multimodal: One continuous stream transforms into text, waveform, image frame, and video timeline.  
  On-screen: “One pattern. Every modality.”                                                                           
  - 0:06.5–0:09 — Agents and tools: The stream branches into sandboxed agent runs, then reaches external tools        
  through MCP. Show distinct runs progressing in parallel. On-screen: “Agents · Sandboxes · MCP”                      
  - 0:09–0:11.5 — Reliability: An interrupted stream freezes, reconnects, and resumes from the same point; a clean    
  type-check confirmation snaps into place. On-screen: “Persistent. Durable. Type-safe.”                              
  - 0:11.5–0:15 — Reveal: All paths converge into a bold final composition: “TanStack AI” followed by “Build what’s   
  next.” Add a small “A Studio1 film” credit, visually subordinate to TanStack AI. Hold the final frame long enough   
  to read it.                                                                                                         
                                                                                                                      
  Accuracy guardrails                                                                                                 
  The supplied article says TanStack AI is in the release candidate phase, supports 24 providers, uses AG-UI, and     
  offers composable chat(), media generation, sandbox and agent-harness primitives, MCP, type safety, persistence,    
  and resumable streams. Do not call it a stable v1 release. Do not present planned orchestration features as already 
  shipped.                                                                                                            
                                                                                                                      
  Make the video, inspect the rendered result, and fix any clipped text, weak transitions, mistimed beats, or         
  unreadable frames before delivering it. The goal is a memorable showreel, not a slideshow of feature bullets.
````

---

<a id="23"></a>
## 23. GitHub repo to product promo (Gouo Canvas)

Tells the model to clone the repo, read the landing components, and build a deterministic render(t) timeline with frame-by-frame capture and synthesised audio. Replace the repo with yours.

**Credit:** @xgouoo · **Format:** 1920x1080, Playwright + ffmpeg · **You bring:** A GitHub repo URL

![Demo image](images/23-github-repo-to-product-promo-gouo-canvas.jpg)

**Demo video:** [videos/23-github-repo-to-product-promo-gouo-canvas.mp4](videos/23-github-repo-to-product-promo-gouo-canvas.mp4)

**Prompt**

````text
# Task: Create a product promo video for "Gouo Canvas"

## Background
Gouo is my AI image platform (GitHub: zhs1234/gouo-canvas) featuring three workspaces: Image Generation, Infinite Canvas, and Creative Agent. Clone the repo and inspect src/components/landing/ (LandingPage.tsx, landing.css) and docs/zh-CN/user-guide.md before starting.

## Specs
- 16:9, 1920x1080, 30fps, ~60s, MP4 (H.264)
- No voiceover or BGM; subtle interaction SFX only

## Assets (Important)
- All generated images must use real landing preview files: public/landing/preview-{1..3}-{1..4}.webp
  - Set 1: Steak product shot
  - Set 2: Embroidered bird and flower illustration
  - Set 3: Rainy night city street
- Display real prompts verbatim; do not fabricate
- Disallow public/inspiration images and docs sketch screenshots
- Do not fake unrendered outputs (e.g. inpainting shows brush only)
- Add disclaimer text: "UI simulated · Images genuinely generated with Gouo"

## Visual Style
- Intro/Outro: Warm fluid gradient fog with film grain; title reveals from mask; floating framed cards
- Product sections: HTML re-creation of dark UI (sidebar, credits, inputs, canvas, Agent chat)
- Palette: Paper #faf8f3, Ink #171719, Accent #c26855; ease cubic-bezier(0.23, 1, 0.32, 1)
- Progressive image reveal animation
- Glassmorphism caption card in lower-left

## Simulated Cursor
- Smooth movement, click squash with ripple, hover states, drag-and-drop targeting dynamic element positions

## Storyboard
1. Intro (0-6s): Landing hero, "From Inspiration / To Image", click CTA
2. Image Generation (6-27s): Type steak prompt, select 4 images, send, progressive reveal, favorite, launch inpainting brush
3. Infinite Canvas (27-41s): Connect text node to config node, generate 2 embroidery images, zoom out to minimap
4. Creative Agent (41-55s): Prompt agent for rainy night city, tool execution cards stream, canvas updates with new nodes
5. Outro (55-63s): Fog background, closing tagline, CTA click
Credits balance decrements accurately throughout.

## Sound Design
- Synthesized procedural SFX (subtle clicks, light typing, soft tonal chimes, breath transitions, ending chord); peak ~ -15 dBFS

## Implementation
- Single HTML page + deterministic timeline: render(t)
- Playwright frame-by-frame capture, ffmpeg encoding
- Python (numpy/scipy) audio synthesis merged into final video
````

---

<a id="24"></a>
## 24. Turn one technical decision into a blueprint animation

Reads your recent commits, lists three decisions worth explaining, then builds a 40-second blueprint-style explainer: problem, options, trade-offs, choice. A perfect build-in-public clip.

**Credit:** Vox · **Format:** ~40s, HyperFrames · **You bring:** A repo with commit history

![Demo image](images/24-turn-one-technical-decision-into-a-blueprint-ani.jpg)

**Demo video:** [videos/24-turn-one-technical-decision-into-a-blueprint-ani.mp4](videos/24-turn-one-technical-decision-into-a-blueprint-ani.mp4)

**Prompt**

````text
Turn one technical decision in this project into a roughly 40-second blueprint-style explainer animation: each step circles the problem first, turns the screen into a blueprint, moves only what changes, then ends on one line about why we chose it.

1. Read the recent commits and the related code, list 3 decisions worth explaining, and let me pick one.
2. Once I pick, split it into 3 to 5 steps, following problem → options we considered → trade-offs → final choice, one sentence per step. Show me the storyboard first.
3. After I confirm, build it with HyperFrames (if it isn't installed, set it up from http://hyperframes.dev). Use code snippets and architecture diagrams, and make it readable on a phone: keep only the key lines of code and use large text. Cut straight between steps, no black screens. Render it as an MP4.
4. After rendering, grab one frame per second into a contact sheet and check it yourself: no overlapping text, every step clear, and the visuals match what the code actually does. Fix what you find, then show me.
````
