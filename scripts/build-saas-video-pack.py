#!/usr/bin/env python3
"""Builds collections/saas-video-prompts/: downloads the demo videos and posters, writes prompt files, README and index.html.
Run from the repo root: python3 scripts/build-saas-video-pack.py"""
import json,glob,re,os,urllib.request,concurrent.futures as cf
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))+'/'
P=R+'site/public/'
T={}
for f in glob.glob(P+'gallery-text/*.json'): T.update(json.load(open(f)))
items={i['id'][-8:]:i for i in json.load(open(P+'gallery.json'))['items']}

# (suffix, title, one-liner, format, you bring)
G={
'29636937':('Premium bookkeeping-app film (Remotion)','A "make it look expensive" brief: Apple-level product film for a finance SaaS, with hard guardrails so the model never touches production.','Remotion, 16:9','Your product name and brand'),
'01068964':('Cinematic launch film for a new release','A full GTM launch film brief written as a creative-director role prompt. Built around the arrival of a new piece of technology, not an ad.','16:9, 1920x1080','Swap the product name for yours'),
'96526285':('20-second all-code SaaS launch film','Problem headline, a Mac dock of apps, a chat composer, "zero" proof beats, then the logo. Includes a render check that scans every timing table for one-frame glitches.','20s, 16:9, one HTML file','Product name, logo, brand colours, five app names, the line a user types'),
'05919988':('70-second SaaS launch film with voiceover','Timestamped script for a lead-finding product: three signals, an offer, a CTA. Hard rule: never show the product posting or messaging on the user\'s behalf, no invented stats.','70s, 1920x1080, voiceover','Product name, logo (SVG/PNG), colours, one-line pitch, the three signals, the end offer'),
'89675085':('22-second square launch film with typed captions','Glass-UI launch trailer with real ElevenLabs voice takes, typed captions and a beat-synced drop. It asks you to pick one of four voice takes and approve 8 stills before the full render.','22s, 1440x1440','Pitch, logo, 3-6 screenshots, 40+ output images, brand colours and font, ElevenLabs key, a track'),
'11969685':('"Frame by Frame" prompt-box launch video','The product story told through one prompt box: the user types a request, a page answers it, two feature cards stack. Great for AI products and search tools.','1080x1080','Product name, logo, the prompt line, the answer page text, two feature names, a track'),
'13496100':('Apple-style launch video, zero external tools','Pure-code keynote-style launch: opening wordmark, glass UI, a stage, a wall of results. It shows you the beat map and four stills before it commits to a full render.','1440x1440, code-only','Brand name, photos, a royalty-free track'),
'12724497':('30-second SaaS launch video in Remotion','The shortest strong launch prompt in the set. It reads your landing page and codebase to pull the real copy, colours, font and logo, then checks its own frames before showing you.','30s, Remotion','Your landing page and repo'),
'04053136':('40-second black-and-white release film','Beat-by-beat structure for a model or tool release: research and cite every fact first, then eclipse, terminal, benchmark bars, pricing, end card. Swap the product, keep the structure.','40s, 1920x1080, 60fps','The product, its facts and real benchmark sources'),
'34551116':('25-second square launch trailer, loud poster style','Cobalt-and-cream poster look, a 3-step product story, launch date and domain on the end card. Defaults show the shape of a good input set.','25s, 1440x1440, 60fps','Product name, 4-word tagline, 3-step story, launch date and domain, a track, creator clips'),
'78747965':('Looping product launch template with morph transitions','"One job in, three results by morning" told as a 24-second loop where every scene morphs into the next. Works for any automation or agent product.','24s, 1440x1440 loop','Product name, the one job, three results, a night and a day photo, a song'),
'54284430':('Studio-level motion ad for your app','A strategist-plus-motion-designer prompt: it first inspects the real product surfaces, builds the ad strategy, then makes the video. Names Mimicly in the original; replace with your app.','Strategy first, then video','Your app name; access to your real product'),
'82332440':('Food-ordering app launch film in one take','A chat-to-order app story as one uninterrupted take at 130 BPM, with result cards and an outro. Maps to any "ask, get results" product.','One take, 1920x1080','The request a user types, 6-8 photos, a track, brand mark'),
'48459762':('45-50 second vertical app tour','Records each real feature running in the simulator, lets each one "break out of the phone", and keeps text clear of TikTok and Instagram UI.','45-50s, vertical','App in a simulator'),
'43428943':('App Store preview video','A short, direct brief for an App Store preview video that asks the model to research what converts, then build it with JavaScript, Playwright and FFmpeg.','App Store preview','Your app and its tone of voice'),
'20395115':('Animated welcome screen for a fintech or wallet app','Feels safe, premium and simple within three seconds. One HTML file at iPhone size you can screen-record for your onboarding video.','HTML, 390x844','App name and accent colour'),
'91665948':('Hero animation that shows the app working','"Don\'t describe the product, show it working": an AI nutrition app hero with plates being scanned. Record it for your landing page or ads.','HTML hero, 1440px','Your hero use case and sample data'),
'02246969':('15-second vertical product usage video','Strict storyboard: product, two-step demo, result with a visible hold, name card. Only your own assets, no invented sales data, and it stops if assets are missing.','15s, 1080x1920, Remotion','Product images and facts'),
'40884325':('Website URL to motion showreel','Paste your site and the model first explores the product, audience and visual identity, then builds the film. The most reused URL-to-video pattern in the library.','Showreel, 16:9','Your website URL'),
'18092204':('URL to launch video in HyperFrames, plus the v2 feedback prompt','Two prompts in one: research the site and build a HyperFrames project, then a second pass that fixes slow, boring spots. The follow-up is the real trick.','HyperFrames Studio project','Your website URL'),
'94366945':('HyperFrames launch template','The clean version of the URL-to-launch prompt with the "make it exciting, faster cuts" revision built in.','HyperFrames','Your brand and website'),
'35480263':('3D motion film of your website','Turns a site into an 8-bar 3D film rendered in Blender. A Python timeline file is the single clock for capture, 3D and sound.','1920x1080, 30fps, Blender','Site repo or live URL, a hero model or views'),
'87992769':('Research-first product showreel (Reactive Resume)','Tells the model to research the product, reuse the logo and icon assets from the app and render at 60fps with motion blur on text transitions.','Under 60s, 60fps, Remotion','Product name; your app running locally'),
'25554453':('15-second launch video from a real brand kit','Animates the real SVG logo strokes, brand colours, font and UI components. All demo data fake, only real product claims, something moves on every beat. Names FirstSales; swap it.','15s','Your logo, colours, font'),
'19145882':('Landing page to 9-scene vertical video','Breaks your landing page into nine scenes, resets the copy word for word in web fonts and redraws the logo as SVG. Great for repurposing a page into Reels or Shorts.','9 scenes, vertical, 60fps','Your landing page'),
'76951367':('3D fly-over of your landing page','A 14.5-second camera flight over your real page, with a two-part closing line. It shows stills at seven timestamps before rendering.','14.5s, 1440x1152, 60fps','Landing page link, brand name and logo, closing line'),
'02621133':('Prompt-to-website reveal','A user types a prompt, the page builds itself, the camera pulls back. The perfect clip for AI site builders and generators.','7.5s, 1920x1080','Your product, the prompt, hero photo, background photo'),
'81625845':('One prompt from your codebase to a launch video','The shortest "go all out" showreel prompt: real screenshots, logo and assets broken into components and animated, music matched to motion.','30s','Product name and URL; a repo with screenshots'),
'12733090':('Developer-tool launch film (TanStack AI)','A premium dev-tool launch film brief: fast, precise, visually surprising. It reviews its own frames for clipped text and weak transitions before delivering.','15s, 1920x1080, Remotion','Your library name and what it does'),
'14849068':('GitHub repo to product promo (Gouo Canvas)','Tells the model to clone the repo, read the landing components, and build a deterministic render(t) timeline with frame-by-frame capture and synthesised audio. Replace the repo with yours.','1920x1080, Playwright + ffmpeg','A GitHub repo URL'),
'39198912':('Turn one technical decision into a blueprint animation','Reads your recent commits, lists three decisions worth explaining, then builds a 40-second blueprint-style explainer: problem, options, trade-offs, choice. A perfect build-in-public clip.','~40s, HyperFrames','A repo with commit history'),
'22308152':('Apple Liquid Glass UI motion showcase','A role-and-inputs prompt for a frame-accurate UI motion piece. It shows a beat map table and waits for your OK before writing code.','1440x1440, code-only','UI states you want to show, a track'),
'55402193':('Code-based UI motion showreel','The open template behind many viral UI morph videos: one shape becomes a button, loader, player, slider, tabs, chart, command palette.','1440x1440, beat-synced','8-12 UI states, a track'),
'36166351':('Dribbble-style morphing UI shape loop, 120 BPM','Gotchas-heavy prompt that stops the loop from stuttering and gives each UI state its own beat. Ideal for a hero loop.','1440x1440 loop','8-12 UI components, colours, a track'),
'99942555':('Minimal high-end product promo','One accent colour, 3-5 UI moments and your own vertical clips, all mapped to the beat grid before any code.','1920x1080','Product name, 3-5 UI moments, accent colour, clips, a track'),
'66268381':('Real-UI product story in 1:1, 16:9 and 9:16','"Real UI, real data, no placeholders": a cursor clicks through 8-12 states of your product on a 120 BPM grid, exported in all three aspect ratios in parallel.','1:1, 16:9, 9:16','Product and URL, 8-12 UI states, real data, brand colours'),
'68762046':('"The one question a user asks" product loop','Square loop where a single user question and one-line answer carry the whole story, ending on your logo. Excellent for chat and AI products.','22s, 1440x1440 loop','The question, its answer, two cover images, a song, logo'),
'64414633':('Slow, polished hype teaser over one Mac desktop','One continuous camera over a macOS desktop, no hard cuts, oversized cursor, lowercase copy. Matches the product UI from your launch post.','~27s, landscape, no audio','Your product post or UI and wallpaper'),
'15582893':('Site promo that shows the actual prompt on screen','A 23-second promo for a gallery or directory: a tile wall, one entry opened, its prompt typed out. The pattern works for any marketplace.','23s, 16:9, Remotion','Your gallery URL, one featured entry, a track'),
'12339524':('Apple-keynote 2D film with morphing UI transitions','Every scene morphs into the next, with no cuts, fades or blur transitions. Typography rises through masks, bars extend, a black form expands to the next scene.','1440x1440, one take','Brand wordmark, 9-12 photos, a track'),
'62506887':('Apple-keynote launch film as one HTML file','The same keynote look as a single HTML file rendered to MP4. It shows a beat map and four stills before the full render.','1440x1440','Brand name, photos, a track'),
'51618782':('Fully autonomous 60-second explainer','"I\'m stepping away, work until it\'s done." The model decides the script, visuals and audio, reviews its frames, and hands you the source code.','60s, 1920x1080','A topic, nothing else'),
'66728991':('30-second data explainer with voiceover','A request, audience, quality bar, voiceover, Ken Burns pans and a GSAP timeline, ending with a named MP4. Reuse for "why our metric moved" or benchmark videos.','30s, 16:9, HyperFrames','Topic and the numbers to show'),
'85585923':('15-second paper-style explainer','Paper-light canvas, marker notes that draw on, real physics, huge kinetic type, a new idea every 1.5-2 seconds. Uses a {{PRODUCT}} placeholder.','15s, HyperFrames + GSAP','{{PRODUCT}}'),
}

SK={
'launch':('Launch teaser (cizle skill)','Cinematic launch announcement: tension, build, reveal, one proof beat, outro. Fewer words than any other type.','9:16, 20s','Your product URL'),
'metrics-counter-launch':('Metrics counter: downloads, uptime and rating','Three numbers count up around a product card, then one headline metric and the release name hold. Example values: 12,400 teams, 99.9% uptime, 4.8 rating.','16:9, 10s','Three metrics, a headline metric, a release name'),
'notification-cascade':('Notification cascade: chores the product removes','Stacked notification cards drop in, each naming a chore your product removes, then collapse into one calm checkmark.','9:16, 10s','The chores your product removes'),
'command-palette-demo':('Command palette demo','A keyboard shortcut opens a palette, a query is typed and the results morph into the exact screen the user wanted. Perfect for dev tools and productivity apps.','16:9, 10s','The query and the screen it opens'),
'phone-unboxing-reveal':('Phone reveal for your mobile app','A phone slides up, tilts to face the viewer and its screen lights with your home view while a one-line promise types above.','9:16, 8s','App home screen and a one-line promise'),
'before-and-after-wipe':('Before and after wipe','A vertical divider sweeps across one screen: the cluttered old workflow becomes the clean new one.','16:9, 8s','Old workflow vs new workflow'),
}

SECTIONS=[
('Launch films for your SaaS',"The one video every product needs on launch day. Use these for Product Hunt, X, LinkedIn and your landing page hero.",
 ['launch','29636937','01068964','96526285','05919988','89675085','11969685','13496100','12724497','04053136','34551116','78747965']),
('App and mobile videos',"Apps need three things: a store preview, a vertical tour, and a hero that shows the product working.",
 ['54284430','82332440','48459762','43428943','20395115','91665948','02246969','phone-unboxing-reveal']),
('URL to video',"Paste your link and let the model read your site. These prompts all start with research so the video is about your product, not a generic one.",
 ['40884325','18092204','94366945','35480263','87992769','25554453','19145882','76951367','02621133']),
('GitHub repo and developer-tool videos',"For open source and developer products: the repo, commits and code are the story.",
 ['81625845','12733090','14849068','39198912','command-palette-demo']),
('Product UI showcases and feature rollouts',"Short, looping UI motion for feature announcements, changelogs and homepage heroes.",
 ['22308152','55402193','36166351','99942555','66268381','68762046','64414633','15582893','12339524','62506887','notification-cascade','before-and-after-wipe']),
('Explainers and pitch videos',"For how-it-works pages, investor updates and data-led posts.",
 ['51618782','66728991','85585923']),
('Proof: downloads, ratings and numbers',"Social proof as a video. Numbers count up, one headline figure holds.",
 ['metrics-counter-launch']),
]
# sanity
allids=[x for s in SECTIONS for x in s[2]]
assert len(allids)==50==len(set(allids)),len(allids)
assert set(allids)==set(G)|set(SK)

def gallery_prompt(s):
    t=T[items[s]['id']].strip()
    if s in('13496100','55402193','78747965'): t=t[t.index('<inputs>'):]
    if s in('12339524','99942555'): t='<inputs> '+t
    if s=='39198912':
        a=t.index('"Turn one technical'); b=t.rindex('"'); t=t[a+1:b]
        b2=t.rfind('http://github.com')
    if s=='81625845':
        t=t.split('\n',1)[1].strip()
        t=t.replace('LaunchBuddy (http://launchbuddy.app / launchbuddy in the app store)','[YOUR PRODUCT] ([YOUR PRODUCT URL])')
    if s=='18092204': t=t.replace('http://Cosmos.so','[YOUR PRODUCT URL]')
    if s in('96526285','05919988'):
        t+='\n\n[Closing instruction: ask me for the inputs, then show me the beat map and 4 stills before you render the full film.]'
    return t
def skill_prompt(k):
    if k=='launch':
        return json.load(open(P+'skills/launch.json'))['promptText'].strip()
    t=open(P+f'skills/{k}/SKILL.md').read()
    a=t.index('## Prompt\n')+len('## Prompt\n'); b=t.index('\n## ',a)
    return t[a:b].strip()

def media(k):
    if k in SK:
        d=json.load(open(P+f'skills/{k}.json'))
        return 'site/public'+d['video'], 'site/public'+d['poster'], True
    i=items[k]; return i['video'],i['poster'],False


def fence(t):
    n=3
    while '`'*n in t: n+=1
    return '`'*n

def media(k):
    if k in SK:
        d=json.load(open(P+f'skills/{k}.json'))
        return 'site/public'+d['video'], 'site/public'+d['poster'], True
    i=items[k]; return i['video'],i['poster'],False
# ---------------------------------------------------------------- pack builder
import shutil, time, zipfile, html as H
OUT = R + 'collections/saas-video-prompts/'
for d in ('videos', 'images', 'prompts'):
    os.makedirs(OUT + d, exist_ok=True)

def slugify(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:60]

def download(url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 1000:
        return
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=120) as r, open(dest + '.part', 'wb') as f:
                shutil.copyfileobj(r, f)
            os.replace(dest + '.part', dest)
            return
        except Exception as e:
            err = e; time.sleep(2 * (attempt + 1))
    raise RuntimeError(f'download failed {url}: {err}')

def orientation(fmt):
    f = fmt.lower()
    if 'vertical' in f or '9:16' in f or '1080x1920' in f: return 'Vertical'
    if 'square' in f or '1440x1440' in f or '1080x1080' in f or '1:1' in f: return 'Square'
    if '16:9' in f or '1920x1080' in f or 'landscape' in f or '1440px' in f or '1440x1152' in f: return 'Landscape'
    return 'Flexible'

entries = []
num = 0
for title, intro, ids in SECTIONS:
    for k in ids:
        num += 1
        if k in SK:
            ttl, line, fmt, bring = SK[k]; prompt = skill_prompt(k); source = 'cizle skill'; credit = 'cizle'; post = ''
        else:
            ttl, line, fmt, bring = G[k]; prompt = gallery_prompt(k); source = 'Community gallery'
            credit = items[k].get('author') or items[k].get('handle') or ''; post = items[k].get('postUrl') or ''
        v, p, local = media(k)
        base = f'{num:02d}-{slugify(ttl)}'
        entries.append(dict(n=num, id=k, title=ttl, section=title, line=line, format=fmt, bring=bring,
                            source=source, credit=credit, post=post, orientation=orientation(fmt),
                            prompt=prompt, video_src=(R + v) if local else v, poster_src=(R + p) if local else p,
                            local=local, video='videos/' + base + '.mp4', image='images/' + base + '.jpg',
                            file='prompts/' + base + '.md'))

print('downloading', len(entries), 'videos + posters')
def fetch(e):
    for src, dest in ((e['video_src'], OUT + e['video']), (e['poster_src'], OUT + e['image'])):
        if e['local']:
            if not os.path.exists(dest): shutil.copyfile(src, dest)
        else:
            download(src, dest)
    return e['n']
with cf.ThreadPoolExecutor(6) as ex:
    for n in ex.map(fetch, entries):
        print('  ok', n, end='\r')
print()

# prompt files
for e in entries:
    f = fence(e['prompt'])
    md = f"# {e['n']}. {e['title']}\n\n{e['line']}\n\n- **Category:** {e['section']}\n- **Format:** {e['format']}\n- **You bring:** {e['bring']}\n- **Demo video:** ../{e['video']}\n- **Credit:** {e['credit'] or e['source']}{(' - ' + e['post']) if e['post'] else ''}\n\n## Prompt\n\n{f}text\n{e['prompt']}\n{f}\n"
    open(OUT + e['file'], 'w').write(md)

# data.json (no media sources)
pub = [{k: e[k] for k in ('n', 'title', 'section', 'line', 'format', 'bring', 'source', 'credit', 'post', 'orientation', 'prompt', 'video', 'image', 'file')} for e in entries]
json.dump(pub, open(OUT + 'data.json', 'w'), ensure_ascii=False, indent=1)

# README (the blog, with local media)
intro_md = open(R + 'marketing/blog-top-50-saas-video-prompts.md').read()
head_end = intro_md.index('## What is in the collection')
readme = [intro_md[:head_end].replace('50 Prompts That Make SaaS Founders Stunning Product Videos', '50 SaaS Video Prompts: The Founder Collection', 1)]
readme.append('## What is in this folder\n\n```\nindex.html     open in any browser: search, filter, watch, copy\nREADME.md      this guide (all 50 prompts inline)\ndata.json      all entries as structured data\nprompts/       one .md file per prompt\nvideos/        50 demo videos (mp4)\nimages/        50 poster images (jpg)\n```\n\n')
readme.append('## Contents\n\n' + '\n'.join(f'- **{t}** ({len(ids)})' for t, _, ids in SECTIONS) + '\n\n')
c = 0
for title, intro, ids in SECTIONS:
    readme.append(f'\n---\n\n## {title}\n\n{intro}\n\n')
    for k in ids:
        e = entries[c]; c += 1
        f = fence(e['prompt'])
        cred = f"{e['credit']}" + (f" ([original post]({e['post']}))" if e['post'] else '')
        readme.append(f"### {e['n']}. {e['title']}\n\n{e['line']}\n\n**Format:** {e['format']}  \n**You bring:** {e['bring']}  \n**Credit:** {cred or e['source']}\n\n<video src=\"{e['video']}\" poster=\"{e['image']}\" controls muted playsinline preload=\"none\" width=\"640\"></video>\n\n[Watch the demo]({e['video']}) · [Prompt file]({e['file']})\n\n**Prompt:**\n\n{f}text\n{e['prompt']}\n{f}\n\n")
readme.append('\n---\n\n## Make them yours\n\n- **Feed it the real thing.** The strongest prompts start with "read my landing page and codebase" or "inspect the real product". Run them from inside your project.\n- **Always ask for stills first.** Many prompts ask for four to eight stills before the full render. Keep that line.\n- **Ask for a v2.** Prompt #22 ends with a second pass that says "make it 5x more exciting". Use it on any first render.\n- **Fake data only for demos.** Never put real customer names or numbers in a demo video.\n\nPrompts that name a product (Taxtello, Mimicly, TanStack AI, FirstSales, Gouo Canvas, Grok) are worked examples. Swap in your own names.\n')
open(OUT + 'README.md', 'w').write(''.join(readme))

# HTML
tpl = open(R + 'scripts/saas-pack-template.html').read()
data_js = json.dumps(pub, ensure_ascii=False).replace('</', '<\\/')
open(OUT + 'index.html', 'w').write(tpl.replace('/*__DATA__*/[]', data_js))

# zip (not committed)
zp = R + 'collections/saas-video-prompts.zip'
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_STORED) as z:
    for root, _, files in os.walk(OUT):
        for fn in files:
            full = os.path.join(root, fn)
            z.write(full, os.path.join('saas-video-prompts', os.path.relpath(full, OUT)))
print('zip', zp, round(os.path.getsize(zp) / 1e6, 1), 'MB')
