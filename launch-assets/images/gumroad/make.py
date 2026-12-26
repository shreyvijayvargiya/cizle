#!/usr/bin/env python3
"""Draws the Gumroad covers (1280x720) and thumbnails (1200x1200): python3 make.py"""
import os, subprocess
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
BASE = """<!doctype html><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:%dpx;height:%dpx;overflow:hidden;font-family:Helvetica,Arial,sans-serif}
.a{position:absolute;white-space:nowrap}
.imp{font-family:Impact,'Arial Black',sans-serif;font-weight:400;text-transform:uppercase}
.blk{font-family:'Arial Black',Helvetica,sans-serif;font-weight:900}
.mono{font-family:Menlo,monospace}
%s</style><body>%s</body>"""

def abs_(style, text="", cls=""):
    return f'<div class="a {cls}" style="{style}">{text}</div>'

# ---------- 1. acid poster
def poster(w, h):
    s = w == h
    tape = "★ ★ ★ 30 PROMPTS ★ 4 AGENTS ★ ONE CLOCK ★ MP4 EXPORT ★ QA CHECKS ★ " * 3
    b = abs_("inset:0;background:#d6ff00")
    b += abs_(f"left:52px;top:{60 if s else 36}px;font-size:30px;color:#000", "CIZLE MOTION STUDIO KIT v1", "blk")
    b += abs_(f"left:44px;top:{130 if s else 82}px;font-size:{300 if s else 174}px;line-height:.9;color:#000", "VIDEO<br>AS<br><span style='color:#ff2bd1;-webkit-text-stroke:5px #000'>CODE.</span>", "imp")
    if not s:
        b += abs_("right:-40px;top:90px;width:390px;height:390px;border-radius:50%;background:#000;color:#d6ff00;display:flex;align-items:center;justify-content:center;text-align:center;font-size:56px;line-height:1;transform:rotate(8deg)", "NO<br>KEY&shy;FRAMES<br>BY HAND", "imp")
    b += abs_(f"left:-60px;bottom:{70 if s else 8}px;width:{w+160}px;background:#000;color:#fff;font-size:34px;padding:16px 0;transform:rotate(-3deg)", tape, "blk")
    return b

# ---------- 2. editor timeline
def timeline(w, h):
    s = w == h
    b = abs_("inset:0;background:#0b0b12")
    b += abs_(f"left:52px;top:{90 if s else 52}px;font-size:{120 if s else 92}px;line-height:1;color:#fff;letter-spacing:-3px", "Your timeline<br>is now a <span style='color:#00f0ff'>file.</span>", "blk")
    top = 520 if s else 318
    code = '{ "fps": <b>60</b>, "duration": <b>15</b>,<br>&nbsp;&nbsp;"aspect": <b>"9:16"</b> }'
    b += abs_(f"left:56px;top:{top}px;font-size:{38 if s else 28}px;line-height:1.5;color:#9a9ab5", f"<style>b{{color:#ffd400}}</style>timing.json<br>{code}", "mono")
    y0 = top + (260 if s else 188)
    cols = ["#ff2b6d", "#ffd400", "#00f0ff", "#9d5cff", "#38ff88"]
    for r, (name, clips) in enumerate([("SCENES", [(0,19),(20,19),(40,19),(60,19),(80,20)]), ("TYPE", [(3,28),(36,20),(63,33)]), ("SFX", [(0,5),(18,6),(38,6),(58,6),(72,9),(90,7)])]):
        y = y0 + r * (92 if s else 58)
        b += abs_(f"left:52px;top:{y+(22 if s else 12)}px;font-size:20px;color:#77778f", name, "mono")
        track = w - 230
        for i, (x, cw) in enumerate(clips):
            b += abs_(f"left:{170+track*x/100}px;top:{y}px;width:{track*cw/100-6}px;height:{74 if s else 46}px;border-radius:10px;background:{cols[(i+r)%5]}")
    px = 170 + (w - 230) * 0.47
    b += abs_(f"left:{px}px;top:{y0-30}px;width:5px;height:{310 if s else 200}px;background:#fff;box-shadow:0 0 24px #fff")
    b += abs_(f"right:40px;top:{36 if s else 40}px;font-size:22px;color:#000;background:#00f0ff;padding:10px 18px;border-radius:99px", "MOTION STUDIO KIT v1", "blk")
    return b

# ---------- 3. synthwave
def synth(w, h):
    s = w == h
    hz = int(h * .66)
    b = abs_("inset:0;background:linear-gradient(#14002e,#3a0764 45%,#ff3d81 66%,#08000f 66%)")
    d = 640 if s else 470
    b += abs_(f"left:{(w-d)//2}px;top:{hz-int(d*.8)}px;width:{d}px;height:{int(d*.8)}px;border-radius:{d}px {d}px 0 0;background:repeating-linear-gradient(transparent 0 34px,#3a076455 34px 42px),linear-gradient(#ffe259,#ff3d81)")
    lines = "".join(f'<line x1="{w/2}" y1="0" x2="{w/2+k*w/7}" y2="{h-hz}"/>' for k in range(-9, 10))
    y, gap = 8, 14
    while y < h - hz:
        lines += f'<line x1="0" y1="{y}" x2="{w}" y2="{y}"/>'; gap *= 1.45; y += gap
    b += abs_(f"left:0;top:{hz}px", f'<svg width="{w}" height="{h-hz}" stroke="#ff4fd8" stroke-width="3">{lines}</svg>')
    b += abs_(f"left:0;width:{w}px;top:{96 if s else 50}px;text-align:center;font-size:{250 if s else 190}px;line-height:.92;color:#fff;text-shadow:7px 7px 0 #00e5ff,14px 14px 0 #14002e", "MOTION<br>STUDIO" + ("<br>KIT" if s else " KIT").replace(" ", "&nbsp;") if s else "MOTION<br>STUDIO KIT", "imp")
    b += abs_(f"left:0;width:{w}px;bottom:{60 if s else 34}px;text-align:center;font-size:{40 if s else 34}px;color:#fff", "<span style='background:#000;padding:12px 26px'>PRODUCT VIDEOS, RENDERED BY YOU</span>", "blk")
    return b

# ---------- 4. terminal explosion
def terminal(w, h):
    s = w == h
    b = abs_("inset:0;background:#ff4d00")
    b += abs_(f"left:-30px;top:-50px;font-size:{520 if s else 430}px;line-height:.86;color:#00000018", "RENDER<br>RENDER<br>RENDER", "imp")
    cw, ch = (1000, 560) if s else (800, 450)
    x, y = (100, 130) if s else (54, 190)
    out = ["$ bash scripts/export-mp4.sh", "frame 540/900", "Wrote out/demo.mp4", "$ python3 scripts/qa-check.py", "<i>PASS</i>  frame 1: lit", "<i>PASS</i>  frame 1: moving", "<i>PASS</i>  no black stretches", "<b>QA: 15/15 passed</b>"]
    b += abs_(f"left:{x}px;top:{y}px;width:{cw}px;height:{ch}px;background:#0d0d0d;border-radius:22px;border:6px solid #000;box-shadow:26px 26px 0 #000;transform:rotate(-2.5deg);padding:{46 if s else 32}px;font-size:{38 if s else 30}px;line-height:1.55;color:#eee", "<style>i{font-style:normal;color:#38ff88}.a b{color:#38ff88;font-size:1.3em}</style>" + "<br>".join(out), "mono")
    if s:
        b += abs_("left:80px;bottom:120px;font-size:120px;color:#fff;text-shadow:8px 8px 0 #000", "SHIP THE VIDEO", "imp")
        b += abs_("left:86px;bottom:56px;font-size:36px;color:#000", "Cizle Motion Studio Kit v1", "blk")
    else:
        b += abs_("left:56px;top:34px;font-size:104px;color:#fff;text-shadow:7px 7px 0 #000", "SHIP THE VIDEO", "imp")
        b += abs_("right:44px;top:215px;font-size:124px;line-height:.95;text-align:right;color:#000", "15<br>SEC<br>MP4", "imp")
        b += abs_("right:46px;bottom:40px;font-size:26px;color:#fff;background:#000;padding:10px 18px", "Cizle Motion Studio Kit", "blk")
    return b

# ---------- 5. everything inside
def bento(w, h):
    s = w == h
    b = abs_("inset:0;background:#f4efe6")
    b += abs_(f"left:44px;top:{52 if s else 34}px;font-size:{88 if s else 66}px;color:#111;letter-spacing:-2px", "Everything in the folder", "blk")
    cells = [("30", "motion prompts", "#2b2bff", "#fff"), ("4", "Claude agents", "#ff2b6d", "#fff"), ("1", "timing file", "#111", "#d6ff00"), ("3", "aspect ratios", "#ffd400", "#111"), ("6", "sound cues", "#00c78a", "#111"), ("MP4", "export + QA", "#ff4d00", "#fff")]
    cols = 2 if s else 3
    cw = (w - 88 - (cols - 1) * 20) / cols
    ch = 290 if s else 265
    top = 200 if s else 140
    for i, (n, label, bg, fg) in enumerate(cells):
        x, y = 44 + (i % cols) * (cw + 20), top + (i // cols) * (ch + 20)
        b += abs_(f"left:{x}px;top:{y}px;width:{cw}px;height:{ch}px;border-radius:28px;background:{bg};color:{fg};padding:18px 28px", f"<div class='imp' style='font-size:{180 if s else 160}px;line-height:1'>{n}</div><div class='blk' style='font-size:{38 if s else 32}px'>{label}</div>")
    if s:
        b += abs_("left:48px;bottom:30px;font-size:28px;color:#111", "CIZLE MOTION STUDIO KIT v1", "blk")
    return b

# ---------- thumbnail only: giant mark
def mark(w, h):
    b = abs_("inset:0;background:conic-gradient(from 210deg,#ff2b6d,#ff4d00,#ffd400,#38ff88,#00e5ff,#6a3dff,#ff2b6d)")
    b += abs_("left:150px;top:150px;width:900px;height:900px;border-radius:50%;background:#0b0b0f;box-shadow:0 30px 90px #0008")
    b += abs_("left:475px;top:300px;width:0;height:0;border-left:390px solid #fff;border-top:235px solid transparent;border-bottom:235px solid transparent")
    b += abs_("left:0;width:1200px;top:815px;text-align:center;font-size:130px;color:#fff", "MOTION KIT", "imp")
    return b

designs = {"poster": poster, "timeline": timeline, "synthwave": synth, "terminal": terminal, "inside": bento, "play": mark}
for name, fn in designs.items():
    for kind, w, h in (("cover", 1280, 720), ("thumb", 1200, 1200)):
        if name == "play" and kind == "cover":
            continue
        open("tmp.html", "w").write(BASE % (w, h, "", fn(w, h)))
        out = f"{kind}-{name}.png"
        subprocess.run([CHROME, "--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1", f"--window-size={w},{h}", f"--screenshot={os.path.abspath(out)}", "file://" + os.path.abspath("tmp.html")], check=True, capture_output=True)
        print(out)
os.remove("tmp.html")
