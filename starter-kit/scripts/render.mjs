#!/usr/bin/env node
/**
 * Render src/ to MP4 (or one PNG) with headless Chrome and ffmpeg. No npm packages; needs Node 22+.
 *   node scripts/render.mjs out/video.mp4 [--aspect 9:16]
 *   node scripts/render.mjs --still 2.5 [out/still.png]
 */
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const take = (flag) => { const i = args.indexOf(flag); return i < 0 ? null : args.splice(i, 2)[1]; };
const aspect = take("--aspect"), still = take("--still");
const output = path.resolve(args[0] || (still === null ? "out/video.mp4" : "out/still.png"));
const timing = JSON.parse(readFileSync(path.join(ROOT, "timing.json"), "utf8"));
const CHROME = [process.env.CHROME, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find((p) => p && existsSync(p));
if (!CHROME) throw new Error("Chrome not found. Set CHROME=/path/to/chrome.");

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
	const rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
	const file = path.join(ROOT, rel === "/" ? "src/index.html" : /^\/(ref|src|assets)\/|^\/timing\.json$/.test(rel) ? rel : `src${rel}`);
	if (!file.startsWith(ROOT + path.sep) || !existsSync(file)) return res.writeHead(404).end();
	res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));

const profile = mkdtempSync(path.join(tmpdir(), "kit-chrome-"));
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "--force-device-scale-factor=1", "--no-first-run", "--force-color-profile=srgb", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const endpoint = await new Promise((resolve, reject) => {
	let log = "";
	chrome.stderr.on("data", (d) => { log += d; const m = /DevTools listening on (ws:\/\/\S+)/.exec(log); if (m) resolve(m[1]); });
	chrome.on("exit", () => reject(new Error(`Chrome exited:\n${log}`)));
});

let ffmpeg;
try {
	const port = new URL(endpoint).port;
	const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
	const ws = new WebSocket(page.webSocketDebuggerUrl);
	await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
	let id = 0;
	const pending = new Map();
	ws.onmessage = (e) => { const m = JSON.parse(e.data); const p = pending.get(m.id); if (p) { pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); } };
	const send = (method, params = {}) => new Promise((resolve, reject) => { pending.set(++id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
	const run = async (expression) => {
		const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
		if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || "page error");
		return r.result.value;
	};
	const brand = JSON.parse(readFileSync(path.join(ROOT, "ref/brand.json"), "utf8"));
	const size = brand.aspects[aspect || timing.aspect];
	if (!size) throw new Error(`Unknown aspect "${aspect}". Use ${Object.keys(brand.aspects).join(", ")}.`);
	await send("Emulation.setDeviceMetricsOverride", { width: size.width, height: size.height, deviceScaleFactor: 1, mobile: false });
	await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/?aspect=${aspect || timing.aspect}` });
	for (let i = 0; !(await run("window.ready === true").catch(() => false)); i++) {
		if (i > 200) throw new Error("The scene never became ready. Open src/ in a browser and check the console.");
		await new Promise((r) => setTimeout(r, 50));
	}
	const shot = async (t, format) => {
		await run(`window.renderAt(${t}); new Promise((r) => requestAnimationFrame(() => r()))`);
		const r = await send("Page.captureScreenshot", { format, ...(format === "jpeg" ? { quality: 94 } : {}) });
		return Buffer.from(r.data, "base64");
	};
	mkdirSync(path.dirname(output), { recursive: true });

	if (still !== null) {
		writeFileSync(output, await shot(Number(still), "png"));
	} else {
		const cues = (timing.sfx || []).map((c) => ({ ...c, path: path.join(ROOT, c.file) }));
		if (timing.music?.file) cues.push({ t: 0, gain: timing.music.gain ?? 0.15, path: path.join(ROOT, timing.music.file) });
		if (timing.voice) cues.push({ t: 0, gain: 1, path: path.join(ROOT, timing.voice) });
		const missing = cues.filter((c) => !existsSync(c.path));
		if (missing.length) throw new Error(`Missing audio: ${missing.map((c) => c.path).join(", ")}. Run python3 scripts/generate-starter-sfx.py`);
		const audioIn = cues.flatMap((c) => ["-i", c.path]);
		const chains = cues.map((c, i) => `[${i + 1}:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=${Math.round(c.t * 1000)}:all=1,volume=${c.gain ?? 1}[a${i}]`);
		const audio = cues.length ? ["-filter_complex", `${chains.join(";")};${cues.map((_, i) => `[a${i}]`).join("")}amix=inputs=${cues.length}:normalize=0,alimiter=limit=0.95,apad,atrim=0:${timing.duration}[a]`, "-map", "0:v", "-map", "[a]", "-c:a", "aac", "-b:a", "192k"] : [];
		ffmpeg = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(timing.fps), "-i", "-", ...audioIn, ...audio, "-vf", "scale=in_range=pc:out_range=tv,format=yuv420p", "-color_range", "tv", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-t", String(timing.duration), output], { stdio: ["pipe", "inherit", "inherit"] });
		const done = new Promise((resolve, reject) => ffmpeg.on("exit", (code) => (code ? reject(new Error(`ffmpeg failed (${code})`)) : resolve())));
		const frames = Math.round(timing.duration * timing.fps);
		for (let f = 0; f < frames; f++) {
			const jpg = await shot(f / timing.fps, "jpeg");
			if (!ffmpeg.stdin.write(jpg)) await new Promise((r) => ffmpeg.stdin.once("drain", r));
			if (f % (timing.fps * 3) === 0) process.stdout.write(`frame ${f}/${frames}\n`);
		}
		ffmpeg.stdin.end();
		await done;
	}
	console.log(`Wrote ${path.relative(process.cwd(), output)}`);
	ws.close();
} finally {
	chrome.kill();
	ffmpeg?.stdin.end();
	server.close();
	await new Promise((r) => (chrome.exitCode !== null ? r() : chrome.once("exit", r)));
	rmSync(profile, { recursive: true, force: true });
}
