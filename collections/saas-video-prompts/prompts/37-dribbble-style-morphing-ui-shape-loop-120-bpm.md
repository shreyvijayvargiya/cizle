# 37. Dribbble-style morphing UI shape loop, 120 BPM

Gotchas-heavy prompt that stops the loop from stuttering and gives each UI state its own beat. Ideal for a hero loop.

- **Category:** Product UI showcases and feature rollouts
- **Format:** 1440x1440 loop
- **You bring:** 8-12 UI components, colours, a track
- **Demo video:** ../videos/37-dribbble-style-morphing-ui-shape-loop-120-bpm.mp4
- **Credit:** @okapi_fukugyo - https://x.com/okapi_fukugyo/status/2103586082336166351

## Prompt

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
