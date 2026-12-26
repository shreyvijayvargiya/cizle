#!/usr/bin/env node
/**
 * Bring your own voice. Set VOICE_COMMAND in .env to any text-to-speech command with {text} and {out}:
 *   VOICE_COMMAND=edge-tts --voice en-US-JennyNeural --text {text} --write-media {out}
 * Then: node scripts/voice-hook.js "Meet our product." assets/voice.mp3   and add "voice": "assets/voice.mp3" to timing.json.
 * No shell is used, so the text is passed as one argument exactly as written.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const envFile = fileURLToPath(new URL("../.env", import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

const [text, out = "assets/voice.mp3"] = process.argv.slice(2);
const template = process.env.VOICE_COMMAND;
if (!text || !template) {
	console.error(!template ? "VOICE_COMMAND is not set. See .env.example." : 'Usage: node scripts/voice-hook.js "text" [out.mp3]');
	process.exit(1);
}
const [cmd, ...args] = template.trim().split(/\s+/).map((a) => a.replace("{text}", () => text).replace("{out}", () => out));
mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
const r = spawnSync(cmd, args, { stdio: "inherit" });
if (r.error) console.error(r.error.message);
process.exit(r.status ?? 1);
