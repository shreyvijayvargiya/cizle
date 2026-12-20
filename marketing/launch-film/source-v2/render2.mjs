import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const FPS = 30, DUR = 40;
const [,, a = "0", b = String(FPS * DUR), step = "1", tag = "f"] = process.argv; // frames a..b, every `step`
const out = path.join(dir, "frames"); fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({
	executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
	headless: "new",
	args: ["--hide-scrollbars", "--force-device-scale-factor=1", "--enable-gpu-rasterization", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
await page.goto("file://" + path.join(dir, "film2.html"), { waitUntil: "networkidle0" });
await page.evaluate(() => window.ready);
await new Promise((r) => setTimeout(r, 600));
const t0 = Date.now();
for (let f = Number(a); f < Number(b); f += Number(step)) {
	await page.evaluate((t) => window.seek(t), f / FPS);
	await page.screenshot({ path: path.join(out, `${tag}${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
	if (f % 60 === 0) console.log(tag, f, ((Date.now() - t0) / 1000).toFixed(0) + "s");
}
await browser.close();
