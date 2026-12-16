#!/usr/bin/env node
/**
 * Download the gallery's videos next to their prompts, compress each one, and record it so the site plays the local copy.
 *
 *   npm run media                          every X video (video.twimg.com) that is not stored yet, 10 downloads at a time
 *   npm run media -- --limit 20            only the first 20 that still need work (try it first)
 *   npm run media -- --dry                 count and probe what would be fetched; writes nothing
 *   npm run media -- --host all            every host (youmind, prompt-motion ...), not just X
 *   npm run media -- --id x-2112756630203011516      one prompt (repeatable)
 *   npm run media -- --concurrency 10 --encoders 2   downloads at a time / compressions at a time
 *   npm run media -- --no-compress         keep the downloaded file as it is
 *   npm run media -- --keep-raw            keep the original download in .media-raw/ after compressing
 *   npm run media -- --skip-failed         leave out the ones the last run could not fetch (they are tried again by default)
 *   npm run media -- --crf 30 --max-side 540 --preset slow   smaller files
 *
 * For every prompt it writes public/v/<id>.mp4 (compressed) and public/v/<id>.md (the prompt text, credit and link to the post), and an
 * entry in content/local-media.json. `npm run content` (also run by dev and build) then makes the gallery play /v/<id>.mp4.
 * Resumable: stored videos are skipped, so stop it any time and start it again. A failed direct download falls back to yt-dlp on the post.
 * A download is compressed straight away and the original deleted, so disk use stays at a few GB however many videos there are.
 */
import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { loadGallery } from "./gallery-source.mjs";
import { MEDIA_DIR, RAW_DIR, REPORT_FILE, compressVideo, hasBinary, mb, pct, pool, probe, readManifest, run, semaphore, writeManifest } from "./lib/media.mjs";

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => (args.includes(`--${n}`) ? args[args.indexOf(`--${n}`) + 1] : d);
const optAll = (n) => args.flatMap((a, i) => (a === `--${n}` ? [args[i + 1]] : []));
const CONCURRENCY = Math.max(1, Number(opt("concurrency", 10)));
const ENCODERS = Math.max(1, Number(opt("encoders", 2)));
const LIMIT = Number(opt("limit", 0)) || Infinity;
const HOST = opt("host", "twimg");
const ONLY = new Set(optAll("id"));
const DRY = flag("dry"), COMPRESS = !flag("no-compress"), KEEP_RAW = flag("keep-raw"), SKIP_FAILED = flag("skip-failed");
const enc = { crf: Number(opt("crf", 28)), maxSide: Number(opt("max-side", 720)), preset: opt("preset", "medium") };
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";

if (!(await hasBinary("ffmpeg")) && COMPRESS) (console.error("ffmpeg is not installed (brew install ffmpeg), or pass --no-compress."), process.exit(1));

const manifest = readManifest();
const prevReport = fs.existsSync(REPORT_FILE) ? JSON.parse(fs.readFileSync(REPORT_FILE, "utf8")) : { failed: {} };
const failedBefore = new Set(Object.keys(prevReport.failed || {}));
const rows = loadGallery().filter((e) => e.video && /^https?:\/\//.test(e.video));
const wanted = rows.filter((e) => (HOST === "all" ? true : e.video.includes(HOST)) && (!ONLY.size || ONLY.has(e.gid)));
const stored = (e) => manifest[e.gid] && fs.existsSync(path.join(MEDIA_DIR, `${e.gid}.mp4`));
const todo = wanted.filter((e) => !stored(e) && !(SKIP_FAILED && failedBefore.has(e.gid))).slice(0, LIMIT);
console.log(`${rows.length} gallery videos with a link · ${wanted.length} match "${HOST}" · ${wanted.filter(stored).length} already stored · ${todo.length} to fetch now`);

if (DRY) {
	// HEAD a sample of what is left: reachable, how big, so the total is a measurement and not a guess
	const sample = todo.slice(0, Math.min(todo.length, 60));
	let ok = 0, bytes = 0, bad = 0;
	await pool(sample, CONCURRENCY, async (e) => {
		try {
			const r = await fetch(e.video, { method: "HEAD", headers: { "user-agent": UA }, redirect: "follow", signal: AbortSignal.timeout(20000) });
			if (r.ok) (ok++, (bytes += Number(r.headers.get("content-length")) || 0));
			else bad++;
		} catch {
			bad++;
		}
	});
	const avg = ok ? bytes / ok : 0;
	console.log(`probed ${sample.length}: ${ok} reachable, ${bad} not · average ${mb(avg)} · estimated download for all ${todo.length}: ${(avg * todo.length / 1e9).toFixed(1)} GB (compressed result is usually 5 to 15 percent of that)`);
	process.exit(0);
}

fs.mkdirSync(MEDIA_DIR, { recursive: true });
fs.mkdirSync(RAW_DIR, { recursive: true });

let saveTimer = null;
const saveSoon = () => {
	if (saveTimer) return;
	saveTimer = setTimeout(() => ((saveTimer = null), writeManifest(manifest)), 1500);
};

/** Download one URL to `dest`. Throws an Error with .status for HTTP failures so the caller can fall back. */
async function download(url, dest) {
	let last;
	for (let attempt = 1; attempt <= 3; attempt++) {
		try {
			const res = await fetch(url, { headers: { "user-agent": UA, ...(/twimg\.com/.test(url) ? { referer: "https://x.com/" } : {}) }, redirect: "follow", signal: AbortSignal.timeout(10 * 60 * 1000) });
			if (!res.ok || !res.body) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
			const type = res.headers.get("content-type") || "";
			if (type && !/video|octet-stream|mp4/i.test(type)) throw Object.assign(new Error(`not a video (${type})`), { status: 415 });
			await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(`${dest}.part`));
			fs.renameSync(`${dest}.part`, dest);
			return;
		} catch (e) {
			last = e;
			fs.rmSync(`${dest}.part`, { force: true });
			if (e.status && e.status >= 400 && e.status < 500 && e.status !== 429) break; // the link is gone or refused: retrying will not help
			await new Promise((r) => setTimeout(r, 800 * attempt));
		}
	}
	throw last;
}

async function viaYtDlp(postUrl, dest) {
	const r = await run("yt-dlp", ["--no-warnings", "--no-playlist", "--socket-timeout", "30", "-f", "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/b", "--merge-output-format", "mp4", "-o", dest, postUrl]);
	if (r.code !== 0 || !fs.existsSync(dest)) throw new Error((r.err.trim().split("\n").pop() || "yt-dlp failed").replace(/^ERROR: /, ""));
}

const promptMd = (e) =>
	[`# ${e.title}`, "", `- Creator: ${e.author?.handle ? `[@${e.author.handle}](${e.author.url || e.postUrl})` : "unknown"}`, `- Post: ${e.postUrl}`, ...(e.sourceUrl ? [`- Collected from: ${e.sourceUrl}`] : []), `- Category: ${e.category || "video"}${e.model ? ` · ${e.model}` : ""}`, `- Video: [${e.gid}.mp4](./${e.gid}.mp4)`, "", "## Prompt", "", e.text || "", ""].join("\n");

const encode = semaphore(ENCODERS);
const stats = { ok: 0, failed: 0, viaYtDlp: 0, rawBytes: 0, outBytes: 0 };
const failed = {};
const started = Date.now();
let done = 0;

await pool(todo, CONCURRENCY, async (e) => {
	const raw = path.join(RAW_DIR, `${e.gid}.mp4`);
	const out = path.join(MEDIA_DIR, `${e.gid}.mp4`);
	const t0 = Date.now();
	let via = "direct";
	try {
		try {
			await download(e.video, raw);
		} catch (err) {
			if (!e.postUrl || !(await hasBinary("yt-dlp"))) throw err;
			via = "yt-dlp";
			await viaYtDlp(e.postUrl, raw);
		}
		const rawBytes = fs.statSync(raw).size;
		let res;
		if (COMPRESS) {
			await encode.take();
			try {
				res = await compressVideo(raw, out, enc);
			} finally {
				encode.give();
			}
			if (!res.ok) throw new Error(`compress: ${res.error}`);
		} else {
			const info = await probe(raw);
			if (!info) throw new Error("downloaded file is not a playable video");
			fs.copyFileSync(raw, out);
			res = { ok: true, bytes: rawBytes, rawBytes, width: info.width, height: info.height, seconds: Math.round(info.seconds * 10) / 10 };
		}
		if (!KEEP_RAW) fs.rmSync(raw, { force: true });
		if (e.tier === "free" && e.text) fs.writeFileSync(path.join(MEDIA_DIR, `${e.gid}.md`), promptMd(e));
		manifest[e.gid] = { file: `/v/${e.gid}.mp4`, bytes: res.bytes, rawBytes: res.rawBytes, width: res.width, height: res.height, seconds: res.seconds, source: new URL(e.video).host, via, at: new Date().toISOString().slice(0, 10) };
		saveSoon();
		stats.ok++, (stats.rawBytes += res.rawBytes), (stats.outBytes += res.bytes), via === "yt-dlp" && stats.viaYtDlp++;
		console.log(`[${++done}/${todo.length}] ok   ${e.gid}  ${mb(res.rawBytes)} → ${mb(res.bytes)} (-${pct(res.bytes, res.rawBytes)}) ${res.width}x${res.height} ${res.seconds}s ${via} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
	} catch (err) {
		fs.rmSync(raw, { force: true });
		failed[e.gid] = { error: String(err.message || err).slice(0, 160), video: e.video, post: e.postUrl };
		stats.failed++;
		console.log(`[${++done}/${todo.length}] FAIL ${e.gid}  ${failed[e.gid].error}`);
	}
});

if (saveTimer) clearTimeout(saveTimer);
writeManifest(manifest);
const everFailed = { ...prevReport.failed, ...failed };
for (const gid of Object.keys(everFailed)) if (manifest[gid]) delete everFailed[gid];
const summary = { finishedAt: new Date().toISOString(), host: HOST, attempted: todo.length, ok: stats.ok, failed: stats.failed, viaYtDlp: stats.viaYtDlp, downloadedBytes: stats.rawBytes, storedBytes: stats.outBytes, storedInManifest: Object.keys(manifest).length, minutes: Math.round((Date.now() - started) / 600) / 100 };
fs.writeFileSync(REPORT_FILE, `${JSON.stringify({ ...summary, failed: everFailed }, null, 1)}\n`);
console.log(`\ndone: ${stats.ok} stored, ${stats.failed} failed (${stats.viaYtDlp} through yt-dlp) in ${summary.minutes} min · downloaded ${mb(stats.rawBytes)} → stored ${mb(stats.outBytes)} (-${pct(stats.outBytes, stats.rawBytes)})`);
console.log(`${Object.keys(manifest).length} videos in content/local-media.json · report: content/local-media-report.json`);
if (stats.ok) console.log("run `npm run content` (or just `npm run dev`) so the gallery plays the local copies");
