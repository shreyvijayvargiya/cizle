# 50 Prompts That Make SaaS Founders Stunning Product Videos

Every prompt below is complete and ready to paste, and every one has a demo video next to it. No links to someone else's page, no "see thread". Copy the block, put it in Claude Code, answer the questions it asks, and render.

They come from the cizle library, so each one was made by a real person and rendered into the video you see above it. 44 come from the community gallery and 6 are cizle's own skills.

## How to use these

1. Pick the video you need from the sections below.
2. Copy the prompt in full. Prompts that start with `<inputs>` will ask you for your product name, logo, colours, screenshots and a track, so keep those files ready.
3. Run it in Claude Code from your project folder. If it can see your repo, landing page or running app, the video is made from your real product.
4. Look at the stills it shows you before the full render. Many of these prompts stop and ask for approval. Say what you would change.

A few prompts name the original author's product (Taxtello, Mimicly, TanStack AI, FirstSales, Gouo Canvas and others). Treat those as worked examples and swap in your own names. Where it mattered I replaced the original author's URL with a placeholder like `[YOUR PRODUCT URL]`.

## What is in the collection

- **Launch films for your SaaS** (12)
- **App and mobile videos** (8)
- **URL to video** (9)
- **GitHub repo and developer-tool videos** (5)
- **Product UI showcases and feature rollouts** (12)
- **Explainers and pitch videos** (3)
- **Proof: downloads, ratings and numbers** (1)

Quick pick by situation:

| You want | Start with |
| --- | --- |
| A launch-day video from scratch | #1 Launch teaser or #5 70-second SaaS film |
| A video from only your URL | #21 Website URL to motion showreel |
| A video from your GitHub repo | #32 GitHub repo to product promo |
| An App Store or Reels cut | #16 App Store preview or #15 vertical app tour |
| A homepage hero loop | #37 morphing UI shape loop |
| Downloads, ratings or user counts | #50 Metrics counter |
| A build-in-public clip | #33 Technical decision blueprint animation |
| A feature-release clip | #35 UI motion showcase or #45 Notification cascade |


---

## Launch films for your SaaS

The one video every product needs on launch day. Use these for Product Hunt, X, LinkedIn and your landing page hero.

### 1. Launch teaser (cizle skill)

Cinematic launch announcement: tension, build, reveal, one proof beat, outro. Fewer words than any other type.

**Format:** 9:16, 20s  
**You bring:** Your product URL  
**Source:** cizle skill

<video src="../site/public/videos/cizle-launch.mp4" poster="../site/public/videos/cizle-launch-poster.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](../site/public/videos/cizle-launch.mp4) · [Poster image](../site/public/videos/cizle-launch-poster.jpg)

**Prompt:**

```text
Make a Launch teaser video for [YOUR PRODUCT URL]. Follow this guide exactly, using only facts from the product's own pages.

**Goal:** hype. Make people want to click on launch day (Product Hunt, X, LinkedIn, a GitHub release).

## Structure and motion
1. **Tension (2-3 s)** `title`: a short line about the problem or the status quo. Slow entrance, a held beat.
2. **Build (2-3 scenes, 2 s each)** `title`: one or two words of big type per scene, quick cuts, each entrance faster than the last.
3. **Reveal (3 s)** `title` then `screenshot`: product name + one-liner, then the best screenshot.
4. **One proof beat (2 s, optional)** `stats`: a real number.
5. **Outro (3 s)** `outro`: "Live now" / "Out today" + URL.

## In each style
- **Clean / Glass:** dark, glowing, trailer-like. Glass orbs drift behind huge type.
- **Clay:** a toy-box launch: words bounce in, the reveal pops like a surprise.
- **Isometric:** the product assembles from blocks; the reveal is the last cube clicking in.
- **Hand-drawn:** a doodled countdown that ends in a bold underlined name.
- **ASCII:** a boot sequence: `> init`, `> loading...`, `> LIVE NOW`.

## Rules
- Fewer words than any other type. Big, bold typography.
- Pace: fast. Music mood: cinematic or energetic.
- If narration is on, it is sparse and dramatic: short sentences with pauses.
- Claims must still be true: only real numbers and real features from the brief.
```

### 2. Premium bookkeeping-app film (Remotion)

A "make it look expensive" brief: Apple-level product film for a finance SaaS, with hard guardrails so the model never touches production.

**Format:** Remotion, 16:9  
**You bring:** Your product name and brand  
**Source:** community gallery, by Daniel Haida ([original post](https://x.com/daniel_haida/status/2104139720829636937))

<video src="https://media.prompt-motion.com/daniel-haida-claude-code-opus-5-5/video.5fcad5e9.mp4" poster="https://media.prompt-motion.com/daniel-haida-claude-code-opus-5-5/poster.0d3769b3.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://media.prompt-motion.com/daniel-haida-claude-code-opus-5-5/video.5fcad5e9.mp4) · [Poster image](https://media.prompt-motion.com/daniel-haida-claude-code-opus-5-5/poster.0d3769b3.webp)

**Prompt:**

```text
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

### 3. Cinematic launch film for a new release

A full GTM launch film brief written as a creative-director role prompt. Built around the arrival of a new piece of technology, not an ad.

**Format:** 16:9, 1920x1080  
**You bring:** Swap the product name for yours  
**Source:** community gallery, by @AbhinavXJ ([original post](https://x.com/AbhinavXJ/status/2104805179401068964))

<video src="https://video.twimg.com/amplify_video/2104804649891176448/vid/avc1/1920x1080/-hALOS-J-ZRZ7jT3.mp4" poster="https://pbs.twimg.com/amplify_video_thumb/2104804649891176448/img/7u_SAWHvGjds23Vr.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2104804649891176448/vid/avc1/1920x1080/-hALOS-J-ZRZ7jT3.mp4) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2104804649891176448/img/7u_SAWHvGjds23Vr.jpg)

**Prompt:**

```text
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
```

### 4. 20-second all-code SaaS launch film

Problem headline, a Mac dock of apps, a chat composer, "zero" proof beats, then the logo. Includes a render check that scans every timing table for one-frame glitches.

**Format:** 20s, 16:9, one HTML file  
**You bring:** Product name, logo, brand colours, five app names, the line a user types  
**Source:** community gallery, by dawood46 ([original post](https://x.com/notdwd/status/2105968913796526285))

<video src="https://video.twimg.com/amplify_video/2105949885573046272/vid/avc1/1920x1080/QNXQRBUF-lJekzt0.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2105949885573046272/img/o4rIwdaSPMC-sPBS.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2105949885573046272/vid/avc1/1920x1080/QNXQRBUF-lJekzt0.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2105949885573046272/img/o4rIwdaSPMC-sPBS.jpg)

**Prompt:**

```text
<inputs> Ask me for: my product name, a logo (or draw a simple mark), my brand colours (or pull them from the logo), five app names for a Mac dock, the name of my chat app, the line a user types into its composer, a 7-word headline about the problem, two "Zero ___" words, two "Every ___." lines, the closing line, and a music track. If I skip any, use these defaults: product "Frame by Frame" (an AI motion-video course); a viewfinder mark (four corner brackets around a bold "FF" and a four-point sparkle top-right) in a navy rounded-square badge; dock apps Murmur (coral chat), Loupe (amber camera), Folio (paper notes), Cache (teal files), Stacks (sky boards); composer line "make a launch video for my app"; headline "Your launch video takes too many weeks."; "Zero keyframes" → "Zero timeline"; "Every camera move." / "Every transition."; closing line "All in one prompt"; and new synthesized music at 100.4 BPM. </inputs> <direction> A 20 second 16:9 launch film, 1920x1080 stage rendered at 3840x2160, frame numbers at 29.97 fps (f0–f596). Mac-desktop-to-brand story with a premium SaaS-ad feel: warm off-white, navy and sky blue, real photo wallpapers, crisp UI. Motion law for EVERY entrance and settle: p(n) = 1 − 0.61·0.78^(n−1). That is 39% of the distance on the first frame, then the remainder decays 22% per frame. Fast snap, soft landing. Exits do the opposite: they accelerate about 1.5× per frame into the cut, and the next shot starts already moving the same way. Background and UI always ride separate cameras. Zooms are crisp (no blur). Whips stay crisp too unless stated. Palette: page #F3F1EE, ink #121212, navy #294376, blues #42699D #5A82B4 #769CC2, teal #57D0B4, sky #7CC9E4. Type: Inter 400/500/600. No purple, violet or magenta anywhere. Story: a dock grows on a sunset desktop → the cursor clicks app after app (chat, video call, board), whip after whip → every window flies onto the desktop at once → the desktop shrinks into a laptop under "Your launch video takes too many weeks." → "Zero keyframes" rolls to "Zero timeline" over a living blue colour field → the logo spins in and the wordmark washes on → the product's own chat app types the request and sends it → split screens: "Every camera move." / "Every transition." → "All in one prompt" over the field → the badge → the ink end mark. Banned: crossfades, ease-in-out on any measured move, smoothing keyframes, frozen frames (except the final hold), real public figures, stock UI kits, Math.random, copying any real brand's words. </direction> <structure> Coordinates are px on the 1920x1080 stage. Music grid: eighth notes every 8.97 frames, phase 0.433 s. Hard cuts at f52, 76, 94, 118, 153, 188, 225, 246, 281, 335, 357, 419, 509, 548, 570: keep these exact frames. S1 f0–51, dock on the desktop: Wallpaper: a calm sunset photo (still water, distant islands), softened 3 px, on its own camera. Camera scale 1.0 (f0) → 1.15 (f1) → 1.25 (f2) → 1.33 (f3) → 1.45 (f5) → 1.57 (f8) → 1.66 (f12) → 1.74 (f18) → 1.77 (f23), jump to 1.87 on f24, hold. Camera x (screen px of the scene origin): 0 → −473 (f6) → −627 (f12) → −680 (f18) → −645 (f23) → −735 (f24) → −520 (f30) → −480 (f36) → −466 (f42). f43–51 y whips −480 → −481 → −486 → −492 → −507 → −523 (accelerating). Dock: a frosted pill (white 14%, backdrop blur 18, 1.2 px rim at white 32%, radius 26% of height) at scene x663–1387, y468–632 (f0: a smaller empty pill x632–1288, y490–596). Five 120 px squircle icons (radius 22.5%, soft shadow) with centres at x754 + 135.4·i, y550. Icons pop on f1, 3, 4, 6, 7. Every icon after the first lands 18 px right and settles in 2 frames. The dock rides its own camera at 0.75× the wallpaper's scale until f23, then exactly 1.0 from f24. In the f43–51 whip it leads the wallpaper by up to 50 px. Cursor: black macOS arrow with white outline, 25 px tall at scene scale. f0 at screen (1686,728), off-screen right f2–14, re-enters f15 at (1800,782) decelerating to the icon-1 lower-right edge (1003,617) by f37. Click f36–44: the icon scales to 0.83 (origin 50% 80%) by f40 and back by f45. The cursor shrinks 12% with it. A 5 px white running dot appears under the icon at f40 and is full size by f42. S2 f52–75, chat app: A huge white window, radius 24, wide soft shadow, cropped by the frame: right edge x1713, bottom y997 at f52. Chat list x0–500: rows 134 px tall, cut-off circular avatars, name 27 px/600, preview 25 px grey, time right-aligned. Selected row #F1EFEC. Thread x501–1713: pale dotted background. Incoming bubbles are white from x523–533; outgoing bubbles are pale coral #FFE1D6 ending at x1690. 25.5 px text, radius 14, small grey times, coral double ticks. Composer bar y897–997: "+", a 61 px pill input, emoji, mic. The whole window scrolls up 203 px: −137 (f53), −175 (f55), −193 (f58), −201 (f62), −203 (f66). At f56 a new outgoing bubble "Works best." pops from its bottom-right corner: scale 0.47 (f56), 0.86 (f58), 1 (f60). f66–75: whip left −12, −24, −48, −62, −85 px (accelerating). S3 f76–93: the same dock and wallpaper at scale 1.87. The camera settles left −117, −143, −154 … −168 (f85). The cursor clicks icon 2 at f84 (same click curve). f85–93: whip down −6, −14, −38, −107 px. S4 f94–117, video call: A dark window 1286x648 (radius 14, #1C1C1E) on the plain page at x317, rising y391 → 326 → 300 → 280 → 265 → 253 → 244 → 236 → 228 → 226 → 223 → 220 → 219 → 218. Inside: a top bar with traffic lights and an amber shield; five 137x76 participant tiles from x292 with name tags; a speaker tile 826x464 at (230,120) with a 2 px amber border holding a black-and-white stock portrait (never a real person); a toolbar y590–650 with 10 labelled icons, an amber "Present" and a red "Leave". f106–117: slides left −1, −2, −2, −2, −3, −4, −4, −6, −9, −12, −21 px per frame. S5 f118–152: the dock at scale 1.87; the camera pans x −92, −196, −329, −400, −438, −459, −469 (f139); the cursor travels to icon 5 and clicks at f138. f136–152: zoom 1.0 → 0.90 accelerating, x +100. S6 f153–187, desktop fills: The wallpaper zooms out on its own camera (1.12 → 1.0 by f175). The windows layer keeps x fixed and glides up: offset 166, 117, 94, 78, 65, 54, 45, 37, 31, 25, 20, 16, 12, 9, 6, 4, 2, 1, 0 (f171). Final rects: chat 652x552 at (310,143); call 954x482 at (486,252); notes 818x465 at (690,206); files (dark) 555x394 at (216,374); board 712x425 at (985,155). Fly-ins start at +150 px x and +300 px y with rotateX 58°, rotateY −28°, scale 0.82, perspective 1600 and origin bottom-centre. Progress per frame: call 0 (f153), .3, .7, .9, .97, 1 (f158); notes f156→160 (.3, .65, .9, 1); files f159→163; board f163→168. The dock rises 90 px with an ease-out f153–158 and sits at x730–1190, y945–1031 with 72 px icons at an 89 px pitch. Menu bar 42 px, translucent navy, drops in f164–166: "⌘ [App] File Edit View Go Window Help", "12:43 PM" right. f176–187: the whole desktop pulls out on scale 0.98 → 0.70, accelerating, and gets a 14 px rounded screen edge. S7 f188–224, laptop: The desktop becomes the screen (590x398 inside a 610x418 black bezel) of a silver laptop (762 wide; a deck trapezoid 882 wide below). One camera scales the laptop and the headline together: laptop x0..x1 = 375..1556 (f188), 490..1436 (f191), 541..1383 (f195), 568..1354 (f200), 577..1344 (f204), 579..1341 (f207), bottom y821. Headline 64 px, letter-spacing −0.03em, word gap 48 px, centred on x954, cap top y220 in the settled layout. Words pop at f191, 194, 198, 201, 204, 208, 211, each fading in over 2 frames. Colours: launch #4F78CF, takes #2C3550, too #7CC9E4, many #57D0B4, weeks. #294376, the rest #4B4A4A. f210–224: the laptop's left edge 578 → 577 → 574 → 568 → 557 → 544 → 516 (accelerating), with everything riding it. S8 f225–280, "Zero": Colour field everywhere from here: a horizontal ramp #57D0B4 (0) → #7CC9E4 (.28) → #7AA6E6 (.5) → #4F78CF (.74) → #2C428F (1) under a soft wavy top edge (gaussian σ ≈ 65 px). The edge sits around y650–860 here, with crests drifting 2–8 px per frame. f225–245: the giant word, cap height 542 px, navy #294376, cap top y314, left edge 634 → 479 → 421 → 382 → 353 → 330 → 311 → 290 → 266 → 230 → 152 (every 2 frames). The field washes the bottom of the letters. f246: cut to a small line, 94 px, −0.058em, cap top y495. Left edge 1080, 921, 853, 810, 778, 754, 735, 720, 708, 698, 690, 683, 678, 675, 672, 671, 670, 669. f250: " keyframes" appears whole (not typed). f262–266: slot roll. The old word moves −1, −4, −8, −16, −32 px and fades; the new word "timeline" comes from +44, +20, 0 (f267). Blur = |offset|/14. f267–280: the line shrinks into the centre: width 644 → 627 (f272) → 597 (f276) → 546 (f279) → 502 (f280). S9 f281–334, logo: Badge 218 px (radius 22.5%, navy gradient #2B477C → #78A0C6, a 45% white ring, white glyph) centred at (956,533). Rotation per frame: −90, −64, −52, −43, −36, −30, −25, −21, −18, −15, −12, −10, −8, −6, −5, −3, −2, −1, 0 (f300). Scale per frame: 1.96, 1.68, 1.53, 1.43, 1.36, 1.29, 1.24, 1.19, 1.15, 1.12, 1.09, 1.07, 1.05 … 1.0. f299–319: the badge slides left so badge + 33 px gap + wordmark centre on x960. Slide progress: 0, .06, .15, .35, .66, .82, .90, .95, .98, 1. Wordmark 88 px Inter 600, −0.02em, appears whole at f301 at 55% opacity, full by f303. A colour wash crosses it left→right over 22 frames: each letter goes teal → sky → blue → cornflower in 2-frame steps, then ink #16181D. f321–334: the lockup rises 0 → −5 → −16 → −28 → −44 → −73 px (accelerating). S10 f335–356, hero app: The product's own chat app, 1006x715, radius 12: title bar: navy #1F3566, nav icons, a "Search [Product]" pill; an 86 px navy rail: logo badge, Home/DMs/Activity/Later/Options, "+" circle, avatar; a channel list panel #EEF2F8, 196 px: workspace name, channels, DMs with greyscale avatars, apps; a white pane with "# general", a date pill, three messages with reactions and reply threads, and a composer with a blue send button #42699D. Over an aerial ocean photo on its own camera (scale 1 → 0.85, ease-out). Window top-left per 3 frames: (457,340), (457,252), (457,220), (455,202), (451,191), (442,185), (423,182), (364,182) at f356. S11 f357–418, composer close-up: The window at scale 2.97, top fixed (window local y → screen y·2.97 − 1357). x: the avatar status dot (local x58) sits at screen 271 → 172 → 140 → 121 → 101 (f382). Typing "make a launch video for my app" from f359 at ~1.4 chars per frame, caret on. f383–389: accelerating whip left (steps grow −20, −25, −32, −41, −54, −78, then the big final leap) landing the send button (local x943) at screen x1745 (f389), 1548 (f391), 1387 (f395), 1292 (f400), 1231 (f405), 1134 (f410), 788 (f418). Press f403–405: the button brightens to 155% with an 18 px glow, then releases over 5 frames. S12 f419–508, split: White page. An ocean card holds the app window (window x 404 → 321 → 272 → 241 → 220 → 207 → 200 → 199 (f442) → 206 → 214 → 227 → 246 → 283 (f460), y182). The card's right edge is the panel boundary at x1649 (f419) → 1469 → 1401 → 1359 → 1331 → 1313 → 1302 → 1297 (f440), then back out to 1369 (f458). Text 52 px Inter, −0.03em, left = card right + 90, cap top y513: "Every camera move." types f422–434. f461–478: the card (1380 wide) slides right, left edge 53, 132, 346, 399, 432, 457, 477, 494, 508, 520, 531, 540, 548, 555, 562, 567, 572, 576 → 596 (f488), pushing the old line off-frame. "Every transition." types 1 char per frame from f466 in the new left panel at x128. f491–508: everything rises 0 → −2 → −6 → −12 → −21 → −35 → −59 → −120 px. S13 f509–547, closing line: The full colour field (top edge around y80–410, a bowl shape, drifting). "All in one prompt" 88 px white, left edge fixed at x665, cap top 700 (f510) → 668 → 644 → 624 → 606 → 588 → 571 (f516) → 536 (f520) → 508 (f526) → 499 (f530) → 495 (f534). About 1 letter per frame. The newest 1–3 letters are dark navy #0C1A36, turning white on the next frame. Complete and all white by f527. S14 f548–569: page #F3F1EE, the badge 190 px centred, still. S15 f570–596: the ink version of the badge (#121212 square, white glyph, no ring) 220 px centred. Final hold (the only frozen stretch). </structure> <build> 1. One HTML page drawn by seek(t) as a pure function of the frame number. No CSS transitions, no timers, no Math.random (seeded hashes only). Shots register as {f0, f1, render(F)}. 2. Every value comes from keyframe tables kf(F, [[f, value], ...]) or per-frame lookup tables with linear interpolation. Never smooth these tables. 3. Separate camera transforms per layer (wallpaper, dock/windows, cursor). Cursor = one SVG macOS arrow reused everywhere. The colour field is an SVG path through 33 edge points per frame with a gaussian blur, filled by the ramp gradient. 4. Before rendering, scan every table for one-frame outliers and bad first/last values. A single bad numbe

[Closing instruction: ask me for the inputs, then show me the beat map and 4 stills before you render the full film.]
```

### 5. 70-second SaaS launch film with voiceover

Timestamped script for a lead-finding product: three signals, an offer, a CTA. Hard rule: never show the product posting or messaging on the user's behalf, no invented stats.

**Format:** 70s, 1920x1080, voiceover  
**You bring:** Product name, logo (SVG/PNG), colours, one-line pitch, the three signals, the end offer  
**Source:** community gallery, by dawood46 ([original post](https://x.com/notdwd/status/2104340002905919988))

<video src="https://video.twimg.com/amplify_video/2104338904753291264/vid/avc1/1920x1080/A3908-8qNzJG9Iq6.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2104338904753291264/img/SU2nUkWd_kJEp06m.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2104338904753291264/vid/avc1/1920x1080/A3908-8qNzJG9Iq6.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2104338904753291264/img/SU2nUkWd_kJEp06m.jpg)

**Prompt:**

```text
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
```

### 6. 22-second square launch film with typed captions

Glass-UI launch trailer with real ElevenLabs voice takes, typed captions and a beat-synced drop. It asks you to pick one of four voice takes and approve 8 stills before the full render.

**Format:** 22s, 1440x1440  
**You bring:** Pitch, logo, 3-6 screenshots, 40+ output images, brand colours and font, ElevenLabs key, a track  
**Source:** community gallery, by zero ([original post](https://x.com/twoclipping/status/2106526359589675085))

<video src="https://video.twimg.com/amplify_video/2106523995885486080/vid/avc1/1080x1080/r2bovvJQ2tRlUQTg.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2106523995885486080/img/o1mc-hsnHei0A3XE.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2106523995885486080/vid/avc1/1080x1080/r2bovvJQ2tRlUQTg.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2106523995885486080/img/o1mc-hsnHei0A3XE.jpg)

**Prompt:**

```text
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
```

### 7. "Frame by Frame" prompt-box launch video

The product story told through one prompt box: the user types a request, a page answers it, two feature cards stack. Great for AI products and search tools.

**Format:** 1080x1080  
**You bring:** Product name, logo, the prompt line, the answer page text, two feature names, a track  
**Source:** community gallery, by dawood46 ([original post](https://x.com/notdwd/status/2104229441211969685))

<video src="https://media.prompt-motion.com/notdwd-another-one-1000-ai/video.c8dc9ba6.mp4" poster="https://media.prompt-motion.com/notdwd-another-one-1000-ai/poster.7b32a7a0.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://media.prompt-motion.com/notdwd-another-one-1000-ai/video.c8dc9ba6.mp4) · [Poster image](https://media.prompt-motion.com/notdwd-another-one-1000-ai/poster.7b32a7a0.webp)

**Prompt:**

```text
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
```

### 8. Apple-style launch video, zero external tools

Pure-code keynote-style launch: opening wordmark, glass UI, a stage, a wall of results. It shows you the beat map and four stills before it commits to a full render.

**Format:** 1440x1440, code-only  
**You bring:** Brand name, photos, a royalty-free track  
**Source:** community gallery, by zero ([original post](https://x.com/twoclipping/status/2103835273813496100))

<video src="https://video.twimg.com/amplify_video/2103830256347910144/vid/avc1/720x720/5ECca-LUMDVtwt7a.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2103830256347910144/img/YsUzKmE5XqGD9NZR.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103830256347910144/vid/avc1/720x720/5ECca-LUMDVtwt7a.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2103830256347910144/img/YsUzKmE5XqGD9NZR.jpg)

**Prompt:**

```text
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
```

### 9. 30-second SaaS launch video in Remotion

The shortest strong launch prompt in the set. It reads your landing page and codebase to pull the real copy, colours, font and logo, then checks its own frames before showing you.

**Format:** 30s, Remotion  
**You bring:** Your landing page and repo  
**Source:** community gallery, by Axel Schapmann ([original post](https://x.com/aschapmann/status/2104230888812724497))

<video src="https://media.prompt-motion.com/aschapmann-i-couldn-t-resist-to/video.fb3e8bec.mp4" poster="https://media.prompt-motion.com/aschapmann-i-couldn-t-resist-to/poster.ed27c6f5.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://media.prompt-motion.com/aschapmann-i-couldn-t-resist-to/video.fb3e8bec.mp4) · [Poster image](https://media.prompt-motion.com/aschapmann-i-couldn-t-resist-to/poster.ed27c6f5.webp)

**Prompt:**

```text
Act as a senior motion designer and build a 30-second launch video for [product] in Remotion, entirely in code so I can edit and re-render it: first read my landing page and codebase to pull the real story, copy, colors, font and logo file (trace the logo to SVG so it stays sharp and can be animated), then write the video as one story (why the market matters, why it's painful today, how [product] fixes it, what you get) in 4 to 5 scenes with one short title each, animate everything like a premium product film (kinetic typography word by word, spring easing, smooth camera pushes and pans, depth and glow, elements that build in on the beat instead of just appearing), keep each scene on screen long enough to read, add one soft sound effect for every element that appears and silence otherwise, and end on a memorable animated logo reveal with the tagline and URL, then render it, check the frames yourself and fix anything that overlaps, clips or feels rushed before showing me the result.
```

### 10. 40-second black-and-white release film

Beat-by-beat structure for a model or tool release: research and cite every fact first, then eclipse, terminal, benchmark bars, pricing, end card. Swap the product, keep the structure.

**Format:** 40s, 1920x1080, 60fps  
**You bring:** The product, its facts and real benchmark sources  
**Source:** community gallery, by Abdul Shakoor ([original post](https://x.com/abxxai/status/2104638261604053136))

<video src="https://video.twimg.com/amplify_video/2104638221334548480/vid/avc1/1920x1080/7eOh_jRREeaMhS8K.mp4?tag=16" poster="https://pbs.twimg.com/amplify_video_thumb/2104638221334548480/img/HPmwbCfqDMgsLSJa.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2104638221334548480/vid/avc1/1920x1080/7eOh_jRREeaMhS8K.mp4?tag=16) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2104638221334548480/img/HPmwbCfqDMgsLSJa.jpg)

**Prompt:**

```text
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
```

### 11. 25-second square launch trailer, loud poster style

Cobalt-and-cream poster look, a 3-step product story, launch date and domain on the end card. Defaults show the shape of a good input set.

**Format:** 25s, 1440x1440, 60fps  
**You bring:** Product name, 4-word tagline, 3-step story, launch date and domain, a track, creator clips  
**Source:** community gallery, by @twoclipping ([original post](https://x.com/twoclipping/status/2106101258834551116))

<video src="https://video.twimg.com/amplify_video/2106100402835869696/vid/avc1/1080x1080/beYZ1kiLecYtf6_1.mp4" poster="https://media.skillry.dev/opus-5-5/_prompts/twoclipping-551116/poster.00b0fd629c.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2106100402835869696/vid/avc1/1080x1080/beYZ1kiLecYtf6_1.mp4) · [Poster image](https://media.skillry.dev/opus-5-5/_prompts/twoclipping-551116/poster.00b0fd629c.webp)

**Prompt:**

```text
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
```

### 12. Looping product launch template with morph transitions

"One job in, three results by morning" told as a 24-second loop where every scene morphs into the next. Works for any automation or agent product.

**Format:** 24s, 1440x1440 loop  
**You bring:** Product name, the one job, three results, a night and a day photo, a song  
**Source:** community gallery, by @twoclipping ([original post](https://x.com/twoclipping/status/2105927781678747965))

<video src="https://video.twimg.com/amplify_video/2105927334729502720/vid/avc1/1440x1440/O7oiCtmzl7aXXGtN.mp4" poster="https://pbs.twimg.com/amplify_video_thumb/2105927334729502720/img/yZZvvWv1sOfR0LdS.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2105927334729502720/vid/avc1/1440x1440/O7oiCtmzl7aXXGtN.mp4) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2105927334729502720/img/yZZvvWv1sOfR0LdS.jpg)

**Prompt:**

```text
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
```


---

## App and mobile videos

Apps need three things: a store preview, a vertical tour, and a hero that shows the product working.

### 13. Studio-level motion ad for your app

A strategist-plus-motion-designer prompt: it first inspects the real product surfaces, builds the ad strategy, then makes the video. Names Mimicly in the original; replace with your app.

**Format:** Strategy first, then video  
**You bring:** Your app name; access to your real product  
**Source:** community gallery, by @redpersongpt ([original post](https://x.com/redpersongpt/status/2103807094554284430))

<video src="https://video.twimg.com/amplify_video/2103800466345771008/vid/avc1/720x1280/m4mat2NPGhTswnTO.mp4?tag=29" poster="https://media.skillry.dev/opus-5-5/redpersongpt-284430/original.aa458f7e3a.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103800466345771008/vid/avc1/720x1280/m4mat2NPGhTswnTO.mp4?tag=29) · [Poster image](https://media.skillry.dev/opus-5-5/redpersongpt-284430/original.aa458f7e3a.webp)

**Prompt:**

```text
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

### 14. Food-ordering app launch film in one take

A chat-to-order app story as one uninterrupted take at 130 BPM, with result cards and an outro. Maps to any "ask, get results" product.

**Format:** One take, 1920x1080  
**You bring:** The request a user types, 6-8 photos, a track, brand mark  
**Source:** community gallery, by @twoclipping ([original post](https://x.com/twoclipping/status/2104022075782332440))

<video src="https://video.twimg.com/amplify_video/2104021819627864064/vid/avc1/1280x720/t7000cdZmRCBvmW4.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2104021819627864064/img/zycZnL-F14ILzXtl.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2104021819627864064/vid/avc1/1280x720/t7000cdZmRCBvmW4.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2104021819627864064/img/zycZnL-F14ILzXtl.jpg)

**Prompt:**

```text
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

### 15. 45-50 second vertical app tour

Records each real feature running in the simulator, lets each one "break out of the phone", and keeps text clear of TikTok and Instagram UI.

**Format:** 45-50s, vertical  
**You bring:** App in a simulator  
**Source:** community gallery, by @Bilimfili1 ([original post](https://x.com/Bilimfili1/status/2103743617848459762))

<video src="https://video.twimg.com/amplify_video/2103743327665373184/vid/avc1/720x1280/IO_svON3SleOBxgV.mp4?tag=29" poster="https://media.skillry.dev/opus-5-5/bilimfili1-459762/original.a1f891890a.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103743327665373184/vid/avc1/720x1280/IO_svON3SleOBxgV.mp4?tag=29) · [Poster image](https://media.skillry.dev/opus-5-5/bilimfili1-459762/original.a1f891890a.webp)

**Prompt:**

```text
Make a 45–50 second vertical video for my app: a glance inside the app.
Show every feature, use motion, be creative. I want it good enough for your CV.

- Real, not mocked: record each feature being used in the simulator (tap a filter, open a result, add it).
- Stretch your imagination: let each feature break out of the phone and change the world around it.
- The bar: a motion designer's showreel piece. The best motion you can do. Go all out.
- Nothing made up: every number and label on screen comes from the recordings.
- No stock sound effects; I'll add the music.
- Keep text clear of the TikTok/Instagram interface.
- Let viewers follow: each feature stays on screen for at least 2.5 seconds.
```

### 16. App Store preview video

A short, direct brief for an App Store preview video that asks the model to research what converts, then build it with JavaScript, Playwright and FFmpeg.

**Format:** App Store preview  
**You bring:** Your app and its tone of voice  
**Source:** community gallery, by @JeanLucas ([original post](https://x.com/JeanLucas/status/2105287909343428943))

<video src="https://video.twimg.com/amplify_video/2105287758654648320/vid/avc1/886x1920/-n-SWxBFZ9xP8i85.mp4" poster="https://pbs.twimg.com/amplify_video_thumb/2105287758654648320/img/9VH11WuX45ycrtyx.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2105287758654648320/vid/avc1/886x1920/-n-SWxBFZ9xP8i85.mp4) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2105287758654648320/img/9VH11WuX45ycrtyx.jpg)

**Prompt:**

```text
I want to test your video creation capabilities. I want you to create a launch-style video (like when Anthropic launches a new feature) to use as an App Store preview video. Look up best practices and what converts best for these types of videos.

To create the video, use only JavaScript, Playwright, and FFmpeg. I added the hyperframes skill and you can use it if you deem it necessary. Be creative and fun, aligned with the communication we already use in the App.
```

### 17. Animated welcome screen for a fintech or wallet app

Feels safe, premium and simple within three seconds. One HTML file at iPhone size you can screen-record for your onboarding video.

**Format:** HTML, 390x844  
**You bring:** App name and accent colour  
**Source:** community gallery, by @vvarrdi ([original post](https://x.com/vvarrdi/status/2102681647720395115))

<video src="https://video.twimg.com/amplify_video/2102681627671576576/vid/avc1/1440x1080/Fc47rbvoW0Mz1MI6.mp4?tag=16" poster="https://pbs.twimg.com/amplify_video_thumb/2102681627671576576/img/ZkpX4FjEVTO17gml.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2102681627671576576/vid/avc1/1440x1080/Fc47rbvoW0Mz1MI6.mp4?tag=16) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2102681627671576576/img/ZkpX4FjEVTO17gml.jpg)

**Prompt:**

```text
Create an animated welcome screen for a mobile crypto wallet called "Nova". It's the first thing a new user sees — within 3 seconds it should feel safe, premium and simple.

Visual:
Deep navy-to-black radial gradient background with subtle grain. Accent color electric blue #2F6BFF with a soft glow. Clean geometric sans-serif (Inter). A frosted glass card in the center — translucent, 1px light border, soft inner highlight, rounded corners.
Animation sequence (~3.5s, plays on load):
0.0s — a soft blue light slowly blooms from the center of the dark background
0.3s — the glass card rises from below with a spring ease, slightly tilted in 3D, and settles flat; a light sweep moves across its surface
0.8s — on the card, the balance counts up from $0.00 to $2,480.00 and a small line chart draws itself
1.6s — the name "Nova" appears above the card, sliding up letter by letter
2.2s — the line "Hold, send and grow crypto — safely." fades in
2.6s — a white pill "Get started" button scales in with a soft glow pulse
After — the card gently floats in an idle loop, and the light sweep repeats every 4 seconds
Technical: single HTML file with CSS and vanilla JS, no external libraries, sized for iPhone (390×844). Make the motion smooth and polished, like a premium fintech app.
```

### 18. Hero animation that shows the app working

"Don't describe the product, show it working": an AI nutrition app hero with plates being scanned. Record it for your landing page or ads.

**Format:** HTML hero, 1440px  
**You bring:** Your hero use case and sample data  
**Source:** community gallery, by Ashik ([original post](https://x.com/AshikArtistry/status/2106068025191665948))

<video src="https://video.twimg.com/amplify_video/2106067991901483008/vid/avc1/1440x900/mo9HNomlmE98gKF2.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2106067991901483008/img/rH8kYpx0V9YmW8RN.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2106067991901483008/vid/avc1/1440x900/mo9HNomlmE98gKF2.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2106067991901483008/img/rH8kYpx0V9YmW8RN.jpg)

**Prompt:**

```text
Build a single-file HTML hero (HTML + CSS + vanilla JS, no libraries) for Lifesum, an AI nutrition app. Desktop 1440px wide, full-height hero. Don't describe the product, show it working.

BACKGROUND
#F7F5F3, with a soft peach radial glow (#F8E6D8, very faint) behind the scan card.

NAV
Floating dark pill, centered, 12px from top, ~660×56px, radius 16px, background #2F2F2F.
Left: "Lifesum" wordmark in a white serif. Middle: Home, About, Support (white, 13px). Right: white pill button with Apple logo + "Download App" (black, 13px).

COPY (centered, dark text on light background, every line at least 4.5:1 contrast)
- "Healthy eating": 36px, regular, #2B251E
- "Simplified with AI.": 64px, medium, letter-spacing -0.02em, #2B251E. "AI" in #4A3018, the period in orange #F89848
- Subhead, max 460px wide, 15px, #6B655E: "Discover the power of nutrition to enable a healthier weight, better mood, restful sleep, and longevity."
- Dark button #383637, 44px tall, radius 10px, Apple logo + "Download App" in white
- Under it: 5 orange stars #F9A04F + "4.8/22.9k ratings globally" (12px, grey)

SCAN CARD
White card #FCFAF8, ~460×400px, radius 28px, soft shadow. Small round white pause button (||) top-right.
Four orange corner brackets (#F89848, 6px stroke, rounded caps, quarter-circle arcs) just outside the card's corners, like a camera viewfinder.
A top-down plate photo (~300px) inside the card.
Two more plates at the bottom-left and bottom-right edges of the screen, partly off-screen, 40% opacity, slight blur, like a carousel.

SEQUENCE (loops, ~10s per plate)
1. 0–1.2s: a vertical orange scan bar sweeps left→right over the plate, tinting the scanned area light orange.
2. 1.2–2.4s: white dots with dark pill labels pop onto each food item, staggered 80ms.
3. 2.4–3.2s: a small peach pill "Calculating macros…" appears at the top of the card.
4. 3.2s: the plate moves up and 3 macro cards slide up from the bottom of the card:
   Fats: bg #F8DFDE, red flame icon
   Protein: bg #E2EFE1, green dumbbell icon
   Carbs: bg #EAEDF8, blue rice-ball icon
   Label 12px, value 16px bold, counting up from 0 over 800ms.
5. Hold 2.5s, cards slide down, the plate exits left, the next plate enters from the right, and the side plates rotate.

PLATES + VALUES
1. Grilled salmon, microgreens, asparagus, avocado → Fats 31g, Protein 42g, Carbs 18g
2. Steak, bacon, boiled eggs, cheese cubes, almonds → Fats 68g, Protein 72g, Carbs 9g
3. Pasta, garlic bread, roasted potatoes → Fats 26g, Protein 22g, Carbs 138g

MOTION
Entering: cubic-bezier(0.23, 1, 0.32, 1), 300–600ms. Nothing bouncy. With prefers-reduced-motion, show the final state (plate 1 with macros) and no loop.

DON'T
No stock photos of people, no text over photos, no gradient text, no generic icon-card grid, no purple.

you'll need the plate images too (any image model, then remove the background → PNG):

1. Top-down photo of a round white ceramic plate with a grilled salmon fillet, a small pile of microgreens, roasted asparagus and fanned avocado slices. Soft even studio light, plate fills the frame, isolated on a plain white background, 2048×2048.

2. Same style: grilled ribeye steak, crispy bacon strips, two halved soft-boiled eggs, a few cheese cubes and almonds.

3. Same style: spaghetti in a light cream sauce, toasted garlic bread slices, roasted baby potatoes with parsley.
```

### 19. 15-second vertical product usage video

Strict storyboard: product, two-step demo, result with a visible hold, name card. Only your own assets, no invented sales data, and it stops if assets are missing.

**Format:** 15s, 1080x1920, Remotion  
**You bring:** Product images and facts  
**Source:** community gallery, by @qianqiongge ([original post](https://x.com/qianqiongge/status/2105902139902246969))

<video src="https://video.twimg.com/amplify_video/2105901924541464576/vid/avc1/1920x1200/ygCpHSH4ZQFaksXD.mp4" poster="https://media.skillry.dev/opus-5-5/_prompts/qianqiongge-246969/poster.32f18ca94d.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2105901924541464576/vid/avc1/1920x1200/ygCpHSH4ZQFaksXD.mp4) · [Poster image](https://media.skillry.dev/opus-5-5/_prompts/qianqiongge-246969/poster.32f18ca94d.webp)

**Prompt:**

```text
Please make a 15-second product usage instruction video in the current project, using Remotion, vertical 1080×1920, 30fps, 450 frames in total. Use only the product images provided in the assets directory and the facts I give you; do not download unfamiliar assets, and do not invent sales data.

Seconds 0 to 3 show the product and one line about the usage scenario. Seconds 3 to 9 demonstrate a two-step operation, with only one action appearing per step. Seconds 9 to 13 show the result, and keep a clearly visible hold time. The last 2 seconds show the product name, with no call to purchase.

First list the storyboard and any asset gaps, then make a preview. Lay out the subtitles separately, and compute the animation from the current frame number. Do not drive the timeline with a real clock, and do not use non-deterministic random numbers. Configure the product, text and shot timings separately so they are easy to replace later.

Deliver an editable project, the start and render commands, the MP4, and still frames at seconds 1, 5, 10 and 14. If necessary assets are missing, stop and explain; do not substitute fake assets."
```

### 20. Phone reveal for your mobile app

A phone slides up, tilts to face the viewer and its screen lights with your home view while a one-line promise types above.

**Format:** 9:16, 8s  
**You bring:** App home screen and a one-line promise  
**Source:** cizle skill

<video src="../site/public/videos/premium/phone-unboxing-reveal.mp4" poster="../site/public/videos/premium/phone-unboxing-reveal.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](../site/public/videos/premium/phone-unboxing-reveal.mp4) · [Poster image](../site/public/videos/premium/phone-unboxing-reveal.jpg)

**Prompt:**

```text
Create an 8-second vertical animation at 1080x1920 as ONE self-contained HTML file built with CSS and GSAP. Use a single GSAP timeline that autoplays on load. The animation must be driven only by time, with no audio, no downloads and no user input. Hold the final frame at 8s.

Look: a deep charcoal background (#0E0F13) with a faint radial vignette. Build the phone purely in CSS: a 520x1060px rounded rectangle with a 72px corner radius, a graphite bezel with a thin top-edge highlight, a pill camera cutout and a long soft drop shadow. The screen starts black. Use a rounded geometric sans throughout.

Timeline:
0s: The phone starts 900px below the frame inside a 1600px perspective, tilted at rotateX 35deg and rotateY -18deg. It rises with power3.out and untilts to face the viewer, settling with a gentle back.out(1.2) overshoot by 1.9s.
2s: The screen wakes. It flashes from black to {{screen_colour}} over 0.4s. Then the home view assembles: a status bar, "{{app_name}}" in bold at the top, a 2x3 grid of rounded tiles and a bottom tab bar. Each element fades up 30px with a 0.08s stagger on expo.out.
4s: Hold the view. The tiles breathe with a 1.5% sine scale loop and the phone floats 8px up and down.
6s: Above the phone, "{{promise_line}}" types in at about 22 characters per second, in white at 64px, with a blinking caret. When the line is complete, a soft {{screen_colour}} glow pulses once behind the phone and the text (80px blur, opacity 0 to 0.6 to 0.3, sine.inOut).

Parameters: {{app_name}}, {{promise_line}}, {{screen_colour}}
```


---

## URL to video

Paste your link and let the model read your site. These prompts all start with research so the video is about your product, not a generic one.

### 21. Website URL to motion showreel

Paste your site and the model first explores the product, audience and visual identity, then builds the film. The most reused URL-to-video pattern in the library.

**Format:** Showreel, 16:9  
**You bring:** Your website URL  
**Source:** community gallery, by @0xPaulvibe ([original post](https://x.com/0xPaulvibe/status/2104562535340884325))

<video src="https://video.twimg.com/amplify_video/2104515629126426624/vid/avc1/1920x1080/zrsfcKzwk5cB-jcX.mp4" poster="https://pbs.twimg.com/amplify_video_thumb/2104515629126426624/img/YgUu9vBzb4hCTzPD.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2104515629126426624/vid/avc1/1920x1080/zrsfcKzwk5cB-jcX.mp4) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2104515629126426624/img/YgUu9vBzb4hCTzPD.jpg)

**Prompt:**

```text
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
```

### 22. URL to launch video in HyperFrames, plus the v2 feedback prompt

Two prompts in one: research the site and build a HyperFrames project, then a second pass that fixes slow, boring spots. The follow-up is the real trick.

**Format:** HyperFrames Studio project  
**You bring:** Your website URL  
**Source:** community gallery, by @kaolti ([original post](https://x.com/kaolti/status/2103481296018092204))

<video src="https://video.twimg.com/amplify_video/2103480314626539520/vid/avc1/1280x720/MGyp4R5ysJ0U8csm.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2103480314626539520/img/RtNxx6qWwdAK5CL4.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103480314626539520/vid/avc1/1280x720/MGyp4R5ysJ0U8csm.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2103480314626539520/img/RtNxx6qWwdAK5CL4.jpg)

**Prompt:**

```text
Create a launch video for [YOUR PRODUCT URL] using HyperFrames. Research [YOUR PRODUCT URL] yourself and identify its unique value proposition, then communicate that proposition accurately. Make the video exciting, engaging, modern, and worthy of a contemporary product launch. Its UI, colors, typography, branding, design language, and motion language should feel unmistakably Cosmos. Choose the concept, story, copy, pacing, imagery, and animation yourself. Build a complete, playable HyperFrames Studio project in this folder, review it at normal speed, and give me the Studio link.

Needed this prompt 2 to improve it:

I want you to examine your result visually. I want you to examine the rhythm of it, the speed of it, everything, and look for ways to improve it. Remember that the goal is to make it exciting, more energetic, and more fit for social media, meaning probably quicker cuts and just more subtle detail and more subtle polish across the board.

As I'm looking at it, in some places it feels a bit slow. In some places it feels a bit boring. I need you to make it 5x more exciting. Think about using maybe 3JS, maybe some shaders, maybe whatever you need, or something to make it more exciting and more creative. Just make it much more creative, clever, fun to watch, and more exciting to watch, so that even if you're 10 years old and you have no idea what the video is about, you still want to watch to the end because it's just so fun and so exciting. Please create a v2 of it based on this feedback. You need to visually inspect your result and find the gap between what I described and what you currently have.
```

### 23. HyperFrames launch template

The clean version of the URL-to-launch prompt with the "make it exciting, faster cuts" revision built in.

**Format:** HyperFrames  
**You bring:** Your brand and website  
**Source:** community gallery, by @noahxops ([original post](https://x.com/noahxops/status/2103538922194366945))

<video src="https://video.twimg.com/amplify_video/2103534383777116161/vid/avc1/1280x720/W-Ex3fZNlxgmuTcR.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2103534383777116161/img/Yw9HZgAHWYz_pF8P.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103534383777116161/vid/avc1/1280x720/W-Ex3fZNlxgmuTcR.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2103534383777116161/img/Yw9HZgAHWYz_pF8P.jpg)

**Prompt:**

```text
Create a launch video for (ur brand) using HyperFrames. Research (ur website) yourself and identify its unique value proposition, then communicate that proposition accurately. Make the video exciting, engaging, modern, and worthy of a contemporary product launch. Its UI, colors, typography, branding, design language, and motion language should feel unmistakably Cosmos. Choose the concept, story, copy, pacing, imagery, and animation yourself. Build a complete, playable HyperFrames Studio project in this folder, review it at normal speed, and give me the Studio link.
want you to examine your result visually. I want you to examine the rhythm of it, the speed of it, everything, and look for ways to improve it. Remember that the goal is to make it exciting, more energetic, and more fit for social media, meaning probably quicker cuts and just more subtle detail and more subtle polish across the board.
```

### 24. 3D motion film of your website

Turns a site into an 8-bar 3D film rendered in Blender. A Python timeline file is the single clock for capture, 3D and sound.

**Format:** 1920x1080, 30fps, Blender  
**You bring:** Site repo or live URL, a hero model or views  
**Source:** community gallery, by klöss ([original post](https://x.com/kloss_xyz/status/2113088964735480263))

<video src="https://video.twimg.com/amplify_video/2113083185366282240/vid/avc1/1920x1080/f_gO85_GrzYWSp3t.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2113083185366282240/img/lLnlWv8AYG0fNFR2.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2113083185366282240/vid/avc1/1920x1080/f_gO85_GrzYWSp3t.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2113083185366282240/img/lLnlWv8AYG0fNFR2.jpg)

**Prompt:**

```text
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
```

### 25. Research-first product showreel (Reactive Resume)

Tells the model to research the product, reuse the logo and icon assets from the app and render at 60fps with motion blur on text transitions.

**Format:** Under 60s, 60fps, Remotion  
**You bring:** Product name; your app running locally  
**Source:** community gallery, by @KingOKings ([original post](https://x.com/KingOKings/status/2103874453687992769))

<video src="https://video.twimg.com/amplify_video/2103873354134421504/vid/avc1/1280x720/ozbNFukkHPOkDXJK.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2103873354134421504/img/_Q3O3u0emCkU6EHG.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103873354134421504/vid/avc1/1280x720/ozbNFukkHPOkDXJK.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2103873354134421504/img/_Q3O3u0emCkU6EHG.jpg)

**Prompt:**

```text
Do your research on Reactive Resume. Make a dynamic under-a-minute motion graphics video on Reactive Resume that shows what an incredible motion designer you are, like it's your showreel - Go all out!

If you need an idea as to how the UI looks inside the application, screenshots of every screen are available in a branch "ui-capture-2026-09-24" under /artifacts.

Provide me with questions and suggestions on how the theme and overall direction of the video should be, wait for my answers and then start building the video.

You may use Hyperframes or Remotion to generate the video, pick the one you feel most confident that you can get the best results out of.

The video must be super smooth, render at 60fps. Use motion blur on text between transitions to make it feel cohesive. Use the logo/icon assets that are already in the app.
```

### 26. 15-second launch video from a real brand kit

Animates the real SVG logo strokes, brand colours, font and UI components. All demo data fake, only real product claims, something moves on every beat. Names FirstSales; swap it.

**Format:** 15s  
**You bring:** Your logo, colours, font  
**Source:** community gallery, by @iuditg ([original post](https://x.com/iuditg/status/2103920117025554453))

<video src="https://video.twimg.com/amplify_video/2103918795136143361/vid/avc1/1280x720/bRhBbLOIeJHDT-bd.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2103918795136143361/img/UQ2575JoURwVLGZ9.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103918795136143361/vid/avc1/1280x720/bRhBbLOIeJHDT-bd.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2103918795136143361/img/UQ2575JoURwVLGZ9.jpg)

**Prompt:**

```text
Make a 15-second launch video for http://firstsales.io, an AI SDR (sales rep) for cold email. Make it showreel-grade: dynamic, kinetic motion graphics. Go all out.

Use the real brand: the FirstSales SVG logo (animate its strokes), the app's colors, Manrope type, icons, and UI components. The logo is a short stinger.

The product is the hero.

Rules: all demo data is fake (made-up people and companies, no real leads). Show only real product claims. Something moves on every beat. Text is never covered.
```

### 27. Landing page to 9-scene vertical video

Breaks your landing page into nine scenes, resets the copy word for word in web fonts and redraws the logo as SVG. Great for repurposing a page into Reels or Shorts.

**Format:** 9 scenes, vertical, 60fps  
**You bring:** Your landing page  
**Source:** community gallery, by @ponzponz15 ([original post](https://x.com/ponzponz15/status/2106307182019145882))

<video src="https://video.twimg.com/amplify_video/2106303445183684608/vid/avc1/2160x2000/DT9DKx3FPMKyjnh3.mp4" poster="https://media.skillry.dev/opus-5-5/_prompts/ponzponz15-145882/poster.e99a2dc7d0.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2106303445183684608/vid/avc1/2160x2000/DT9DKx3FPMKyjnh3.mp4) · [Poster image](https://media.skillry.dev/opus-5-5/_prompts/ponzponz15-145882/poster.e99a2dc7d0.webp)

**Prompt:**

```text
1. Break the LP (landing page) down into 9 scenes and make it the structure of a vertical video. Reset the copy word for word in web fonts, and redraw the logo in SVG.

2. The people photos in the original image are about 150px and fall apart when enlarged -> regenerate in high resolution, calling Codex

3. Write the motion in HTML/CSS/JavaScript (the hair sway in WebGL), capture it frame by frame in the browser and make it 60fps. Do not use video editing software. BGM is Lyria 3 Pro.
```

### 28. 3D fly-over of your landing page

A 14.5-second camera flight over your real page, with a two-part closing line. It shows stills at seven timestamps before rendering.

**Format:** 14.5s, 1440x1152, 60fps  
**You bring:** Landing page link, brand name and logo, closing line  
**Source:** community gallery, by zero ([original post](https://x.com/twoclipping/status/2110329502676951367))

<video src="https://media.prompt-motion.com/twoclipping-d89be5/video.c1c2a37f.mp4" poster="https://media.prompt-motion.com/twoclipping-d89be5/poster.11e3b3b3.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://media.prompt-motion.com/twoclipping-d89be5/video.c1c2a37f.mp4) · [Poster image](https://media.prompt-motion.com/twoclipping-d89be5/poster.11e3b3b3.webp)

**Prompt:**

```text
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
```

### 29. Prompt-to-website reveal

A user types a prompt, the page builds itself, the camera pulls back. The perfect clip for AI site builders and generators.

**Format:** 7.5s, 1920x1080  
**You bring:** Your product, the prompt, hero photo, background photo  
**Source:** community gallery, by dawood46 ([original post](https://x.com/notdwd/status/2104138101102621133))

<video src="https://video.twimg.com/amplify_video/2104137728933699584/vid/avc1/1920x1080/onrd7npSHocAThnf.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2104137728933699584/img/wCY20hRQQjsiKVQG.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2104137728933699584/vid/avc1/1920x1080/onrd7npSHocAThnf.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2104137728933699584/img/wCY20hRQQjsiKVQG.jpg)

**Prompt:**

```text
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
```


---

## GitHub repo and developer-tool videos

For open source and developer products: the repo, commits and code are the story.

### 30. One prompt from your codebase to a launch video

The shortest "go all out" showreel prompt: real screenshots, logo and assets broken into components and animated, music matched to motion.

**Format:** 30s  
**You bring:** Product name and URL; a repo with screenshots  
**Source:** community gallery, by @FloWritesCode ([original post](https://x.com/FloWritesCode/status/2105268326381625845))

<video src="https://video.twimg.com/amplify_video/2105268138371686400/vid/avc1/1920x1080/Q_fnAmFJKETDi1Pl.mp4" poster="https://pbs.twimg.com/amplify_video_thumb/2105268138371686400/img/WZlxIeg6MsjK7npw.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2105268138371686400/vid/avc1/1920x1080/Q_fnAmFJKETDi1Pl.mp4) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2105268138371686400/img/WZlxIeg6MsjK7npw.jpg)

**Prompt:**

```text
Make a dynamic 30-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.
Make it a video to introduce [YOUR PRODUCT] ([YOUR PRODUCT URL]). Use actual product screenshot/logo/assets Must have music and motion must match the music Do it like a real professional production video, not like a demo or prototype. Add more animation and motion design; avoid using screenshots as raw; instead, break them down into components/ icons so we can animate those too. Make the motions more juicy. Use the best motion design techniques you can.
```

### 31. Developer-tool launch film (TanStack AI)

A premium dev-tool launch film brief: fast, precise, visually surprising. It reviews its own frames for clipped text and weak transitions before delivering.

**Format:** 15s, 1920x1080, Remotion  
**You bring:** Your library name and what it does  
**Source:** community gallery, by @HowDevelop ([original post](https://x.com/HowDevelop/status/2103840883812733090))

<video src="https://video.twimg.com/amplify_video/2103840297352343552/vid/avc1/1280x720/ZzYEtgLpdJMaK2XE.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2103840297352343552/img/Kj0kNOm6nI-7e3mP.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103840297352343552/vid/avc1/1280x720/ZzYEtgLpdJMaK2XE.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2103840297352343552/img/Kj0kNOm6nI-7e3mP.jpg)

**Prompt:**

```text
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
```

### 32. GitHub repo to product promo (Gouo Canvas)

Tells the model to clone the repo, read the landing components, and build a deterministic render(t) timeline with frame-by-frame capture and synthesised audio. Replace the repo with yours.

**Format:** 1920x1080, Playwright + ffmpeg  
**You bring:** A GitHub repo URL  
**Source:** community gallery, by @xgouoo ([original post](https://x.com/xgouoo/status/2111475108514849068))

<video src="https://video.twimg.com/amplify_video/2111474927551598592/vid/avc1/1920x1080/qGbyHKSRyBws1xEE.mp4" poster="https://pbs.twimg.com/amplify_video_thumb/2111474927551598592/img/nKHjEMMF-KUdmEi0.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2111474927551598592/vid/avc1/1920x1080/qGbyHKSRyBws1xEE.mp4) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2111474927551598592/img/nKHjEMMF-KUdmEi0.jpg)

**Prompt:**

```text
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
```

### 33. Turn one technical decision into a blueprint animation

Reads your recent commits, lists three decisions worth explaining, then builds a 40-second blueprint-style explainer: problem, options, trade-offs, choice. A perfect build-in-public clip.

**Format:** ~40s, HyperFrames  
**You bring:** A repo with commit history  
**Source:** community gallery, by Vox ([original post](https://x.com/Voxyz_ai/status/2104949329639198912))

<video src="https://video.twimg.com/amplify_video/2104885904879894528/vid/avc1/1080x1920/ME-bXpeAr4Va3en_.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2104885904879894528/img/hRedMhLR4-vVBwLc.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2104885904879894528/vid/avc1/1080x1920/ME-bXpeAr4Va3en_.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2104885904879894528/img/hRedMhLR4-vVBwLc.jpg)

**Prompt:**

```text
Turn one technical decision in this project into a roughly 40-second blueprint-style explainer animation: each step circles the problem first, turns the screen into a blueprint, moves only what changes, then ends on one line about why we chose it.

1. Read the recent commits and the related code, list 3 decisions worth explaining, and let me pick one.
2. Once I pick, split it into 3 to 5 steps, following problem → options we considered → trade-offs → final choice, one sentence per step. Show me the storyboard first.
3. After I confirm, build it with HyperFrames (if it isn't installed, set it up from http://hyperframes.dev). Use code snippets and architecture diagrams, and make it readable on a phone: keep only the key lines of code and use large text. Cut straight between steps, no black screens. Render it as an MP4.
4. After rendering, grab one frame per second into a contact sheet and check it yourself: no overlapping text, every step clear, and the visuals match what the code actually does. Fix what you find, then show me.
```

### 34. Command palette demo

A keyboard shortcut opens a palette, a query is typed and the results morph into the exact screen the user wanted. Perfect for dev tools and productivity apps.

**Format:** 16:9, 10s  
**You bring:** The query and the screen it opens  
**Source:** cizle skill

<video src="../site/public/videos/premium/command-palette-demo.mp4" poster="../site/public/videos/premium/command-palette-demo.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](../site/public/videos/premium/command-palette-demo.mp4) · [Poster image](../site/public/videos/premium/command-palette-demo.jpg)

**Prompt:**

```text
Create a 10-second widescreen animation at 1920x1080 as ONE self-contained HTML file using CSS and GSAP. A single paused GSAP timeline plus small time-driven functions: no audio, no downloads, no user input. Hold the last frame at 10s.

Look: a dark workspace (#0D1017) with a blurred, dimmed app screen behind everything (a sidebar, a header bar and a few content blocks). The palette is a 960px wide panel with a 28px corner radius, a frosted dark fill, a thin light edge and a large soft shadow. Use a clean system sans throughout.

Timeline:
0s to 3s: two keycaps for {{shortcut_keys}} rise into the centre, press down together with a small squash and a click ring, then dissolve into the palette, which scales from 92% to 100% while the background blurs a further 12px. The empty search field shows a blinking caret and six result rows (for example: invite teammates, create invoice, export report to PDF, open billing settings, toggle dark mode, search customers).
3s to 7s: "{{query_text}}" types in at about 9 characters per second. After each character the rows rescore: matching rows rise and non-matching rows sink and dim, moving smoothly to their new slots. The best match gets an accent highlight and a return-key hint.
7s to 10s: the highlighted row expands (power3.inOut, 0.9s) into a full panel for "{{target_screen_name}}", with a title, three skeleton content blocks and a small success tick.

Parameters: {{shortcut_keys}}, {{query_text}}, {{target_screen_name}}
```


---

## Product UI showcases and feature rollouts

Short, looping UI motion for feature announcements, changelogs and homepage heroes.

### 35. Apple Liquid Glass UI motion showcase

A role-and-inputs prompt for a frame-accurate UI motion piece. It shows a beat map table and waits for your OK before writing code.

**Format:** 1440x1440, code-only  
**You bring:** UI states you want to show, a track  
**Source:** community gallery, by @motion_conquest ([original post](https://x.com/motion_conquest/status/2103510103622308152))

<video src="https://video.twimg.com/amplify_video/2103509946549862400/vid/avc1/1440x1440/S4ExV5YQo4oJB7UU.mp4" poster="https://pbs.twimg.com/amplify_video_thumb/2103509946549862400/img/1ZjYDT6xXaZPDJKS.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103509946549862400/vid/avc1/1440x1440/S4ExV5YQo4oJB7UU.mp4) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2103509946549862400/img/1ZjYDT6xXaZPDJKS.jpg)

**Prompt:**

```text
PROMPT:

<role>
You are a senior UI motion designer and creative technologist. You build UI animations in code, frame-accurate, and render them to video yourself.
</role>

<inputs>
Style: Apple Liquid Glass. Reference platforms: iOS 26, iPadOS 26, macOS Tahoe 26.

Format: 1440x1440, 60fps, seamless loop.

Song: "Digital Clouds" by Alejandro Magaña (A. M.), from Mixkit, free under the Mixkit License. If the file is not attached, ask me for it and nothing else.

Tempo: about 120 BPM, 8 bars, and something happens on every beat. Measure the real tempo from the file. If it differs from 120, keep the beat map in beats and derive every time from the measured grid.

Palette: light mode system materials.
- Labels: #1D1D1F. Secondary labels: #6E6E73. Opaque surfaces: white.
- One accent, #0A84FF, used only for on, active and selected states.
- The Dynamic Island is the only pure-black element.

Canvas: a macOS Tahoe style wallpaper.
- Large, soft color fields: deep blue #1B3A8C, teal #2BB3B1, violet #7B5CFF, and a warm peach highlight #FFB38A.
- Slow parallax drift: 12px per bar at most.
- Saturated enough that the glass visibly refracts it, calm enough to sit behind text.

Font: SF Pro Display for 20px and above, SF Pro Text below 20px, if installed locally. Otherwise use Inter from Fontsource: 600 for titles, 500 for labels, 400 for body. Use -1% tracking at display sizes and tabular numbers for any number that changes.

Icons: one SF Symbols-like set drawn as SVG, medium weight matched to the adjacent text, one consistent optical size per state. Symbols needed: play, pause, speaker with 3 waves, house, heart, chart bars, person, magnifier, note, checkmark.

Pointer: an iPadOS adaptive pointer.
- A 22px translucent gray circle (#8E8E93 at 45%).
- It snaps (magnetism) into any control it hovers and becomes that control's highlight shape.
- It becomes an I-beam in text fields.
- It shrinks 10% on press.
</inputs>

<direction>
Apple keynote and WWDC Liquid Glass session-level UI motion. One element, never cut. Every state is the same element morphing its size, corner radius, material and color, while its content swaps with a short blur. The pointer drives every change with real clicks, holds and drags.

Material:
- Liquid Glass is a lens, not frosted plastic. It refracts the wallpaper, and the bending is strongest at the rim.
- Light frosting and a 10–16% white tint.
- A 1px specular rim lit from the top-left, with a fainter counter-highlight bottom-right. The highlight shifts as the element moves.
- A soft contact shadow: 0 10 30 at 12% black.
- Glass never sits on glass. Content on glass uses vibrant or solid fills.
- Corners are concentric: inner radius = outer radius − padding.
- When glass shapes split or merge, they join like droplets (smooth union), never crossfade.

Motion language:
- Apple-like springs everywhere:
  - Morphs: response 0.45, damping 0.86.
  - Presses: response 0.25, damping 0.72.
  - Pointer snap: response 0.3, damping 0.9.
- Overshoot is at most 3%.
- On press, glass lifts and swells (scale 1.06–1.12, brighter rim). It never shrinks.
- A toggle knob on hold turns into a clear, enlarged glass lens that stretches in its direction of travel.
- The tab bar selection is a glass droplet that magnifies the icons under it while dragged.
- Sliders thicken when grabbed and rubber-band past their limits.

Camera:
- Each state fills about 60% of the frame, and the wallpaper is always visible around the glass.
- Camera moves use response 0.6, damping 1.0.
- The wallpaper scales at 70% of the camera zoom for depth.

The last frame is the first frame, pointer position and velocity included.

Banned: bouncy or elastic easing, overshoot over 3%, particle bursts, neon glows, colored gradients on UI chrome (the glass specular rim is the only gradient), heavy drop shadows, glass on glass, mismatched corner radii, mismatched icon weights, emoji, crossfades between states, dead time longer than half a beat, anything that looks like a template or a Dribbble clone.
</direction>

<structure>
120 BPM, 8 bars, 32 beats. Beat map, one line per beat:

1. A glass capsule button "Continue" floats on the wallpaper. The pointer glides in.
2. The pointer snaps into the button and becomes its highlight.
3. Click: the glass lifts and swells, the rim brightens.
4. The capsule contracts into a circle and becomes a spinning activity ring.
5. The ring completes, filling in accent.
6. It morphs into a checkmark that draws itself.
7. The circle stretches into a black Dynamic Island, compact: album art on the left, a live waveform on the right.
8. Click: the island expands into Now Playing ("Digital Clouds", "A. M.", progress 0:42 / 1:41).
9. Click play: the play icon morphs into pause, with a path morph rather than a swap.
10. Grab the progress bar: it thickens, and the time labels shift out of the way.
11. Scrub forward with direct manipulation. The time counts in tabular numbers.
12. Release: the bar springs thin, and playback continues from the new position.
13. The island dissolves into a glass volume slider with a speaker icon.
14. Drag up: the fill follows the pointer, and the speaker waves appear one by one.
15. Drag past max: the whole slider rubber-bands and stretches, leading edge first.
16. Release: it springs back to its length at 100%.
17. The slider morphs into a toggle (track plus knob), off. Its label is "Focus".
18. Hold: the knob turns into a clear, enlarged glass lens that shows the track through it.
19. Flip on the beat: the lens stretches in its travel direction, and the track fills with accent.
20. The knob detaches as a droplet and becomes the selection lens of a floating glass tab bar with 4 tabs: Home, Health, Activity, Profile.
21. Drag the lens across the tabs. The leading edge stretches ahead of the trailing edge, and the icons magnify under the lens.
22. The lens settles on "Activity", and its icon turns accent.
23. The tab bar grows upward into a glass widget card titled "Activity", with concentric radii.
24. A 7-day bar chart (M T W T F S S) rises in a left-to-right stagger.
25. Hover Thursday: a glass tooltip bubble shows "8,412 steps", anchored to the bar.
26. Hover Friday: the tooltip slides over and counts to "11,036 steps".
27. ⌘Space: the card collapses into a Tahoe Spotlight bar with a magnifier icon.
28. Type "ne": the results list filters (New Note, Network, News), and rows spring in and out.
29. Type "w": "New Note" rises to the top as a selected accent row.
30. Enter: the row presses and lifts.
31. The Spotlight bar drops into a glass notification banner from the top: a Notes icon, "Note created", "now".
32. The banner contracts back into the "Continue" capsule. The pointer returns to its frame-1 position and velocity.
</structure>

<build>
1. One HTML file at 1440x1440. Everything is computed from time inside seek(t): no CSS transitions, no timers, no state carried between frames.

2. Springs are closed-form damped step responses with Apple parameters: ω = 2π/response, ζ = dampingFraction.
   - A value that is retargeted many times is the sum of one spring per retarget, so it stays a pure function of time.
   - Releases start from the current value and the current velocity.

3. Asymmetric edges: the tab lens, the toggle knob and the slider stretch each have their leading edge on response 0.28 and their trailing edge on response 0.42.

4. Drags are direct manipulation.
   - While held, the value is a function of pointer position, with rubber-banding past limits: offset = limit + (1 − 1/(x·0.55/d + 1))·d.
   - On release it springs back from wherever it was.

5. Glass is rendered in a WebGL2 pass, not with CSS backdrop-filter:
   - The wallpaper is drawn to a texture with a precomputed blurred mip chain.
   - Every glass shape is a rounded-rect SDF. Merging and splitting use smooth-min with k = 24px.
   - Refraction offsets the sample along the SDF gradient. The offset is strongest within 14px of the edge and scaled by lens thickness.
   - Frost is a mip-level bias.
   - Chromatic aberration is at most 1px, at the rim only.
   - The specular rim comes from the SDF normal against a top-left light.
   - The Dynamic Island is an opaque SDF in the same pass.
   - Text, icons, charts and the pointer are crisp SVG/DOM layers above the canvas, under the same camera matrix.

6. Content swaps inside a morphing container:
   - Exit takes 120ms: blur 6px, scale 0.96, fade.
   - Enter starts 60ms later with its own spring.
   - Exit and enter text never overlap.

7. Audio:
   - Analyze the song with numpy (onset envelope plus autocorrelation) for the beat grid, and start on a measured downbeat.
   - Synthesize Apple-subtle UI sounds with numpy: soft taps for clicks, ticks for scrub detents, a low detent at max volume, a keyboard click per typed letter, and a gentle two-note chime for the notification.
   - Place each sound on its measured peak, mixed about 18dB under the track.

8. Render with Playwright at 1440x1440 with 4 subframes per frame (240fps).
   - Blend to 60fps with ffmpeg: tmix=frames=4, select='not(mod(n\,4))', setpts=N/60/TB.
   - Encode H.264 yuv420p, crf 16, with AAC 192k and faststart.

9. Before the full render, render one still per beat (32) as a contact sheet. Fix anything off the grid, cramped, illegible over the wallpaper, or with non-concentric radii.
</build>

<gotchas>
- The glass and the DOM layers must share one camera matrix per frame, or the content drifts off its glass.
- Glass over a bright wallpaper patch kills legibility. Add an adaptive dim under the text based on sampled wallpaper luminance, rather than a heavier tint.
- The Dynamic Island is never glass.
- Icons crossing a morph keep their optical size. Scale the container, not the glyphs.
- The tooltip stays anchored to its bar through the camera move, not to the screen.
- Typed characters in Spotlight enter with the pointer's I-beam; the caret blinks on half-beats.
- Never put will-change on anything the camera scales, or text renders blurry.
- Make the last frame identical to the first, pointer included, or the loop stutters.
</gotchas>

<start>
If the song file is missing, ask for it. Then measure the BPM and the downbeat, and show me the beat map as a table (beat, time, state, pointer action, sound), snapped to the measured grid, before writing any code. Wait for my OK.
</start>
```

### 36. Code-based UI motion showreel

The open template behind many viral UI morph videos: one shape becomes a button, loader, player, slider, tabs, chart, command palette.

**Format:** 1440x1440, beat-synced  
**You bring:** 8-12 UI states, a track  
**Source:** community gallery, by zero ([original post](https://x.com/twoclipping/status/2103273003555402193))

<video src="https://video.twimg.com/amplify_video/2103272964967804928/vid/avc1/720x720/18beFxJGrO4tjaDQ.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2103272964967804928/img/DTuQzS4NOGKMbTDA.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103272964967804928/vid/avc1/720x720/18beFxJGrO4tjaDQ.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2103272964967804928/img/DTuQzS4NOGKMbTDA.jpg)

**Prompt:**

```text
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

### 37. Dribbble-style morphing UI shape loop, 120 BPM

Gotchas-heavy prompt that stops the loop from stuttering and gives each UI state its own beat. Ideal for a hero loop.

**Format:** 1440x1440 loop  
**You bring:** 8-12 UI components, colours, a track  
**Source:** community gallery, by @okapi_fukugyo ([original post](https://x.com/okapi_fukugyo/status/2103586082336166351))

<video src="https://video.twimg.com/amplify_video/2103586045086543872/vid/avc1/1440x1440/NLw4UFWCt8gVArEW.mp4" poster="https://media.skillry.dev/opus-5-5/_prompts/okapi-fukugyo-166351/poster.34c9248f5d.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103586045086543872/vid/avc1/1440x1440/NLw4UFWCt8gVArEW.mp4) · [Poster image](https://media.skillry.dev/opus-5-5/_prompts/okapi-fukugyo-166351/poster.34c9248f5d.webp)

**Prompt:**

```text
<inputs>
Ask me for these three things: 8 to 12 UI components the shape transforms into (e.g. button, loading indicator, music player, volume slider, on/off switch, tabs, chart, search box opened with ⌘K, a momentary notification), whether the colours should be pure black and white or black and white plus one accent colour, and a royalty-free track at around 120 BPM (120 beats per minute) (e.g. Mixkit, free for commercial use).
</inputs>

<direction>
Polished UI motion at the level of designer portfolio site "Dribbble". There is only one shape, and you must never cut between scenes. Every state is expressed by that same single shape changing form while changing its size, corner radius and colour, and the contents are swapped through a short blur. A cursor causes every change with real clicks and drags. The background is a warm, light grey, the components are white and black, the on-screen text is in Japanese, with Noto Sans JP for Japanese text and Geist (one typeface) for alphanumerics and symbols. All motion must be natural, spring-like motion, with overshoot (bounce-back) kept to the very slightest. The camera zooms so that each state fills the screen. Make the last frame identical to the first frame so that it loops.
Forbidden: bouncy motion, scattering particles, glowing blooms, gradients on components, icons with inconsistent stroke widths, wasted pauses where nothing happens, and anything that looks like a template.
</direction>

<structure>
120 BPM, 7 bars (about 14 seconds), something happens on every beat.
Button -> loading indicator -> checkmark -> iPhone Dynamic Island-style display -> music player where the play/pause icon morphs smoothly -> drag the playback bar's handle to move the playback position -> transforms into a volume slider (dragging past the maximum stretches it like rubber) -> on/off switch toggling on the beat -> becomes a tab selection indicator where the switch's knob moves like a liquid -> the tab opens into a chart that draws its own line (a tooltip appears when the cursor hovers) -> folds into a ⌘K search box -> type to filter the suggestions -> Enter -> a momentary notification -> back to the button.
</structure>

<build>
1. A single HTML file, square 1440x1440. Every visual is computed from time inside seek(t) (a function that, given time t, determines the screen at that instant). Use no CSS transitions (automatic animation features) and no timers, and carry no state over between frames.
2. Make the "spring" motion a form that can be computed directly by formula (closed-form step response). For values whose target changes many times, sum one separately computed motion per change. That way a value is always determined by time alone.
3. For the tab selection indicator, move the left and right edges with separate springs so that the leading edge in the direction of travel stretches out ahead of the trailing edge. Use the same technique for the switch's knob.
4. Dragging is direct manipulation: while the cursor is held down, the value is computed from the cursor position. When released, it springs back from that position.
5. Analyse the track with numpy (a computing tool) to find the beat positions, and start from the first beat of a bar. Place interaction sounds at the positions of the measured sound peaks.
6. Render with Playwright (a tool that automates the browser and exports the screen as images). Export 4 sub-frames per frame, overlay them with ffmpeg's (video creation tool) tmix to apply motion blur (motion trails), and output at 60fps.
7. Before rendering the whole piece, export just one frame per beat and check it. Fix anything that is off the beat, cramped or hard to read.
</build>

<gotchas>
Never put will-change (a browser rendering hint) on elements that the camera scales. Doing so blurs the text. Text that swaps inside a shape-changing box must each have its own dedicated enter and exit timing (to prevent overlap). The last frame must match the first frame exactly, including the cursor's position and velocity. Otherwise the loop will stutter.
</gotchas>

<start>
First ask me for the inputs, and before writing any code, show me the per-beat list of states.
</start>
```

### 38. Minimal high-end product promo

One accent colour, 3-5 UI moments and your own vertical clips, all mapped to the beat grid before any code.

**Format:** 1920x1080  
**You bring:** Product name, 3-5 UI moments, accent colour, clips, a track  
**Source:** community gallery, by Aiky ([original post](https://x.com/0xAiky/status/2112177025699942555))

<video src="https://video.twimg.com/amplify_video/2112172126220234753/vid/avc1/1920x1080/CggR9NrQqDG1smE8.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2112172126220234753/img/m13s9Pp8H-FaMW1g.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2112172126220234753/vid/avc1/1920x1080/CggR9NrQqDG1smE8.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2112172126220234753/img/m13s9Pp8H-FaMW1g.jpg)

**Prompt:**

```text
<inputs> Ask me for: the product name and a one-line promise, 3 to 5 UI moments to show, one accent color, 10 to 20 real vertical clips I own, and a royalty-free song with a clear drop (e.g. Mixkit, free for commercial use).
</inputs>

<direction>
High-end minimal. One idea per shot, plenty of empty space, one accent color, one clean sans (Geist or Inter) with tight tracking.
Masked type reveals, match cuts, one consistent camera language.
Real footage only, never placeholder cards. No full stops in on-screen text.
Banned: shockwave rings, particle bursts, RGB split, camera shake, lens flares, neon glows, grid floors, flashing backgrounds, bouncy easing.
</direction>

<structure>
10 bars at 120 BPM, 2 seconds each.
Bar 1: the hook appears word by word on the beats.
Bar 2: one hook word morphs into the product UI. A cursor types and clicks.
The drop: a circle expands out of the button into a dark scene.
Then one move per bar:
a wall of real clips with a scan line and 3 winners
the key output revealed as big type
a 3D carousel of real videos with floor reflections and a motion-blurred whip onto one hero clip
the hero inside a phone next to a panel that flips into results
big stats on push cuts
a 3-word ticker
a logo reveal
a fade to black
</structure>

<build>
One HTML file at 1920x1080. Every style is calculated from time inside https://t.co/knoJJfMFI5(t): no CSS animations, no timers, no state between frames.
Real video: extract clips into 30fps JPEG sequences with ffmpeg and swap img sources per frame. seek awaits the image decodes.
Analyze the song with numpy: tempo, beat grid, energy per bar, and the drop. Calibrate the grid to the actual kick hits. Every cut lands on a downbeat, every UI hit on a beat.
Render with Playwright: 3 subframes per frame at t minus, at, and plus 1/240s, then blend with ffmpeg tmix for real motion blur at 60fps.
Place every sound effect so its measured peak, not its file start, lands on the event. Keep the effects quiet beneath the music. Loudnorm to -14 LUFS.
Check 20 or more frames before the full render. Fix anything cluttered, overlapping, or difficult to read.

</build>

<gotchas>
Never set opacity or filter on a preserve-3d element, because it flattens and both faces become visible.
Fade its wrapper instead.
Measure element positions at runtime for accurate match cuts.
Only use music and sound effects with licenses that allow commercial use.
</gotchas>

<start>
Ask me for the inputs, then show me a storyboard with every timing mapped to the beat grid before writing any code.
```

### 39. Real-UI product story in 1:1, 16:9 and 9:16

"Real UI, real data, no placeholders": a cursor clicks through 8-12 states of your product on a 120 BPM grid, exported in all three aspect ratios in parallel.

**Format:** 1:1, 16:9, 9:16  
**You bring:** Product and URL, 8-12 UI states, real data, brand colours  
**Source:** community gallery, by @verbove ([original post](https://x.com/verbove/status/2103483957266268381))

<video src="https://video.twimg.com/amplify_video/2103483857836134400/vid/avc1/720x720/IfW_WmhReiEg5OPw.mp4?tag=29" poster="https://media.skillry.dev/opus-5-5/verbove-268381/original.48c597b63b.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103483857836134400/vid/avc1/720x720/IfW_WmhReiEg5OPw.mp4?tag=29) · [Poster image](https://media.skillry.dev/opus-5-5/verbove-268381/original.48c597b63b.webp)

**Prompt:**

```text
<inputs> 
Ask me for: 
• my product + URL 
• 8–12 UI states that tell its story 
• the real data shown in each state 
• brand colors + fonts + accent color 
• required formats (1:1, 16:9, 9:16) 
</inputs>

<rules> 
One HTML file. One canvas
One draw(t) function

No CSS transitions
No timers
No state carried between frames

One shape, never cut

Every state is the same element changing size, radius and color while the content swaps

A cursor drives the sequence with real clicks, typing and one drag

Real UI. Real data. No placeholders.

</rules>
<structure> 
120 BPM grid

Something happens on every bea

logo → button → handle field → “is this you?” → loader → pin → globe filling with users → matches → tabs → RSVP → search → logo

</structure>

<motion> 
Closed-form springs everywhere with only a tiny overshoot.

If a value changes target multiple times, sum one spring per change

Content enters after its container starts morphing and leaves before the next morph so text never overlaps

Use a short blur on transitions

Never fade black directly into the accent color. Move an accent element between states instead

Make tab indicators stretch by putting each edge on a different spring

Zoom the camera so every state fills the frame

Make the last frame equal the first so the whole thing loops
</motion>

<export> 
First render one frame per beat as a contact sheet

Fix anything cramped or broken

Then render every frame in headless Chrome at 60fps, averaging 6 subframes for motion blur

Pipe into ffmpeg:
H.264 + yuv420p

Export all aspect ratios in parallel
</export>

motion design is becoming a prompt
```

### 40. "The one question a user asks" product loop

Square loop where a single user question and one-line answer carry the whole story, ending on your logo. Excellent for chat and AI products.

**Format:** 22s, 1440x1440 loop  
**You bring:** The question, its answer, two cover images, a song, logo  
**Source:** community gallery, by @twoclipping ([original post](https://x.com/twoclipping/status/2104674464868762046))

<video src="https://video.twimg.com/amplify_video/2104672991703433216/vid/avc1/1440x1440/weDyeSoEk0nTSpdE.mp4" poster="https://media.skillry.dev/opus-5-5/_prompts/twoclipping-762046/poster.d9fb9fe020.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2104672991703433216/vid/avc1/1440x1440/weDyeSoEk0nTSpdE.mp4) · [Poster image](https://media.skillry.dev/opus-5-5/_prompts/twoclipping-762046/poster.d9fb9fe020.webp)

**Prompt:**

```text
<inputs>
Ask me for: the one question a user asks my product and its one-line answer, two album covers, a royalty-free song around 110 BPM with a quiet intro and a hard drop (Mixkit, free for commercial use), and my logo for the ending. If I skip any, use the defaults: "is this all code?" / "yes. every frame.", two atmospheric photos, Mixkit "Head Bang".
</inputs>

<direction>
A 22 second square loop, 1440x1440 at 60fps, 2D only, one continuous take. Nothing ever cuts: every scene grows out of the last, and every gesture physically carries the camera into the next world. Every morph glides for 0.8s on cubic-bezier(.45,0,.15,1) and the camera zoom rides the same curve, so shapes change so smoothly you barely notice. Content dissolves in the back half of each glide. One gesture per scene.
Look: a warm light stage (#f3f3f0 to #e3e3de), black UI, the app world dark (#121212) tinted from the current album cover, one green accent (#1ed760). Geist for UI, the real macOS pointer, soft layered shadows that grow with the shape's height.
Banned: hard cuts, bouncy springs, particles, glows, zooming in and straight back out, holds longer than 1s, anything that looks like a template.
</direction>

<structure>
Beats are the song's, and the press lands on its drop.
Generate: the cursor clicks, the pill glides into a spinner, then a check.
Chat: the check splits into three typing dots (goo). The left dot flies up into the question bubble and types it, the right one flies down into the reply. Both contract back into dots while gliding in and pour into the middle one.
Play: the middle dot bends into a play triangle, point by point. The cursor presses it on the drop: a white button pops in under the click and the dark app floods out around it, so the leftover white becomes the play button. The camera pulls back to reveal the full now-playing screen: big cover, title, heart (liked, fills green), progress, controls, volume.
Swipe: the cursor drags the cover sideways, the next track slides in, and the whole app retints from the new cover.
Drag: the camera glides to the volume. The cursor drags it to max and keeps pulling: the bar rubber-bands and drags the camera sideways out of the app, tracking the knob across a dark dotted canvas.
Chart: the line lands and bends up into a green chart while the number counts up. The volume knob becomes its last point.
Dive: the cursor clicks that point and the camera dives into it until the light stage fills the frame.
Ending: an "Ask [my product]" button grows out of the light, thins into a line, and the line fans out into my logo (default: the Claude spark, six copies rotating into twelve rays in Claude orange). It folds back into the line, which thickens into Generate. Last frame = first frame.
</structure>
```

### 41. Slow, polished hype teaser over one Mac desktop

One continuous camera over a macOS desktop, no hard cuts, oversized cursor, lowercase copy. Matches the product UI from your launch post.

**Format:** ~27s, landscape, no audio  
**You bring:** Your product post or UI and wallpaper  
**Source:** community gallery, by @jake11moran ([original post](https://x.com/jake11moran/status/2103237884564414633))

<video src="https://video.twimg.com/amplify_video/2103237577138692096/vid/avc1/1280x720/FBuR_OFLiy6Z156T.mp4?tag=29" poster="https://media.skillry.dev/opus-5-5/jake11moran-414633/original.7f1e44af8c.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103237577138692096/vid/avc1/1280x720/FBuR_OFLiy6Z156T.mp4?tag=29) · [Poster image](https://media.skillry.dev/opus-5-5/jake11moran-414633/original.7f1e44af8c.webp)

**Prompt:**

```text
Using HyperFrames, make a hype teaser for the product in this post - [link]. Landscape, around 27 seconds. Match the product UI, wallpaper and copy from the post's video 

Motion should feel slow and polished - one continuous camera over one Mac desktop, no hard cuts. Camera pushes, pulls and pans run like 1.5 to 3 seconds on gentle ease-in-out curves, nothing snappy - aim for half the speed you'd default to. Add motion blur on fast moves and a light film grain finish. Use an oversized macOS cursor. No audio. All on-screen copy lowercase like the post.

1. Open on a big centered line - "in the AI era, the hard part is" - entering word by word from the right with an orange colorama text wipe over it (the `colorama-wipe` registry component). Hold it about a second, then scale it down into place above a spinning list.
2. The list rotates through 30 hard things about working in the AI era - spending tokens wisely, picking the right model, managing context windows, etc - each with a real app icon. Go fast, it's not meant to be read, then land slowly on "managing your desktop". 0.2s after it lands a question mark pops on after it.
3. Pull the camera back to reveal the Mac desktop as windows pile in on top of each other, arriving from behind the camera - Claude, ChatGPT, Grok, Linear, Chrome, Spotify, Slack and Claude Code in a terminal. Build these as accurate recreations of the real apps with real icons. 
4. Push back in so the windows fly past the camera, back to text - "don't make your browser / one of them".
5. Pan up to a really tight framing of just the notch and the top of the wallpaper. A cursor comes up and hovers - the notch morphs into a pill with the name "NotchBrowser", then opens into the browser panel exactly like in the video. 
6. Click through the tabs like the video does, then click the collapse chevron so the panel retracts into the notch.
7. End on a checklist of the post's claims with rings and ticks drawing on
```

### 42. Site promo that shows the actual prompt on screen

A 23-second promo for a gallery or directory: a tile wall, one entry opened, its prompt typed out. The pattern works for any marketplace.

**Format:** 23s, 16:9, Remotion  
**You bring:** Your gallery URL, one featured entry, a track  
**Source:** community gallery, by Antonio Kodheli ([original post](https://x.com/antonio_kodheli/status/2107518066615582893))

<video src="https://media.prompt-motion.com/antonio-kodheli-490109/video.f4d6e825.mp4" poster="https://media.prompt-motion.com/antonio-kodheli-490109/poster.6bfc49ac.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://media.prompt-motion.com/antonio-kodheli-490109/video.f4d6e825.mp4) · [Poster image](https://media.prompt-motion.com/antonio-kodheli-490109/poster.6bfc49ac.webp)

**Prompt:**

```text
<inputs>
Ask me for: the gallery URL (default www.prompt-motion.com/), one entry whose prompt
gets shown on screen, and a royalty-free track around 120 BPM with a clear drop (e.g. Mixkit).
</inputs>

<direction>
A 23-second 16:9 promo for a gallery of Claude-made motion videos, built only from the site itself:
its real header, its real grid of autoplaying previews, its real entry page and prompt.
Use the site's skin: near-white page, black pills, one UI font (Geist), and Geist Mono for prompt text.
One accent (red-orange #F0442C), used only for the highlighter, the cursor halo and the dot on the URL.
One continuous camera over a single "world" layer. Never two camera moves at once.
Every clip on screen carries its creator's @handle, exactly as the site shows it.
Banned: a "Generate" button or any feature the site doesn't have, invented numbers, paraphrased
taglines, fades on everything, glass cards, gradients, bouncy type, dead holds.
</direction>

<structure>
120 BPM, 46 beats.
b0–2: frame 0 is one real reel, full-bleed. The camera pulls back until it is just the first
  card on the site's home page. The header, then the tagline's first half, land on b1.
b2–9: hold on the live page: header plus a 3-column masonry of playing previews.
b9–13: the grid scrolls, then the camera whips into one tile until it is full-bleed.
b13–16: the music drops. Three full-res reels from the gallery, one beat each, hard cuts,
  each with a dark handle chip inside the safe area.
b16–21: the last reel shrinks back into its own tile (a match cut). A cursor with an accent halo
  hovers a tile and clicks.
b21–26: that tile blooms into its entry page: the video on the left; author, title,
  Model / Stack / Posted and the prompt on the right.
b26–32: the camera pushes 1.5× into the prompt while the video slides out. A solid accent highlighter
  sweeps one phrase. The cursor presses Copy, which turns into "Copied".
b32–46: the page slides off left. The "Copied" pill lifts, relabels to the URL and docks.
  Then "Prompt Motion" and both verbatim halves of the tagline land, and a rail of real tiles
  rises on the right. The last frame is the poster: two whole tiles, both handles visible.
</structure>

<build>
1. Remotion, 1920x1080, 30 fps. Every cue lives in timeline.ts (in beats) and every string in copy.ts.
   Scenes contain no magic numbers.
2. Scrape the site first: tagline, handles, avatars, preview MP4s and full-res videos, plus one
   entry's prompt. Quote all of it verbatim.
3. Lay out the gallery once in world coordinates. Drive the camera as (focus x, focus y,
   log-scale) tracks. Tile corner radius goes to 0 as a tile reaches full-bleed, so the
   pull-back, the whip-in and the match-cut back are all exact.
4. A tile that plays before the burst uses the same full-res file with an offset startFrom,
   so the whip lands on the burst's first frame.
5. The preview MP4s don't loop cleanly, and many contain hard cuts. Run scdet on every clip.
   Loop only windows with no cut inside them, with a 12-frame dissolve at the seam, and stagger
   each tile's phase so neighbouring tiles never change on the same frame.
6. Use one cursor that homes on the live button position, because the camera keeps creeping
   during holds.
7. Conform the track to 120 BPM with its drop on the burst. Place SFX by their measured peaks.
   Fill the track's own breaks with reversed whooshes into the hits. Mix to −14 LUFS.
8. Render stills at every cut before a full render. Run QA for frozen time and one-frame snaps.
   Then have a fresh critic who didn't build it review the render, and fix what it finds.
</build>

<gotchas>
Real gallery clips carry their own HUDs, cursors and cuts. Keep overlays (handle chips, our cursor)
clear of them, and don't put a cut-heavy clip anywhere the frame should feel calm.
If the page color matches a clip's background, the tile disappears; give tiles a 1px hairline.
On a camera push, check the last frame: the header and meta rows can drift into the edge bands.
</gotchas>
```

### 43. Apple-keynote 2D film with morphing UI transitions

Every scene morphs into the next, with no cuts, fades or blur transitions. Typography rises through masks, bars extend, a black form expands to the next scene.

**Format:** 1440x1440, one take  
**You bring:** Brand wordmark, 9-12 photos, a track  
**Source:** community gallery, by nia ([original post](https://x.com/aifeelforme/status/2107129432712339524))

<video src="https://video.twimg.com/amplify_video/2107128937990029312/vid/avc1/1440x1440/wQEuI1eg8UveMZPK.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2107128937990029312/img/jGTwWqFtmkO8CUso.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2107128937990029312/vid/avc1/1440x1440/wQEuI1eg8UveMZPK.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2107128937990029312/img/jGTwWqFtmkO8CUso.jpg)

**Prompt:**

```text
<inputs> Ask me for: a one-word brand name for the wordmark (a verb is ideal), 9 to 12 high-resolution photos, a royalty-free track close to 120 BPM with a clear drop and a quiet breakdown (Mixkit, free for commercial projects), and a free stock shot of a blank wall with moving plant shadows (Pexels). </inputs>

<direction> Create an Apple-keynote-style product launch film in pure 2D, presented as one uninterrupted take. Every scene must evolve directly from the previous one: no fades, blur transitions or cuts. Elements morph into their successors. Typography rises through a mask edge, icons pop from zero scale, progress bars extend across the canvas, pages push into frame, and a black form expands to cover the screen before contracting into the following scene.

Use a warm off-white background, black interface elements and iOS 26-style liquid glass layered over the photography. Set the wordmark in Archivo (wdth 125, weight 800) and the UI in Geist.

A cursor must initiate every interaction through real clicks, drags and long-presses. Move the camera with a screen-studio feel so each beat fills the square composition, and scale the cursor together with the camera.

Banned: crossfades, blur-ins, brightness "reveals", 3D flips, particles, glows, static holds longer than 1 second, and anything that looks remotely like a template.
</direction>

<structure> 120 BPM, 54 beats, with a visible change on every beat.
Open: the wordmark contracts toward its own period like an accordion. The dot grows into a black pill and a label emerges inside it. On click, six iris blades close around the label, then spring open onto a photograph. The circular shape becomes a square and scales down. Behind it, a grid unfolds like a sheet of paper - center, plus, corners - then reorganizes itself into a bento layout. A click dives into one tile and lands exactly on the drop.

Glass: a glass word builds one character at a time, then liquefies into a droplet. The droplet stretches sideways into a glass toolbar. The adjustment icon transforms into a slider. Dragging the slider shifts the photo from daylight into golden hour using two perfectly aligned shots. The held knob turns into a glass lens, rises upward and becomes a glass orb. The next photo appears inside the orb as a circle. The orb expands into a lock screen containing glass clock digits, the date and a home bar. The home bar stretches outward into a glass music player.

Stage: the lock screen pulls away and reveals the phone around it, with the bezel growing directly from the screen boundary. The Dynamic Island stretches like liquid, pinches away from the phone, flies across the canvas and expands into a Mac window. The window rolls upward like a blind. Long-press the wallpaper and drag it onto a Safari tab. The browser page pushes forward. When the image is released, it becomes the hero image of a landing page. Scroll: the hero image transforms into a framed print inside a product card, with the mat and molding growing organically from the photo edge. Pick a frame color and let it paint across the frame. Choose a size. The navigation button flies downward and transforms into "Order print".

Order: one black shape continuously changes state:
Ordered ✓ → Printing % → On its way (van following a route) → Delivered ✓.

Wall: the delivered circle expands until black takes over the entire frame. Hold for exactly one beat, then contract into the framed print hanging inside the real wall footage. The same six-blade iris opens onto the artwork and closes again. The frame expands until it fills the screen, contracts back into the pill, becomes the dot, and finally lets the letters spring outward on the returning beat.

The final frame must be identical to the opening frame.
</structure>
<build> 1. Keep everything inside a single HTML file at 1440×1440. Every visual property must be derived from time inside an async seek(t) function. No CSS transitions, timers or persistent state between frames.

Use closed-form step responses for all spring motion. Whenever a property changes targets more than once, add a separate spring for each target change so the entire animation remains a pure function of time.

Build the liquid glass by giving every glass component its own copy of the scene underneath it. Process that clone with an SVG feImage displacement map based on a rounded-rectangle distance field. Pass it through three feDisplacementMaps at slightly different scales to create subtle chromatic edge separation, then add a rim-light layer. For glass typography, generate a canvas distance field for every glyph and use it for displacement, masking and highlights.
For goo effects, blur the source and run it through an alpha threshold, then composite the original source back over the result so the interior remains perfectly sharp.

Construct the iris from six blades positioned around a hexagonal opening. Each blade should use its two vertices, the corresponding edge extensions and the SHORT arc connecting them.

For the wordmark squeeze, move every character toward the period using the same compression factor. Adjust the drawn width accordingly: narrow the wdth axis first, then scale the remaining geometry so all letters stay touching.
Re-encode every piece of footage as all-intra with ffmpeg (-g 1). Load the resulting media through a blob URL and await "seeked" before drawing every frame.
For audio, use downloaded SFX for each interaction event (Mixkit), never generated sounds. Position every SFX using its measured peak. Start the music exactly on a downbeat, align the camera landing with the drop, place the wall sequence inside the breakdown and bring the wordmark back on the returning beat. Normalize the final mix to -14 LUFS.
<gotchas> backdrop-filter: url() does not reliably interpret displacement maps in Chromium, so never depend on it. Duplicate the scene instead.
Any flood effect must extend beyond the corners and take roughly 0.3s to complete; otherwise too much of the screen can change in a single frame.
A child using visibility: visible can leak through a hidden parent, so visibility must use inherit.
When text changes inside a morphing shape, give the text swap its own mask.

python http.server does not support the range seeking required for video, so use a blob URL instead.
</gotchas>

<start> Ask me for the inputs first.

Then show me the beat map and four key stills — open, glass, stage and wall — before generating the complete film.
```

### 44. Apple-keynote launch film as one HTML file

The same keynote look as a single HTML file rendered to MP4. It shows a beat map and four stills before the full render.

**Format:** 1440x1440  
**You bring:** Brand name, photos, a track  
**Source:** community gallery, by @thejohnnyhuy ([original post](https://x.com/thejohnnyhuy/status/2104149058562506887))

<video src="https://video.twimg.com/amplify_video/2104106386166812672/vid/avc1/720x720/cLPvtZ_ofivNy9X0.mp4?tag=29" poster="https://pbs.twimg.com/amplify_video_thumb/2104106386166812672/img/1tUQULvPIUI0K3WW.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2104106386166812672/vid/avc1/720x720/cLPvtZ_ofivNy9X0.mp4?tag=29) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2104106386166812672/img/1tUQULvPIUI0K3WW.jpg)

**Prompt:**

```text
Build an Apple-keynote launch film as a single HTML file, then render it to MP4.

<inputs>
Ask me for: a one-word brand name for the wordmark (a verb works best), 9 to 12 high-res photos, a royalty-free song around 120 BPM with a drop and a quiet breakdown (Mixkit, free for commercial use), and a free stock clip of a plain wall with moving plant shadows (Pexels). If I don't supply them, source them yourself and tell me what you picked.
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
backdrop-filter: url() misreads displacement maps in Chromium, so clone the scene instead. A flood must overscale past the corners and take about 0.3s, or half the screen changes in one frame. A child with visibility: visible shows through a hidden parent, so use inherit. Text that swaps inside a morphing shape needs its own mask. python http.server can't range-seek video, so use the blob URL. Build canvas glyphs only after the webfont has loaded, or they silently render in a fallback serif.
</gotchas>

<start>
Ask me for the inputs, then show me the beat map and 4 stills (open, glass, stage, wall) before you write the full film.
</start>
```

### 45. Notification cascade: chores the product removes

Stacked notification cards drop in, each naming a chore your product removes, then collapse into one calm checkmark.

**Format:** 9:16, 10s  
**You bring:** The chores your product removes  
**Source:** cizle skill

<video src="../site/public/videos/premium/notification-cascade.mp4" poster="../site/public/videos/premium/notification-cascade.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](../site/public/videos/premium/notification-cascade.mp4) · [Poster image](../site/public/videos/premium/notification-cascade.jpg)

**Prompt:**

```text
Create a 10-second vertical animation at 1080x1920 as ONE self-contained HTML file using CSS and GSAP. One paused GSAP timeline, advanced by the animation clock only: no audio, no downloads, no user input. Hold the last frame at 10s.

Look: a deep midnight background (#0A0F1F) with a soft blue radial glow behind the centre. Notification cards are 900x150px, 36px corner radius, frosted white at 10% opacity with a 1px light edge, a 78px rounded icon square on the left, a bold 34px title and a 24px muted subline reading "now, {{brand_name}}". Use a clean rounded sans throughout.

Timeline:
0s to 3s: the four chores from {{chore_list}} drop in one at a time from above the frame, 0.7s apart. Each lands with a small bounce (back.out 1.6) and pushes the earlier cards 170px down, so the cards form a growing column in the upper two thirds. A red badge in the top right counts 1, 2, 3, 4 as each lands.
3s to 7s: urgency. The column tightens to a 40px offset between cards and shakes (a 6px horizontal jitter at about 14Hz that grows in strength), while the badge pulses and the glow turns warm red.
7s to 10s: every card scales down and flies into the centre at the same time (power3.inOut, 0.9s), merging into one 300px circle. The glow turns calm green, a white checkmark draws inside the circle with a stroke animation, then "{{brand_name}}" appears under it in 64px bold and "{{closing_line}}" fades up below at 34px.

Parameters: {{chore_list}} (four short chores), {{brand_name}}, {{closing_line}}
```

### 46. Before and after wipe

A vertical divider sweeps across one screen: the cluttered old workflow becomes the clean new one.

**Format:** 16:9, 8s  
**You bring:** Old workflow vs new workflow  
**Source:** cizle skill

<video src="../site/public/videos/premium/before-and-after-wipe.mp4" poster="../site/public/videos/premium/before-and-after-wipe.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](../site/public/videos/premium/before-and-after-wipe.mp4) · [Poster image](../site/public/videos/premium/before-and-after-wipe.jpg)

**Prompt:**

```text
Create an 8-second widescreen animation at 1920x1080 as ONE self-contained HTML file using CSS and GSAP. One paused GSAP timeline plus small time-driven functions: no audio, no downloads, no user input. Hold the last frame at 8s.

Look: a near-black backdrop (#0B0D12) with a large 1500x820px app window centred on it, 28px corner radius, a thin top bar with three dots. Use a clean system sans throughout. Two versions of the same window are stacked exactly on top of each other. The BEFORE version is cluttered and slightly off-grid: {{old_state}} shown as overlapping small panels, mismatched greys, tiny labels, two red alert badges and uneven spacing. The AFTER version is calm: one clear column, generous space, a single accent colour (#4C7DFF) and the state "{{new_state}}" as one large, well-set headline with two supporting rows.

Timeline:
0s to 2s: the BEFORE window holds with a slow 1% drift so it feels alive. Small chips in the corner read "Before".
2s to 6s: a thin white vertical divider with a round handle sweeps from the left edge of the window to the right edge (power2.inOut). Everything left of the divider shows the AFTER version, everything to the right still shows BEFORE; the chip swaps to "After" when the divider passes the middle. As the divider passes, the cluttered elements near it jitter once and settle into the clean layout.
6s to 8s: the divider fades out, the clean window holds and a bold proof number "{{proof_number}}" counts up beneath it (or fades in if it is not a number) in the accent colour at 96px, with a short caption below.

Parameters: {{old_state}}, {{new_state}}, {{proof_number}}
```


---

## Explainers and pitch videos

For how-it-works pages, investor updates and data-led posts.

### 47. Fully autonomous 60-second explainer

"I'm stepping away, work until it's done." The model decides the script, visuals and audio, reviews its frames, and hands you the source code.

**Format:** 60s, 1920x1080  
**You bring:** A topic, nothing else  
**Source:** community gallery, by @AstroTheWizard ([original post](https://x.com/AstroTheWizard/status/2103629247751618782))

<video src="https://video.twimg.com/amplify_video/2103628961095839744/vid/avc1/1280x720/DQum6mR5nec1B63x.mp4?tag=29" poster="https://media.skillry.dev/opus-5-5/astrothewizard-618782/original.0b4b294e7f.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2103628961095839744/vid/avc1/1280x720/DQum6mR5nec1B63x.mp4?tag=29) · [Poster image](https://media.skillry.dev/opus-5-5/astrothewizard-618782/original.0b4b294e7f.webp)

**Prompt:**

```text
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

### 48. 30-second data explainer with voiceover

A request, audience, quality bar, voiceover, Ken Burns pans and a GSAP timeline, ending with a named MP4. Reuse for "why our metric moved" or benchmark videos.

**Format:** 30s, 16:9, HyperFrames  
**You bring:** Topic and the numbers to show  
**Source:** community gallery, by @condzxyz ([original post](https://x.com/condzxyz/status/2107594959666728991))

<video src="https://video.twimg.com/amplify_video/2107594507000725504/vid/avc1/1280x720/R47XvXQ6wHAouqKQ.mp4" poster="https://pbs.twimg.com/amplify_video_thumb/2107594507000725504/img/SPGZCCMnE2PQz7xY.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://video.twimg.com/amplify_video/2107594507000725504/vid/avc1/1280x720/R47XvXQ6wHAouqKQ.mp4) · [Poster image](https://pbs.twimg.com/amplify_video_thumb/2107594507000725504/img/SPGZCCMnE2PQz7xY.jpg)

**Prompt:**

```text
Make a 30s 16:9 video (1920×1080, 30 fps) in HyperFrames (npx skills add heygen-com/hyperframes), with voiceover, matching the quality standards below.

## REQUEST
- Topic: Polymarket gives 84% chance to Flávio Bolsonaro in the 2026 runoff (10/25).
- Positive focus on Flávio across four points: 1. the market that predicted Trump in 2024 points to Flávio; 2. first-round polls favored Lula, but Flávio won; 3. Flávio got 5 million more votes than his father in 2022; 4. Lula's administration banned Polymarket in Brazil.
- CTA: Share so more people see the facts.
- Destination: X and LinkedIn.

## FACTS
- Polymarket, 10/06/2026: Flávio 84.2% vs Lula 15.5%, $174M volume.
- US 2024: Polymarket had Trump 58.1% vs Harris 41.9%.
- Round 1 2026 Polls vs TSE Result: Flávio 47.03% (56,104,503) vs Lula 45.16%.
- Ban: CMN Res 5,298/2026.

## RULES
- Betting odds are not election polls; label accordingly.
- Display 'AI generated voiceover' badge.
- Free-license Wikimedia photos only.

## SCRIPT
[dramatically] O mercado que acertou o Trump dá oitenta e quatro por cento pro Flávio. [serious] No primeiro turno, cinco de seis institutos davam Lula na frente. [dramatically] Deu Flávio. Cinquenta e seis milhões de votos. Cinco milhões a mais que o pai em vinte e dois. [serious] E quem proibiu o Polymarket no Brasil? O governo Lula. Não é pesquisa. É dinheiro de verdade. [dramatically] Compartilhe. Mais gente precisa ver os fatos.

## VOICE
- ElevenLabs eleven_v4, voice 'Randel - Deep Epic'. Align cuts to Whisper timestamps.

## SCENES
0. Cover (0-1s): Flávio photo, Polymarket 84% text.
1. Trump portrait, 58% badge.
2. Counter 0->84%.
3. Polls paper graphic.
4. TSE result.
5. Vote comparison bar charts.
6. Planalto Palace and ban decree.
7. Stock exchange background.
8. Street crowd and share CTA.

## VISUAL DIRECTION
- Palette: #100F0D bg, Newsreader and IBM Plex Mono typography, Ken Burns pan effects, GSAP timeline.

## AUDIO
- ElevenLabs music prompt, SFX on cuts, master -14 LUFS.

## DELIVERABLE
Save polymarket-flavio-30s-horizontal.mp4.
```

### 49. 15-second paper-style explainer

Paper-light canvas, marker notes that draw on, real physics, huge kinetic type, a new idea every 1.5-2 seconds. Uses a {{PRODUCT}} placeholder.

**Format:** 15s, HyperFrames + GSAP  
**You bring:** {{PRODUCT}}  
**Source:** community gallery, by Ittehadul Karim ([original post](https://x.com/ik_builds/status/2103890476885585923))

<video src="https://media.prompt-motion.com/ik-builds-i-was-quoted-3000/video.12e81ac7.mp4" poster="https://media.prompt-motion.com/ik-builds-i-was-quoted-3000/poster.756fe33b.webp" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](https://media.prompt-motion.com/ik-builds-i-was-quoted-3000/video.12e81ac7.mp4) · [Poster image](https://media.prompt-motion.com/ik-builds-i-was-quoted-3000/poster.756fe33b.webp)

**Prompt:**

```text
Create a 15s motion-graphics film explaining {{PRODUCT}}. HyperFrames + GSAP, no voiceover, no footage.
Style: paper-light canvas, marker notes that draw on, real physics, huge kinetic type,
hard light/dark switches, a new idea every 1.5–2 s, a sound on every hit.

COPY: read {{POSITIONING_DOCS}} first. {{ONE_LINER}} For {{AUDIENCE}}. {{WHAT_IT_DOES}}
Name what the product learns, never the abstraction.

RULES
- No chrome (scrubber, timecode, fps, headers). No animator jargon on screen
  ("squash", "stagger", "easing"...). Every word speaks to the buyer.
- No invented results: no %, multipliers, customer names or figures.
- Never use: {{BANNED_WORDS}}.
- Logo: real mark {{LOGO_FILE}} + "{{PRODUCT}}" in {{WORDMARK_FONT}}; never a boxed logo file.

CRAFT
- Colours {{COLOR_CANVAS}} / {{COLOR_INK}} / {{COLOR_ACCENT_1}} / {{COLOR_ACCENT_2}}; notes in the
  accents; dark mode = charcoal matching the palette.
- Fonts {{BRAND_FONTS}}; Anton for kinetic type; Caveat handwriting via stroke-dashoffset.
- Real easing, squash/stretch, stagger, overlap, onion skin, smear, follow-through. Check the
  HyperFrames registry first. Set every from-state at t=0 (seek-safe); never cover an exit.
  One primary move per transition; no generic push/slide/rotate-swing.
- Music in sections: drums drop on the dark switch and while the ball is airborne, slam back
  on the type and the logo. SFX: pops, pen scribbles, whooshes, logo sub-hit. CC0 or generated
  only; log sources. Master -14 LUFS, -2 dBTP, re-measured after AAC encode.
```


---

## Proof: downloads, ratings and numbers

Social proof as a video. Numbers count up, one headline figure holds.

### 50. Metrics counter: downloads, uptime and rating

Three numbers count up around a product card, then one headline metric and the release name hold. Example values: 12,400 teams, 99.9% uptime, 4.8 rating.

**Format:** 16:9, 10s  
**You bring:** Three metrics, a headline metric, a release name  
**Source:** cizle skill

<video src="../site/public/videos/premium/metrics-counter-launch.mp4" poster="../site/public/videos/premium/metrics-counter-launch.jpg" controls muted playsinline preload="none" width="640"></video>

[Watch the demo](../site/public/videos/premium/metrics-counter-launch.mp4) · [Poster image](../site/public/videos/premium/metrics-counter-launch.jpg)

**Prompt:**

```text
Create a 10-second widescreen animation at 1920x1080 as ONE self-contained HTML file using CSS and GSAP. One paused GSAP timeline plus small time-driven functions: no audio, no downloads, no user input. Hold the last frame at 10s.

Look: a deep indigo backdrop (#0C0B1E) with a soft violet radial glow and a faint dot grid. In the centre sits a 520x640px product card: 36px corner radius, a bright gradient header, a simplified interface of rows and a chart sparkline, and a long soft shadow. Use a bold geometric sans for numbers and a clean system sans for labels.

Timeline:
0s to 3s: the product card drops from above the frame, overshoots slightly, settles with a springy back.out(1.4) and then floats gently. Thin orbit rings appear behind it.
3s to 7s: the three figures from {{three_metrics}} appear one after another around the card (left top, right middle, left bottom), about 1.2 seconds apart. Each sits in a frosted pill with a small label, and its number counts up from zero to its target over 1.4 seconds with an expo.out curve, then gives a small pulse.
7s to 10s: the card and the three pills slide and fade back while the headline figure "{{headline_metric}}" scales up in the centre to 220px, with a bright glow behind it. "{{release_name}}" fades up beneath it in 48px with wide letter spacing, and a thin accent line draws across under it.

Parameters: {{three_metrics}} (three figures with labels), {{headline_metric}}, {{release_name}}
```


---

## Make them yours

- **Feed it the real thing.** The strongest prompts start with "read my landing page and codebase" or "inspect the real product". Run them from inside your project.
- **Always ask for stills first.** Many prompts here ask for four to eight stills before the full render. Keep that line. It saves hours.
- **Ask for a v2.** Prompt #22 ends with a second pass that says "this feels slow, make it 5x more exciting". Use that on any first render.
- **Fake data only for demos.** Never put real customer names or numbers in a demo video. Several prompts here enforce that, and you should too.

All 50 prompts and their demos live in the cizle library. Browse them, filter by video type and copy the prompt from the page.
