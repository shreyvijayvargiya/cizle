# Gumroad listing: Cizle Motion Studio Kit v1

## Your notes (do not paste)
- Paste everything below the line into the Gumroad description. Gumroad's editor takes headings and bullets well.
- Cover: `images/gumroad-cover-1280x720.png`. Thumbnail: `images/thumb-1x1.png`. File: `cizle-motion-studio-kit-v1.zip`.
- Add `starter-kit/out/demo-cizle.mp4` as a second cover, so people see a real render.
- URL slug: `cizle-motion-studio-kit`. Versions: Solo $29, Team $79 (my proposals, set your own).
- Summary field: "Make product videos as code with Claude Code: 30 prompts, 4 agents, one timing file, MP4 export and QA checks."
- Choose a refund window and add it to the FAQ.

---

# Make product videos as code, with Claude Code

You have a product to show. A video editor means hours of keyframes, and a one-line AI prompt gives you something different every time. This kit sits in between: Claude Code writes the video as code, you approve the plan, and your machine renders the MP4.

Change one number and render again. Swap the colours and logo and the same video is on your brand. Switch from 16:9 to 9:16 without starting over.

**[Get the Cizle Motion Studio Kit](https://shreyvijayvargiya.gumroad.com/l/cizle-motion-studio-kit)**

## Who it is for
- **Founders and indie hackers** who need a launch video for Product Hunt, X or LinkedIn.
- **SaaS and devtool teams** who ship often and want a release video each time.
- **Freelancers and agencies** who make videos for clients and want a repeatable process.
- **Video editors** who want to try motion made in code with Claude Code.

It is **not** for you if you want a drag-and-drop editor, a one-click video generator, or ready-made footage.

## How a video gets made
1. **Fill in your facts.** Product name, tagline, colours, logo and link go in `ref/brand.json`.
2. **Pick a prompt.** Choose one of the 30 and give it to the director agent.
3. **Approve the plan.** You see the scenes, timings and on-screen text before any code is written.
4. **Build.** The animator agent writes the scenes. Look at any second with `?t=4.5`.
5. **Add sound.** Place cues, and add your own voice or music if you like.
6. **Export.** One command renders the MP4.
7. **Check.** The QA script prints pass or fail, then you watch it once.

## Everything inside

### 30 motion prompts, in four folders
All use the same variables: product name, tagline, brand colour, call to action, logo path and aspect ratio. Some add their own, such as the metrics to count up.

**Product launch demos (11)**
Launch teaser, Product showcase, Feature highlights, What's new, Quickstart, How it works, Use-case spotlight, Integrations, Roadmap teaser, Phone unboxing reveal, and a developer tool launch brief.

**Kinetic typography (7)**
Pitch teaser, Tips listicle, Myth busting, Glossary, FAQ, Founder story, Customer proof.

**Three.js hero loops (4)**
Glass orbit, Particle field, Floating UI slabs, Wire terrain. Each asks for a seamless 8 second loop.

**UI micro-interactions (8)**
Command palette demo, Notification cascade, Before and after wipe, Metrics counter, Comparison, Pricing explained, Problem and solution, Code walkthrough.

### A Claude Code setup
- A short `CLAUDE.md` that keeps **facts** (yours) apart from **choices** (proposed, then approved by you).
- **Director** plans the video and writes the timing file.
- **Animator** builds the scenes.
- **Reviewer** checks the render and reports problems with their times.
- **Sound editor** places cues, voice and music.

### One clock: timing.json
Every time in the video lives in one file: frame rate, length, aspect ratio, scenes and sound cues. The template draws any second on demand, so the same second gives the same frame on your machine.

### A working template and exporter
- A scene template in 16:9, 9:16 and 1:1, up to 60 fps.
- An MP4 exporter using headless Chrome and ffmpeg. No npm install.
- Single-frame preview, to check a layout without a full render.
- A 15 second demo you can render right away.

### Sound and voice
- Six synthesised cues: whoosh, tick, pop, rise, impact, chime.
- A hook for your own text-to-speech command.

### Checks and extras
- `doctor.sh` checks your machine before you start.
- `qa-check.py` checks size, frame rate, length, codec, audio, a lit and moving first frame, black or frozen stretches, and random or clock calls in your code.
- Five tone guides: app store, cinematic, deadpan, playful, polished.
- Optional OpenRouter client, with a different model per role.
- README, licence and changelog.

## What you need
- Claude Code (your own account)
- Node 22 or newer, Python 3, ffmpeg
- Google Chrome or Chromium
- macOS. Linux should work with Chromium but has not been tested. On Windows use WSL, also untested.

## What is not included
- No music, voices or stock footage.
- No Three.js library: the Three.js prompts ask Claude to add it to your project.
- No finished video files for the 30 prompts. They are starting points.
- No Claude, OpenRouter or voice subscription.

## Licence
- **Yes:** use it for personal and commercial work, deliver rendered MP4s to clients, and change the code.
- **No:** resell, share or publish the raw kit, or put it in another pack or course.
- **Solo** covers one person. **Team** covers up to five people in one company.

## Questions

**Do I need to know how to code?**
You need to be able to run a few commands in a terminal. Claude Code writes the scene code, but it helps to be comfortable opening a file and changing a value.

**How long does a render take?**
The 15 second 1080p 60 fps demo takes about a minute on the Mac it was built on. Your machine and your scenes change that.

**Will I get the same video as someone else using the same prompt?**
No. The model's output varies. Once your scene code exists, though, it renders the same frames every time.

**Can it use my screenshots?**
Yes. Put them in your project and tell the agent to use them.

**Can I make vertical videos?**
Yes: 9:16 for Reels, Shorts and TikTok, 1:1 for feeds, 16:9 for YouTube and landing pages. Check each layout before you post.

**Is it a subscription?**
No. One payment for version 1. Any costs from Claude, models or voices are separate.

---

**[Get the Cizle Motion Studio Kit](https://shreyvijayvargiya.gumroad.com/l/cizle-motion-studio-kit)**
