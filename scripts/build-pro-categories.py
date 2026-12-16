#!/usr/bin/env python3
"""Build content/cizle-pro-purchase/<category>/README.md from the existing library.

Sources (nothing is regenerated):
  - collections/saas-video-prompts/   the 50-prompt SaaS pack, local mp4 + jpg
  - prompts/types, prompts/motion     cizle's own prompts (rights: ours)
  - site/public/gallery.json (+ gallery-text/)  community prompts (rights: creator)

Run: python3 scripts/build-pro-categories.py
"""
import glob, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "content", "cizle-pro-purchase")
PACK = os.path.join(ROOT, "collections", "saas-video-prompts")
REL_PACK = "../../../collections/saas-video-prompts"  # from <OUT>/<slug>/README.md

pack = json.load(open(os.path.join(PACK, "data.json")))
gallery = json.load(open(os.path.join(ROOT, "site/public/gallery.json")))["items"]
text = {}
for f in glob.glob(os.path.join(ROOT, "site/public/gallery-text/*.json")):
    text.update(json.load(open(f)))


def strip_fm(s):
    return re.sub(r"\A---\n.*?\n---\n", "", s, flags=re.S).strip()


# Local demo media for cizle's own prompts: key -> (poster, video), repo-relative.
P = "data/premium"
L = "marketing/learn"
MEDIA = {
    "command-palette-demo": (f"{P}/p003-command-palette-demo/poster.jpg", f"{P}/p003-command-palette-demo/video.mp4"),
    "before-and-after-wipe": (f"{P}/p004-before-and-after-wipe/poster.jpg", f"{P}/p004-before-and-after-wipe/video.mp4"),
    "notification-cascade": (f"{P}/p002-notification-cascade/poster.jpg", f"{P}/p002-notification-cascade/video.mp4"),
    "metrics-counter-launch": (f"{P}/p005-metrics-counter-launch/poster.jpg", f"{P}/p005-metrics-counter-launch/video.mp4"),
    "phone-unboxing-reveal": (f"{P}/p001-phone-unboxing-reveal/poster.jpg", f"{P}/p001-phone-unboxing-reveal/video.mp4"),
    "faq": (f"{L}/faq-20s/poster.jpg", f"{L}/faq-20s/video.mp4"),
    "pricing-explained": (f"{L}/pricing-15s/poster.jpg", f"{L}/pricing-15s/video.mp4"),
    "features": (f"{L}/features-search/poster.jpg", f"{L}/features-search/video.mp4"),
    "launch": ("site/public/videos/cizle-launch-poster.jpg", "site/public/videos/cizle-launch.mp4"),
}


def read_original(path, title, line):
    key = os.path.splitext(os.path.basename(path))[0]
    img = vid = None
    if key in MEDIA and all(os.path.exists(os.path.join(ROOT, m)) for m in MEDIA[key]):
        img, vid = (f"../../../{m}" for m in MEDIA[key])
    return {"title": title, "line": line, "prompt": strip_fm(open(path).read()),
            "rights": "Original (cizle)", "credit": "cizle", "image": img, "video": vid}


def from_pack(it):
    ours = it["credit"] == "cizle"
    return {
        "title": it["title"], "line": it["line"], "format": it["format"], "bring": it["bring"],
        "prompt": it["prompt"], "credit": it["credit"],
        "rights": "Original (cizle)" if ours else "Community, credit to creator",
        "image": f"{REL_PACK}/{it['image']}", "video": f"{REL_PACK}/{it['video']}",
        "post": it.get("post", ""),
    }


def from_gallery(it):
    return {
        "title": it["title"], "line": "", "format": "", "bring": "", "prompt": text[it["id"]],
        "credit": it["author"], "rights": "Community, credit to creator",
        "image": it.get("poster"), "video": it.get("video"), "post": it.get("postUrl", ""),
    }


NOISE = ["game", "vlog", "dragon", "vampire", "fashion", "perfume", "edp", "cruise", "football", "arcade", "anime",
         "reklam", "baile", "construcci", "encuentro", "carplay", "ray-ban", "luxury", "nobel", "face", "person:", "motel"]


def pick(keywords, used, n, exclude=NOISE):
    out = []
    rx = re.compile("|".join(keywords), re.I)
    for it in gallery:
        if it["id"] in used or it["id"] not in text or not it.get("hasVideo"):
            continue
        hay = it["title"]
        if rx.search(hay) and not any(re.search(e, hay, re.I) for e in exclude) and len(text[it["id"]]) > 250:
            out.append(it)
    # richer prompts first
    out.sort(key=lambda i: -len(text[i["id"]]))
    chosen = out[:n]
    used.update(i["id"] for i in chosen)
    return [from_gallery(i) for i in chosen]


def sections(*names):
    return [from_pack(i) for i in pack if i["section"] in names]


used = set()
types = lambda *names: [read_original(f"{ROOT}/prompts/types/{n}.md", n.replace("-", " ").title(),
                                      "cizle video type: structure, motion and rules") for n in names]
motion = lambda *names: [read_original(f"{ROOT}/prompts/motion/{n}.md", n.replace("-", " ").title(),
                                       "cizle motion recipe") for n in names]

CATS = [
    dict(slug="saas-launch-kit", name="SaaS Launch Video Kit", icp="SaaS founders, indie hackers, devtool makers",
         pitch="Ship a launch video for Product Hunt, X and LinkedIn from just your product URL.",
         items=sections("Launch films for your SaaS", "URL to video", "GitHub repo and developer-tool videos",
                        "Proof: downloads, ratings and numbers")
         + types("launch", "pitch-teaser", "founder-story")),
    dict(slug="changelog-product-updates", name="Changelog and Product Update Videos", icp="Product teams, founders shipping weekly",
         pitch="Turn every release into a short feature video, a repeatable weekly habit.",
         items=sections("Product UI showcases and feature rollouts") + types("whats-new", "features", "roadmap", "showcase")
         + motion("notification-cascade", "command-palette-demo")),
    dict(slug="mobile-app-videos", name="Mobile App Preview and Promo Videos", icp="Mobile app makers, App Store and Play Store teams",
         pitch="App Store previews, vertical app tours and phone reveals.",
         items=sections("App and mobile videos") + motion("phone-unboxing-reveal")
         + pick(["app store", "iphone", "ios app", "mobile app", "phone mockup", "android"], used, 8)),
    dict(slug="ad-variants", name="Video Ad Variants Pack", icp="Ad creators, performance marketers, agencies",
         pitch="Hook-first ad formats for Meta, TikTok and Google, with rules that keep ads true and platform-safe.",
         items=[read_original(f"{ROOT}/prompts/ads-laws.md", "Ads laws (apply to every ad prompt)", "Hook in 2 seconds, one idea, sound off, true claims")]
         + types("problem-solution", "customer-proof", "myth-busting")
         + pick([r"\bads?\b", "ugc", "commercial", "promo", "advert"], used, 12)),
    dict(slug="motion-toolkit-editors", name="Motion Graphics Toolkit", icp="Video editors and motion designers",
         pitch="Kinetic type, logo reveals, transitions and showreels, as reusable prompts.",
         items=motion("before-and-after-wipe", "metrics-counter-launch", "command-palette-demo", "notification-cascade")
         + pick(["kinetic", "typograph", "logo reveal", "transition", "showreel", "lower third", "motion graphics"], used, 14)),
    dict(slug="client-deliverables-freelancers", name="Client Deliverables Pack", icp="Freelancers, studios and agencies billing for video",
         pitch="Explainers, product walkthroughs and brand videos you can deliver and invoice.",
         items=sections("Explainers and pitch videos") + types("faq", "pricing-explained", "how-it-works", "quickstart", "use-case-spotlight", "integrations", "tips-listicle")
         + pick(["explainer", "walkthrough", "brand", "agency", "business", "tutorial"], used, 12)),
]


SEEN = set()
BLOCK = ["vampire", "louis", "cola", "cycling", "motorcycle", "skateboard", "telekinetic", "kanji", "kellogg", "iphone 16", "real-life filmed",
         "person:", "police", "floor plan", "blender-based", "enzyme", "npr-style", "polymarket", "history of", "brush-painted", "nobel",
         "spotify", "alpine", "anime", "dragon", "mathematical proof", "tarz", "musical", "ray-ban", "house walkthrough", "luxury", "cat-door",
         "podcast cut", "foldable", "carplay", "brand film template", "hot sauce", "mirroring"]
TITLES = {  # clean up titles that are really the first line of the prompt
    "create a studio level motion design ad": "Studio-level motion ad for your app",
    "create a finished 30-second realistic social-first ugc": "30-second social-first UGC ad",
    "create a 15-second ultra-realistic cinematic influencer ugc": "15-second influencer UGC ad",
    "create a 30-second, 1080p ultra-realistic cinematic commercial": "30-second cinematic product commercial",
    "build a 30-second looping motion design showreel": "30-second looping motion showreel",
    "create a complete, polished spotify": "Polished brand motion graphics video",
    "create a 20.00-second kinetic typography film": "20-second kinetic typography film",
    "create a 20.00-second kinetic spoken-word": "20-second kinetic spoken-word film",
    "i want you to make a 60-second, fully animated explainer": "60-second fully animated explainer",
    "you design and build motion videos": "Code-built motion video system",
    "one single continuous 20-second shot": "20-second continuous-shot product film",
    "# oblt e-bike header": "Cinematic product hero header",
    "core concept: create a spectacular": "Ultra-photorealistic product reveal",
    "duration: 30 seconds aspect ratio": "30-second product film from your video",
}


EXACT = {"faq": "FAQ video: three questions in 20 seconds", "pricing explained": "Pricing in 15 seconds",
         "features": "Feature walkthrough: find it with search", "launch": "Product Hunt launch teaser (type guide)",
         "notification cascade": None, "phone unboxing reveal": None}


def clean_title(t):
    low = t.lower()
    if low in EXACT:
        return EXACT[low]
    for k, v in TITLES.items():
        if low.startswith(k):
            return v
    return t.rstrip("…").strip()


def keep(i):
    low = (i["title"] or "").lower()
    # cizle's own generated prompts are not sold: only prompts by other creators, each with a demo image and video
    return bool(i["title"]) and bool(i["image"] and i["video"]) and not i["rights"].startswith("Original") and "laws" not in low and not any(b in low for b in BLOCK)


def dedupe(items):
    out = []
    for i in items:
        k = re.sub(r"[^a-z0-9]", "", i["title"].lower())
        if k in SEEN:
            continue
        SEEN.add(k)
        out.append(i)
    return out


def render(c):
    items = c["items"]
    ours = sum(1 for i in items if i["rights"].startswith("Original"))
    L = [f"# {c['name']}", "", f"**For:** {c['icp']}  ", f"**Promise:** {c['pitch']}  ",
         f"**Prompts:** {len(items)} ({ours} original to cizle, {len(items)-ours} community, credited)", "",
         "> Rights column: *Original (cizle)* prompts can be sold. *Community* prompts belong to their creators "
         "and must be replaced or licensed before this pack goes on sale.", "",
         "| # | Prompt | Format | Rights |", "|---|---|---|---|"]
    for n, i in enumerate(items, 1):
        L.append(f"| {n} | [{i['title']}](#{n}) | {i.get('format') or '-'} | {i['rights']} |")
    for n, i in enumerate(items, 1):
        L += ["", "---", "", f'<a id="{n}"></a>', f"## {n}. {i['title']}", ""]
        if i["line"]:
            L += [i["line"], ""]
        meta = [f"**Rights:** {i['rights']}", f"**Credit:** {i['credit']}"]
        if i.get("format"): meta.append(f"**Format:** {i['format']}")
        if i.get("bring"): meta.append(f"**You bring:** {i['bring']}")
        L += ["  \n".join(meta), ""]
        if i["image"]:
            L += [f"![Demo image: {i['title']}]({i['image']})", ""]
        if i["video"]:
            L += [f"**Demo video:** [{i['title']}]({i['video']})", ""]
        if not i["video"]:
            L += ["**Demo:** _not rendered yet_" if "laws" not in i["title"].lower() else "**Demo:** _rules document, no video_", ""]
        if i.get("post"):
            L += [f"Original post: {i['post']}", ""]
        fence = "````" if "```" in i["prompt"] else "```"
        L += ["**Prompt**", "", f"{fence}text", i["prompt"].strip(), fence]
    return "\n".join(L) + "\n"


os.makedirs(OUT, exist_ok=True)
idx = ["# Cizle Pro: purchase packs (draft)", "",
       "Per-category prompt packs built from the existing library. Demo media for the SaaS pack is referenced "
       "from `collections/saas-video-prompts/`; community items link to the creator's hosted poster and video.", "",
       "| Pack | For | Prompts | Original to cizle |", "|---|---|---|---|"]
for c in CATS:
    c["items"] = [i for i in (dict(i, title=clean_title(i["title"])) for i in dedupe(c["items"])) if keep(i)]
    d = os.path.join(OUT, c["slug"])
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "README.md"), "w").write(render(c))
    ours = sum(1 for i in c["items"] if i["rights"].startswith("Original"))
    idx.append(f"| [{c['name']}]({c['slug']}/README.md) | {c['icp']} | {len(c['items'])} | {ours} |")
    print(c["slug"], len(c["items"]), ours)
open(os.path.join(OUT, "README.md"), "w").write("\n".join(idx) + "\n")
json.dump([{k: c[k] for k in ("slug", "name", "icp", "pitch")} | {"items": c["items"]} for c in CATS],
          open(os.path.join(OUT, "selection.json"), "w"), indent=1, ensure_ascii=False)
