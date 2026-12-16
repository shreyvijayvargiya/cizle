#!/usr/bin/env node
/**
 * Make stored videos smaller: convert (H.264, at most 720 px on the short side, at most 30 fps) and compress (constant quality with a
 * bitrate ceiling). media-download.mjs already does this to each download; use this one to squeeze what is stored harder, or to process
 * any folder of mp4 files.
 *
 *   npm run media:compress                         every video in public/v, in place, only replaced when the result is smaller
 *   npm run media:compress -- --crf 31 --max-side 540 --preset slow     a smaller, lower quality version
 *   npm run media:compress -- --dir .media-raw     compress downloads left in .media-raw into public/v, then delete them
 *   npm run media:compress -- --dir /some/folder   any folder: results are written next to the originals, in place
 *   npm run media:compress -- --dry                list what would be processed and the current total size
 *   npm run media:compress -- --concurrency 3      how many encodes at once (default 2; each uses several cores)
 *
 * The manifest (content/local-media.json) is kept in step with the new sizes.
 */
import fs from "node:fs";
import path from "node:path";
import { MEDIA_DIR, RAW_DIR, compressVideo, hasBinary, mb, pct, pool, readManifest, writeManifest } from "./lib/media.mjs";

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => (args.includes(`--${n}`) ? args[args.indexOf(`--${n}`) + 1] : d);
const DIR = path.resolve(opt("dir", MEDIA_DIR));
const CONCURRENCY = Math.max(1, Number(opt("concurrency", 2)));
const enc = { crf: Number(opt("crf", 28)), maxSide: Number(opt("max-side", 720)), preset: opt("preset", "medium") };
const moveMode = DIR === RAW_DIR;

if (!(await hasBinary("ffmpeg"))) (console.error("ffmpeg is not installed (brew install ffmpeg)."), process.exit(1));
if (!fs.existsSync(DIR)) (console.error(`${DIR} does not exist.`), process.exit(1));
const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".mp4") && !f.includes(".part")).sort();
const total = files.reduce((n, f) => n + fs.statSync(path.join(DIR, f)).size, 0);
console.log(`${files.length} videos in ${DIR} · ${mb(total)} · crf ${enc.crf}, max ${enc.maxSide}px, preset ${enc.preset}`);
if (flag("dry") || !files.length) process.exit(0);

const manifest = readManifest();
const stats = { ok: 0, skipped: 0, failed: 0, before: 0, after: 0 };
let n = 0;
await pool(files, CONCURRENCY, async (f) => {
	const src = path.join(DIR, f);
	const gid = f.replace(/\.mp4$/, "");
	const dest = moveMode ? path.join(MEDIA_DIR, f) : src;
	const tmp = path.join(path.dirname(dest), `${gid}.next.part.mp4`);
	const before = fs.statSync(src).size;
	const res = await compressVideo(src, tmp, enc);
	fs.rmSync(`${tmp}.part.mp4`, { force: true });
	if (!res.ok) {
		fs.rmSync(tmp, { force: true });
		stats.failed++;
		return console.log(`[${++n}/${files.length}] FAIL ${f}  ${res.error}`);
	}
	if (!moveMode && res.bytes >= before) {
		fs.rmSync(tmp, { force: true });
		stats.skipped++, (stats.before += before), (stats.after += before);
		return console.log(`[${++n}/${files.length}] keep ${f}  already ${mb(before)}`);
	}
	fs.renameSync(tmp, dest);
	if (moveMode) fs.rmSync(src, { force: true });
	if (DIR === MEDIA_DIR || moveMode) manifest[gid] = { ...(manifest[gid] || { file: `/v/${f}`, source: "unknown", via: "local", at: new Date().toISOString().slice(0, 10) }), bytes: res.bytes, rawBytes: manifest[gid]?.rawBytes || before, width: res.width, height: res.height, seconds: res.seconds };
	stats.ok++, (stats.before += before), (stats.after += res.bytes);
	console.log(`[${++n}/${files.length}] ok   ${f}  ${mb(before)} → ${mb(res.bytes)} (-${pct(res.bytes, before)})`);
});
writeManifest(manifest);
console.log(`\ndone: ${stats.ok} smaller, ${stats.skipped} already small, ${stats.failed} failed · ${mb(stats.before)} → ${mb(stats.after)} (-${pct(stats.after, stats.before)})`);
