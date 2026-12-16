# Changelog and Product Update Videos

**For:** Product teams, founders shipping weekly  
**Promise:** Turn every release into a short feature video, a repeatable weekly habit.  
**Prompts:** 10, each with a demo image and video  

## How to use

1. Open a prompt below (or the matching file in `prompts/`).
2. Replace the `[BRACKETS]` with your product, URL or brief.
3. Paste it into Claude Code. Compare with the demo video in `videos/`.

## What is inside

| # | Prompt | Format | Demo | Credit |
|---|---|---|---|---|
| 1 | [Apple Liquid Glass UI motion showcase](#1) | 1440x1440, code-only | 16s | @motion_conquest |
| 2 | [Code-based UI motion showreel](#2) | 1440x1440, beat-synced | 14s | zero |
| 3 | [Dribbble-style morphing UI shape loop, 120 BPM](#3) | 1440x1440 loop | 14s | @okapi_fukugyo |
| 4 | [Minimal high-end product promo](#4) | 1920x1080 | 20s | Aiky |
| 5 | [Real-UI product story in 1:1, 16:9 and 9:16](#5) | 1:1, 16:9, 9:16 | 20s | @verbove |
| 6 | ["The one question a user asks" product loop](#6) | 22s, 1440x1440 loop | 22s | @twoclipping |
| 7 | [Slow, polished hype teaser over one Mac desktop](#7) | ~27s, landscape, no audio | 27s | @jake11moran |
| 8 | [Site promo that shows the actual prompt on screen](#8) | 23s, 16:9, Remotion | 23s | Antonio Kodheli |
| 9 | [Apple-keynote 2D film with morphing UI transitions](#9) | 1440x1440, one take | 29s | nia |
| 10 | [Apple-keynote launch film as one HTML file](#10) | 1440x1440 | 27s | @thejohnnyhuy |

---

<a id="1"></a>
## 1. Apple Liquid Glass UI motion showcase

A role-and-inputs prompt for a frame-accurate UI motion piece. It shows a beat map table and waits for your OK before writing code.

**Credit:** @motion_conquest · **Format:** 1440x1440, code-only · **You bring:** UI states you want to show, a track

![Demo image](images/01-apple-liquid-glass-ui-motion-showcase.jpg)

**Demo video:** [videos/01-apple-liquid-glass-ui-motion-showcase.mp4](videos/01-apple-liquid-glass-ui-motion-showcase.mp4)

**Prompt**

````text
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
````

---

<a id="2"></a>
## 2. Code-based UI motion showreel

The open template behind many viral UI morph videos: one shape becomes a button, loader, player, slider, tabs, chart, command palette.

**Credit:** zero · **Format:** 1440x1440, beat-synced · **You bring:** 8-12 UI states, a track

![Demo image](images/02-code-based-ui-motion-showreel.jpg)

**Demo video:** [videos/02-code-based-ui-motion-showreel.mp4](videos/02-code-based-ui-motion-showreel.mp4)

**Prompt**

````text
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
````

---

<a id="3"></a>
## 3. Dribbble-style morphing UI shape loop, 120 BPM

Gotchas-heavy prompt that stops the loop from stuttering and gives each UI state its own beat. Ideal for a hero loop.

**Credit:** @okapi_fukugyo · **Format:** 1440x1440 loop · **You bring:** 8-12 UI components, colours, a track

![Demo image](images/03-dribbble-style-morphing-ui-shape-loop-120-bpm.jpg)

**Demo video:** [videos/03-dribbble-style-morphing-ui-shape-loop-120-bpm.mp4](videos/03-dribbble-style-morphing-ui-shape-loop-120-bpm.mp4)

**Prompt**

````text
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
````

---

<a id="4"></a>
## 4. Minimal high-end product promo

One accent colour, 3-5 UI moments and your own vertical clips, all mapped to the beat grid before any code.

**Credit:** Aiky · **Format:** 1920x1080 · **You bring:** Product name, 3-5 UI moments, accent colour, clips, a track

![Demo image](images/04-minimal-high-end-product-promo.jpg)

**Demo video:** [videos/04-minimal-high-end-product-promo.mp4](videos/04-minimal-high-end-product-promo.mp4)

**Prompt**

````text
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
````

---

<a id="5"></a>
## 5. Real-UI product story in 1:1, 16:9 and 9:16

"Real UI, real data, no placeholders": a cursor clicks through 8-12 states of your product on a 120 BPM grid, exported in all three aspect ratios in parallel.

**Credit:** @verbove · **Format:** 1:1, 16:9, 9:16 · **You bring:** Product and URL, 8-12 UI states, real data, brand colours

![Demo image](images/05-real-ui-product-story-in-1-1-16-9-and-9-16.jpg)

**Demo video:** [videos/05-real-ui-product-story-in-1-1-16-9-and-9-16.mp4](videos/05-real-ui-product-story-in-1-1-16-9-and-9-16.mp4)

**Prompt**

````text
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
````

---

<a id="6"></a>
## 6. "The one question a user asks" product loop

Square loop where a single user question and one-line answer carry the whole story, ending on your logo. Excellent for chat and AI products.

**Credit:** @twoclipping · **Format:** 22s, 1440x1440 loop · **You bring:** The question, its answer, two cover images, a song, logo

![Demo image](images/06-the-one-question-a-user-asks-product-loop.jpg)

**Demo video:** [videos/06-the-one-question-a-user-asks-product-loop.mp4](videos/06-the-one-question-a-user-asks-product-loop.mp4)

**Prompt**

````text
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
````

---

<a id="7"></a>
## 7. Slow, polished hype teaser over one Mac desktop

One continuous camera over a macOS desktop, no hard cuts, oversized cursor, lowercase copy. Matches the product UI from your launch post.

**Credit:** @jake11moran · **Format:** ~27s, landscape, no audio · **You bring:** Your product post or UI and wallpaper

![Demo image](images/07-slow-polished-hype-teaser-over-one-mac-desktop.jpg)

**Demo video:** [videos/07-slow-polished-hype-teaser-over-one-mac-desktop.mp4](videos/07-slow-polished-hype-teaser-over-one-mac-desktop.mp4)

**Prompt**

````text
Using HyperFrames, make a hype teaser for the product in this post - [link]. Landscape, around 27 seconds. Match the product UI, wallpaper and copy from the post's video 

Motion should feel slow and polished - one continuous camera over one Mac desktop, no hard cuts. Camera pushes, pulls and pans run like 1.5 to 3 seconds on gentle ease-in-out curves, nothing snappy - aim for half the speed you'd default to. Add motion blur on fast moves and a light film grain finish. Use an oversized macOS cursor. No audio. All on-screen copy lowercase like the post.

1. Open on a big centered line - "in the AI era, the hard part is" - entering word by word from the right with an orange colorama text wipe over it (the `colorama-wipe` registry component). Hold it about a second, then scale it down into place above a spinning list.
2. The list rotates through 30 hard things about working in the AI era - spending tokens wisely, picking the right model, managing context windows, etc - each with a real app icon. Go fast, it's not meant to be read, then land slowly on "managing your desktop". 0.2s after it lands a question mark pops on after it.
3. Pull the camera back to reveal the Mac desktop as windows pile in on top of each other, arriving from behind the camera - Claude, ChatGPT, Grok, Linear, Chrome, Spotify, Slack and Claude Code in a terminal. Build these as accurate recreations of the real apps with real icons. 
4. Push back in so the windows fly past the camera, back to text - "don't make your browser / one of them".
5. Pan up to a really tight framing of just the notch and the top of the wallpaper. A cursor comes up and hovers - the notch morphs into a pill with the name "NotchBrowser", then opens into the browser panel exactly like in the video. 
6. Click through the tabs like the video does, then click the collapse chevron so the panel retracts into the notch.
7. End on a checklist of the post's claims with rings and ticks drawing on
````

---

<a id="8"></a>
## 8. Site promo that shows the actual prompt on screen

A 23-second promo for a gallery or directory: a tile wall, one entry opened, its prompt typed out. The pattern works for any marketplace.

**Credit:** Antonio Kodheli · **Format:** 23s, 16:9, Remotion · **You bring:** Your gallery URL, one featured entry, a track

![Demo image](images/08-site-promo-that-shows-the-actual-prompt-on-scree.jpg)

**Demo video:** [videos/08-site-promo-that-shows-the-actual-prompt-on-scree.mp4](videos/08-site-promo-that-shows-the-actual-prompt-on-scree.mp4)

**Prompt**

````text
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
````

---

<a id="9"></a>
## 9. Apple-keynote 2D film with morphing UI transitions

Every scene morphs into the next, with no cuts, fades or blur transitions. Typography rises through masks, bars extend, a black form expands to the next scene.

**Credit:** nia · **Format:** 1440x1440, one take · **You bring:** Brand wordmark, 9-12 photos, a track

![Demo image](images/09-apple-keynote-2d-film-with-morphing-ui-transitio.jpg)

**Demo video:** [videos/09-apple-keynote-2d-film-with-morphing-ui-transitio.mp4](videos/09-apple-keynote-2d-film-with-morphing-ui-transitio.mp4)

**Prompt**

````text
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
````

---

<a id="10"></a>
## 10. Apple-keynote launch film as one HTML file

The same keynote look as a single HTML file rendered to MP4. It shows a beat map and four stills before the full render.

**Credit:** @thejohnnyhuy · **Format:** 1440x1440 · **You bring:** Brand name, photos, a track

![Demo image](images/10-apple-keynote-launch-film-as-one-html-file.jpg)

**Demo video:** [videos/10-apple-keynote-launch-film-as-one-html-file.mp4](videos/10-apple-keynote-launch-film-as-one-html-file.mp4)

**Prompt**

````text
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
````
