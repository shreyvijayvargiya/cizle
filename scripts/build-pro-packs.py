#!/usr/bin/env python3
"""Build the sellable Pro pack folders, zips and the site's web assets from selection.json.

Run scripts/build-pro-categories.py first (it writes content/cizle-pro-purchase/selection.json).

For each category <slug> this writes:
  content/cizle-pro-purchase/<slug>/        README.md, data.json, prompts/NN-*.md, images/, videos/  (the Gumroad folder)
  content/cizle-pro-purchase/_zips/<slug>.zip                                                       (the same folder, zipped)
  site/public/pro/<slug>/images, videos     small web copies (640px wide) for the /pro pages
  site/public/pro/manifest.json             what the pages read; full prompt text is NOT in it, except the free samples
  site/dev-private/pro/<slug>.json          full prompt text, served only by the Vite dev server (see vite.config.ts)
"""
import json, os, re, shutil, subprocess, sys, urllib.request, zipfile
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "content", "cizle-pro-purchase")
SITE = os.path.join(ROOT, "site")
WEB = os.path.join(SITE, "public", "pro")
PRIV = os.path.join(SITE, "dev-private", "pro")
ZIPS = os.path.join(OUT, "_zips")
PRICE_PACK, PRICE_BUNDLE = 29, 99
UA = {"User-Agent": "Mozilla/5.0 (cizle pack builder)"}

cats = json.load(open(os.path.join(OUT, "selection.json")))


def slugify(t):
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")[:48] or "prompt"


def resolve(ref, dest):
    """Copy a repo-relative file or download a URL to dest. Skips work already done."""
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if ref.startswith("http"):
        for attempt in range(3):
            try:
                req = urllib.request.Request(ref, headers=UA)
                with urllib.request.urlopen(req, timeout=120) as r, open(dest + ".part", "wb") as f:
                    shutil.copyfileobj(r, f)
                os.replace(dest + ".part", dest)
                return
            except Exception as e:  # noqa: BLE001
                err = e
        raise RuntimeError(f"download failed {ref}: {err}")
    src = os.path.normpath(os.path.join(ROOT, ref.replace("../../../", "")))
    shutil.copyfile(src, dest)


def ff(*args):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *args], check=True)


def to_jpg(src, dest, width=None):
    vf = ["-vf", f"scale='min({width},iw)':-2"] if width else []
    ff("-i", src, *vf, "-frames:v", "1", "-q:v", "3", dest)


def web_video(src, dest):
    if os.path.exists(dest):
        return
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    ff("-i", src, "-vf", "scale='min(640,iw)':-2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "29", "-pix_fmt", "yuv420p",
       "-c:a", "aac", "-b:a", "64k", "-movflags", "+faststart", dest)


def probe(path):
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                             capture_output=True, text=True).stdout.strip()
        return round(float(out))
    except Exception:  # noqa: BLE001
        return 0


def build_item(slug, n, it):
    base = f"{n:02d}-{slugify(it['title'])}"
    d = os.path.join(OUT, slug)
    vid, img = os.path.join(d, "videos", base + ".mp4"), os.path.join(d, "images", base + ".jpg")
    resolve(it["video"], vid)
    if not (os.path.exists(img) and os.path.getsize(img) > 0):
        raw = os.path.join(d, "images", base + ".raw")
        try:
            resolve(it["image"], raw)
            to_jpg(raw, img)
        except Exception:  # noqa: BLE001
            ff("-ss", "1", "-i", vid, "-frames:v", "1", "-q:v", "3", img)  # fall back to a frame of the video
        finally:
            if os.path.exists(raw):
                os.remove(raw)
    wimg, wvid = os.path.join(WEB, slug, "images", base + ".jpg"), os.path.join(WEB, slug, "videos", base + ".mp4")
    os.makedirs(os.path.dirname(wimg), exist_ok=True)
    if not os.path.exists(wimg):
        to_jpg(img, wimg, 640)
    web_video(vid, wvid)
    return base, probe(vid)


manifest = {"price": PRICE_PACK, "bundle": PRICE_BUNDLE, "packs": []}
os.makedirs(ZIPS, exist_ok=True)
os.makedirs(PRIV, exist_ok=True)

for c in cats:
    slug, items = c["slug"], c["items"]
    d = os.path.join(OUT, slug)
    for sub in ("prompts",):
        shutil.rmtree(os.path.join(d, sub), ignore_errors=True)
    os.makedirs(os.path.join(d, "prompts"), exist_ok=True)
    print(f"== {slug}: {len(items)} prompts", flush=True)
    with ThreadPoolExecutor(4) as ex:
        built = list(ex.map(lambda a: build_item(slug, a[0], a[1]), enumerate(items, 1)))

    # free samples: cizle originals first, otherwise the first prompts
    order = sorted(range(len(items)), key=lambda k: (not items[k]["rights"].startswith("Original"), k))
    samples = set(order[:2])
    pub, priv, rows, md = [], {}, [], []
    for k, (it, (base, dur)) in enumerate(zip(items, built)):
        n = k + 1
        pid = f"{n:02d}"
        meta = {"n": n, "id": pid, "title": it["title"], "line": it.get("line", ""), "format": it.get("format", ""), "bring": it.get("bring", ""),
                "credit": it["credit"], "rights": "original" if it["rights"].startswith("Original") else "community", "post": it.get("post", ""),
                "image": f"/pro/{slug}/images/{base}.jpg", "video": f"/pro/{slug}/videos/{base}.mp4", "seconds": dur, "chars": len(it["prompt"]),
                "sample": k in samples}
        if k in samples:
            meta["text"] = it["prompt"]
        pub.append(meta)
        priv[pid] = it["prompt"]
        open(os.path.join(d, "prompts", base + ".md"), "w").write(
            f"# {n}. {it['title']}\n\n{it.get('line','')}\n\n- Credit: {it['credit']}\n- Format: {it.get('format') or 'any'}\n- You bring: {it.get('bring') or 'your brief'}\n"
            f"- Demo video: ../videos/{base}.mp4\n\n## Prompt\n\n````text\n{it['prompt'].strip()}\n````\n")
        rows.append(f"| {n} | [{it['title']}](#{n}) | {it.get('format') or '-'} | {dur}s | {it['credit']} |")
        md += ["", "---", "", f'<a id="{n}"></a>', f"## {n}. {it['title']}", ""]
        if it.get("line"):
            md += [it["line"], ""]
        md += [f"**Credit:** {it['credit']}" + (f" · **Format:** {it['format']}" if it.get("format") else "") + (f" · **You bring:** {it['bring']}" if it.get("bring") else ""), "",
               f"![Demo image](images/{base}.jpg)", "", f"**Demo video:** [videos/{base}.mp4](videos/{base}.mp4)", "", "**Prompt**", "",
               "````text", it["prompt"].strip(), "````"]

    head = [f"# {c['name']}", "", f"**For:** {c['icp']}  ", f"**Promise:** {c['pitch']}  ", f"**Prompts:** {len(items)}, each with a demo image and video  ", "",
            "## How to use", "", "1. Open a prompt below (or the matching file in `prompts/`).", "2. Replace the `[BRACKETS]` with your product, URL or brief.",
            "3. Paste it into Claude Code. Compare with the demo video in `videos/`.", "", "## What is inside", "",
            "| # | Prompt | Format | Demo | Credit |", "|---|---|---|---|---|", *rows]
    open(os.path.join(d, "README.md"), "w").write("\n".join(head + md) + "\n")
    open(os.path.join(d, "CREDITS.md"), "w").write(
        "# Credits and use\n\nPrompts credited to `cizle` are original to cizle. Prompts credited to a creator were written by that creator and are "
        "listed with attribution. Demo videos belong to their authors. Use the prompts for your own products and client work; do not resell this "
        "pack or the prompts as a collection.\n\n" + "\n".join(f"- {n}. {it['title']}: {it['credit']}" for n, it in enumerate(items, 1)) + "\n")
    # drop media left over from prompts that are no longer in the pack (images and videos share a base name)
    live = {os.path.splitext(os.path.basename(m["image"]))[0] for m in pub}
    for root in (d, os.path.join(WEB, slug)):
        for sub in ("images", "videos"):
            folder = os.path.join(root, sub)
            for f in os.listdir(folder) if os.path.isdir(folder) else []:
                if os.path.splitext(f)[0] not in live:
                    os.remove(os.path.join(folder, f))
    json.dump(pub, open(os.path.join(d, "data.json"), "w"), indent=1, ensure_ascii=False)
    json.dump(priv, open(os.path.join(PRIV, slug + ".json"), "w"), ensure_ascii=False)

    zp = os.path.join(ZIPS, slug + ".zip")
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_STORED) as z:
        for root, _, files in os.walk(d):
            for f in files:
                if f.endswith(".part") or f == "selection.json":
                    continue
                full = os.path.join(root, f)
                z.write(full, os.path.join(slug, os.path.relpath(full, d)))
    print(f"   zip {os.path.getsize(zp)//1_000_000} MB", flush=True)

    manifest["packs"].append({"slug": slug, "name": c["name"], "icp": c["icp"], "pitch": c["pitch"], "count": len(items),
                              "originals": sum(1 for m in pub if m["rights"] == "original"), "zipMB": round(os.path.getsize(zp) / 1e6),
                              "cover": pub[0]["image"], "prompts": pub})

# the old per-category review markdown is replaced by the pack README; rebuild the folder index
idx = ["# Cizle Pro packs", "", "Each folder is a sellable pack: README, prompts, images, videos, credits. Zips are in `_zips/` (not committed).", "",
       "| Pack | For | Prompts |", "|---|---|---|"] + [f"| [{p['name']}]({p['slug']}/README.md) | {p['icp']} | {p['count']} |" for p in manifest["packs"]]
open(os.path.join(OUT, "README.md"), "w").write("\n".join(idx) + "\n")
os.makedirs(WEB, exist_ok=True)
json.dump(manifest, open(os.path.join(WEB, "manifest.json"), "w"), ensure_ascii=False)
print("done", sum(p["count"] for p in manifest["packs"]), "prompts")
