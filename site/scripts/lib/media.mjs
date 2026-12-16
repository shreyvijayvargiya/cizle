/**
 * Shared helpers for the local video mirror (media-download.mjs, media-compress.mjs) and for gallery-source.mjs.
 *
 *   site/public/v/<gid>.mp4   the compressed video the site plays (served as /v/<gid>.mp4)
 *   site/public/v/<gid>.md    the prompt beside it: title, credit, link to the post, full text (free prompts only)
 *   site/.media-raw/          downloads waiting to be compressed (git-ignored, emptied as each one is done)
 *   site/content/local-media.json   { "<gid>": { file, bytes, rawBytes, width, height, seconds, source, via, at } }
 *
 * The gallery only points at a local file when it really exists, so a machine (or a Vercel build) without the videos keeps playing the
 * original link.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const MEDIA_DIR = path.join(SITE_DIR, "public", "v");
export const RAW_DIR = path.join(SITE_DIR, ".media-raw");
export const MANIFEST_FILE = path.join(SITE_DIR, "content", "local-media.json");
export const REPORT_FILE = path.join(SITE_DIR, "content", "local-media-report.json");

export const readManifest = () => (fs.existsSync(MANIFEST_FILE) ? JSON.parse(fs.readFileSync(MANIFEST_FILE, "utf8")) : {});
export function writeManifest(m) {
	const sorted = Object.fromEntries(Object.entries(m).sort(([a], [b]) => (a < b ? -1 : 1)));
	fs.mkdirSync(path.dirname(MANIFEST_FILE), { recursive: true });
	fs.writeFileSync(`${MANIFEST_FILE}.tmp`, `${JSON.stringify(sorted, null, 1)}\n`);
	fs.renameSync(`${MANIFEST_FILE}.tmp`, MANIFEST_FILE);
}

/** Run a command without a shell; resolves { code, out, err }. */
export function run(cmd, args, { onLine } = {}) {
	return new Promise((resolve) => {
		const p = spawn(cmd, args, { stdio: ["ignore", "pipe", "pipe"] });
		let out = "", err = "";
		p.stdout.on("data", (d) => ((out += d), onLine?.(String(d))));
		p.stderr.on("data", (d) => (err += d));
		p.on("error", (e) => resolve({ code: -1, out, err: String(e.message) }));
		p.on("close", (code) => resolve({ code, out, err }));
	});
}

export async function hasBinary(name) {
	// ffmpeg answers -version, yt-dlp only --version
	return (await run(name, ["-version"])).code === 0 || (await run(name, ["--version"])).code === 0;
}

/** Width, height, seconds, frame rate and whether there is sound. Null when the file is not a playable video. */
export async function probe(file) {
	const r = await run("ffprobe", ["-v", "error", "-print_format", "json", "-show_streams", "-show_format", file]);
	if (r.code !== 0) return null;
	try {
		const j = JSON.parse(r.out);
		const v = j.streams?.find((s) => s.codec_type === "video");
		if (!v) return null;
		const [n, d] = String(v.avg_frame_rate || "0/1").split("/").map(Number);
		return { width: v.width, height: v.height, seconds: Number(j.format?.duration) || Number(v.duration) || 0, fps: d ? n / d : 0, audio: j.streams.some((s) => s.codec_type === "audio"), codec: v.codec_name };
	} catch {
		return null;
	}
}

export const DEFAULTS = { maxSide: 720, crf: 28, preset: "medium", audioKbps: 64, maxFps: 30 };

/**
 * Make a video small in two steps of one ffmpeg pass:
 *   1. conversion: re-encode to H.264 (yuv420p, AAC) at most `maxSide` pixels on the short side, at most `maxFps`, faststart for streaming
 *   2. compression: constant-quality encoding (crf) with a bitrate ceiling so a busy clip cannot balloon
 * When the result is not smaller than the input, the input is only remuxed with faststart, so a compressed video never gets bigger.
 * Returns { ok, bytes, rawBytes, width, height, seconds, kept } or { ok: false, error }.
 */
export async function compressVideo(input, output, opts = {}) {
	const o = { ...DEFAULTS, ...opts };
	const info = await probe(input);
	if (!info || !(info.seconds > 0)) return { ok: false, error: "not a playable video" };
	const rawBytes = fs.statSync(input).size;
	const short = Math.min(info.width, info.height);
	const target = Math.min(o.maxSide, short);
	const scale = info.width <= info.height ? `scale=${target}:-2` : `scale=-2:${target}`;
	const filters = [scale, ...(info.fps > o.maxFps + 0.5 ? [`fps=${o.maxFps}`] : [])].join(",");
	const tmp = `${output}.part.mp4`;
	fs.mkdirSync(path.dirname(output), { recursive: true });
	const args = ["-y", "-v", "error", "-i", input, "-map", "0:v:0", "-map", "0:a:0?", "-vf", filters, "-c:v", "libx264", "-preset", o.preset, "-crf", String(o.crf), "-maxrate", "2200k", "-bufsize", "4400k", "-pix_fmt", "yuv420p", "-profile:v", "high", "-c:a", "aac", "-b:a", `${o.audioKbps}k`, "-ac", "2", "-movflags", "+faststart", "-map_metadata", "-1", tmp];
	const r = await run("ffmpeg", args);
	if (r.code !== 0 || !fs.existsSync(tmp)) {
		fs.rmSync(tmp, { force: true });
		return { ok: false, error: r.err.trim().split("\n").pop() || "ffmpeg failed" };
	}
	let bytes = fs.statSync(tmp).size, kept = "compressed";
	if (bytes >= rawBytes) {
		// already small: keep the original bytes, just move the index to the front so it can start playing before it is all loaded
		const m = await run("ffmpeg", ["-y", "-v", "error", "-i", input, "-c", "copy", "-movflags", "+faststart", tmp]);
		if (m.code === 0) (bytes = fs.statSync(tmp).size), (kept = "remuxed");
		else fs.copyFileSync(input, tmp), (bytes = rawBytes), (kept = "original");
	}
	fs.renameSync(tmp, output);
	const out = (await probe(output)) || info;
	return { ok: true, bytes, rawBytes, width: out.width, height: out.height, seconds: Math.round(out.seconds * 10) / 10, kept };
}

/** Run `fn` over `items`, at most `limit` at a time. Never throws: a failing item is the callback's business. */
export async function pool(items, limit, fn) {
	let next = 0;
	const worker = async () => {
		while (next < items.length) {
			const i = next++;
			await fn(items[i], i);
		}
	};
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

/** A counting lock: `await sem.take()` then `sem.give()`. */
export function semaphore(n) {
	let free = n;
	const q = [];
	return {
		take: () => (free > 0 ? (free--, Promise.resolve()) : new Promise((r) => q.push(r))),
		give: () => (q.length ? q.shift()() : free++),
	};
}

export const mb = (n) => `${(n / 1e6).toFixed(1)} MB`;
export const pct = (a, b) => (b ? `${Math.round((1 - a / b) * 100)}%` : "0%");
