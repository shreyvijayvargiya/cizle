#!/usr/bin/env node
/**
 * Optional model routing through OpenRouter, one model per role. Claude Code does not need it.
 *   node scripts/openrouter-client.js director "Plan a 15 second launch video"
 * Set OPENROUTER_API_KEY in .env. Each role reads OPENROUTER_MODEL_<ROLE>, then OPENROUTER_MODEL, then openrouter/auto.
 */
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const envFile = fileURLToPath(new URL("../.env", import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

export const ROLES = ["director", "animator", "reviewer", "sound"];
export const modelFor = (role) => process.env[`OPENROUTER_MODEL_${role.toUpperCase()}`] || process.env.OPENROUTER_MODEL || "openrouter/auto";

export async function ask(role, prompt, { system } = {}) {
	if (!ROLES.includes(role)) throw new Error(`Unknown role "${role}". Use ${ROLES.join(", ")}.`);
	const key = process.env.OPENROUTER_API_KEY;
	if (!key) throw new Error("OPENROUTER_API_KEY is not set. Copy .env.example to .env.");
	const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
		method: "POST",
		headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
		body: JSON.stringify({ model: modelFor(role), messages: [...(system ? [{ role: "system", content: system }] : []), { role: "user", content: prompt }] }),
		signal: AbortSignal.timeout(120_000),
	});
	if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${(await res.text()).slice(0, 300)}`);
	return (await res.json()).choices?.[0]?.message?.content ?? "";
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
	const [role, ...words] = process.argv.slice(2);
	if (!role || !words.length) {
		console.error(`Usage: node scripts/openrouter-client.js <${ROLES.join("|")}> "prompt"`);
		process.exit(1);
	}
	ask(role, words.join(" ")).then(console.log, (e) => { console.error(e.message); process.exit(1); });
}
