#!/usr/bin/env node
/**
 * One share image per article (public/blog-media/<slug>.png, 1200x630): the same dark cizle theme for every post, so the blog reads as one
 * publication when it is shared on X, LinkedIn or Slack. Run `npm run blog:banners` after adding an article, then commit the PNGs.
 * Needs Chrome (set CHROME to its path); the build itself never needs it. Right-hand art: demo posters for video posts, a waveform for audio.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import matter from "gray-matter";
import { SITE_DIR } from "./skills-source.mjs";

const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PUB = path.join(SITE_DIR, "public");
const OUT = path.join(PUB, "blog-media");
fs.mkdirSync(OUT, { recursive: true });
const only = process.argv[2];

const jpgs = (dir, n, skip = 0) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".jpg")).sort().slice(skip, skip + n).map((f) => path.join(dir, f)) : []);
const tiles = (kind, slug) => {
	if (kind === "audio") return [];
	if (slug.includes("pro-video")) return ["saas-launch-kit", "changelog-product-updates", "mobile-app-videos", "motion-toolkit-editors"].flatMap((d) => jpgs(path.join(PUB, "pro", d, "images"), 4));
	return [...jpgs(path.join(PUB, "v"), 14), ...jpgs(path.join(PUB, "videos", "premium"), 4)].slice(0, 18);
};

const html = ({ title, kicker, kind, imgs }) => {
	const art =
		kind === "audio"
			? `<div class="bars">${Array.from({ length: 46 }, (_, i) => `<i style="height:${Math.round(30 + 70 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) + (i % 5) * 6)}%"></i>`).join("")}</div>`
			: `<div class="wall">${[0, 1, 2].map((r) => `<div class="row r${r}">${imgs.filter((_, i) => i % 3 === r).concat(imgs.filter((_, i) => i % 3 === r)).map((f) => `<div class="t"><img src="file://${f}"></div>`).join("")}</div>`).join("")}</div>`;
	const size = title.length > 70 ? 46 : title.length > 52 ? 52 : 58;
	return `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Stack+Sans+Headline:wght@200..700&family=Stack+Sans+Text:wght@400;500;600&display=swap" rel="stylesheet"><style>
:root{--bg:#0b0b0c;--surface:#151516;--fg:#f2f2f2;--muted:#a3a3a8;--accent:#7c96ff}*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;background:var(--bg);overflow:hidden}body{position:relative;color:var(--fg);font-family:"Stack Sans Text",ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.wall{position:absolute;left:600px;top:-90px;width:1000px;height:1000px;transform:rotate(-12deg);display:flex;flex-direction:column;gap:12px}.row{display:flex;gap:12px;width:max-content}.r0{margin-left:-40px}.r1{margin-left:-200px}.r2{margin-left:-90px}
.t{width:236px;height:133px;border-radius:10px;overflow:hidden;flex:none;background:#222;box-shadow:0 12px 28px -10px rgb(0 0 0/.7),0 0 0 1px rgb(255 255 255/.06)}.t img{width:100%;height:100%;object-fit:cover;display:block}
.bars{position:absolute;left:640px;right:0;top:0;bottom:0;display:flex;align-items:center;gap:7px;padding-left:30px}.bars i{width:9px;border-radius:5px;background:linear-gradient(180deg,var(--accent),#3a4a99);opacity:.9;max-height:62%}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,var(--bg) 0,var(--bg) 46%,rgb(11 11 12/.88) 56%,rgb(11 11 12/0) 78%),linear-gradient(180deg,rgb(11 11 12/.5),rgb(11 11 12/0) 22%,rgb(11 11 12/0) 78%,rgb(11 11 12/.6))}
.glow{position:absolute;right:-160px;top:-160px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgb(124 150 255/.26),rgb(124 150 255/0) 62%)}
.copy{position:absolute;left:56px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center;gap:26px}
.kick{display:inline-flex;align-items:center;gap:10px;align-self:flex-start;background:var(--surface);border-radius:999px;padding:8px 16px 8px 10px;font-size:18px;font-weight:600;letter-spacing:.02em}.kick i{width:11px;height:11px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 5px rgb(124 150 255/.22)}
h1{font-family:"Stack Sans Headline","Stack Sans Text",sans-serif;font-weight:300;font-size:${size}px;line-height:1.04;letter-spacing:-.035em}
.foot{position:absolute;left:56px;bottom:44px;font-size:21px;color:var(--muted);display:flex;gap:14px;align-items:center}.foot b{color:var(--fg);font-weight:600}
</style></head><body>${art}<div class="fade"></div><div class="glow"></div><div class="copy"><span class="kick"><i></i>${kicker}</span><h1>${title}</h1></div><div class="foot"><b>cizle.dev</b><span>${kind === "audio" ? "Press play. Credit the creator." : "Watch the video. Copy the prompt."}</span></div></body></html>`;
};

for (const f of fs.readdirSync(path.join(SITE_DIR, "content", "articles")).filter((n) => n.endsWith(".md"))) {
	const slug = f.replace(/\.md$/, "");
	if (only && only !== slug) continue;
	const { data } = matter(fs.readFileSync(path.join(SITE_DIR, "content", "articles", f), "utf8"));
	const kind = (data.tags || []).includes("audio") ? "audio" : "video";
	const file = path.join(os.tmpdir(), `cizle-banner-${slug}.html`);
	fs.writeFileSync(file, html({ title: String(data.title).replace(/&/g, "&amp;"), kicker: data.kicker || "cizle", kind, imgs: tiles(kind, slug) }));
	execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=6000", `--screenshot=${path.join(OUT, `${slug}.png`)}`, `file://${file}`], { stdio: "ignore" });
	console.log(`banner: ${slug}.png`);
}
